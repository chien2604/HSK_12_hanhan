import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL(".", import.meta.url)), "..");
const pdf = "/tmp/hsk2-vocabulary-list-2026.pdf";
const raw = "/tmp/hsk2-vocabulary-list-2026.txt";
const sourceUrl = "https://media.mandarinzone.com/hsk2-vocabulary-list-2026.pdf";

if (!existsSync(pdf)) execFileSync("curl", ["-L", "--fail", "--silent", sourceUrl, "-o", pdf]);
execFileSync("pdftotext", ["-raw", pdf, raw]);

const text = readFileSync(raw, "utf8");
const marker = /^(?:#(\d+)\s+[A-Z]+|HSK1·(\d+)\s+HSK 1)$/gmu;
const matches = [...text.matchAll(marker)];
const rows = [];

for (let i = 0; i < matches.length; i++) {
  const m = matches[i];
  const segment = text.slice(m.index + m[0].length, matches[i + 1]?.index ?? text.length);
  const lines = segment.split(/\r?\n/).map(x => x.trim()).filter(Boolean);
  const wordLine = lines[0] || "";
  const wordMatch = wordLine.match(/^([\p{Script=Han}]+)(?:\d+)?\s*(.+)$/u);
  if (!wordMatch) continue;
  const char = wordMatch[1];
  const pinyin = wordMatch[2].trim();
  const pos = lines[1] || "";
  const exAt = lines.findIndex(x => x.startsWith("例 "));
  if (exAt < 3) continue;
  const meaningEn = lines.slice(2, exAt).join(" ").replace(/…/g, "");
  const exampleCn = lines[exAt].replace(/^例\s*/, "");
  const examplePy = lines[exAt + 1] || "";
  const exampleEn = lines[exAt + 2] || "";
  const level = m[2] ? 1 : 2;
  const order = Number(m[2] || m[1]);
  rows.push({ level, order, char, pinyin, pos, meaningEn, exampleCn, examplePy, exampleEn });
}

if (rows.length !== 500) throw new Error(`Expected 500 official words, parsed ${rows.length}`);

const cacheDir = resolve(root, ".cache");
const cacheFile = resolve(cacheDir, "hsk-vi-translations.json");
mkdirSync(cacheDir, { recursive: true });
const cache = existsSync(cacheFile) ? JSON.parse(readFileSync(cacheFile, "utf8")) : {};

async function translate(value) {
  if (!value) return "";
  if (cache[value]) return cache[value];
  const url = new URL("https://translate.googleapis.com/translate_a/single");
  Object.entries({ client: "gtx", sl: "en", tl: "vi", dt: "t", q: value }).forEach(([k, v]) => url.searchParams.set(k, v));
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(String(response.status));
      const data = await response.json();
      cache[value] = data[0].map(x => x[0]).join("");
      return cache[value];
    } catch (error) {
      if (attempt === 3) throw error;
      await new Promise(r => setTimeout(r, 400 * (attempt + 1)));
    }
  }
}

const pending = [];
for (const row of rows) {
  if (!cache[row.meaningEn]) pending.push(row.meaningEn);
  if (!cache[row.exampleEn]) pending.push(row.exampleEn);
}
const uniquePending = [...new Set(pending)];
for (let i = 0; i < uniquePending.length; i += 12) {
  await Promise.all(uniquePending.slice(i, i + 12).map(translate));
  writeFileSync(cacheFile, JSON.stringify(cache, null, 2));
  process.stdout.write(`\rTranslated ${Math.min(i + 12, uniquePending.length)}/${uniquePending.length}`);
}
process.stdout.write("\n");

const typeMap = { "n.": "danh từ", "v.": "động từ", "adj.": "tính từ", "adv.": "phó từ", "prep.": "giới từ", "pron.": "đại từ", "num.": "số từ", "mw.": "lượng từ", "part.": "trợ từ", "conj.": "liên từ", "phr.": "cụm từ", "v.o.": "cụm động từ" };
const englishMeaningOverrides = new Map([
  ["2-301", "modal particle expressing agreement or emphasis"],
  ["2-327", "to hit; to play a ball game; to make a call"],
  ["2-332", "particle marking degree, result, or capability complement"],
  ["2-333", "particle turning an adjective into an adverb"],
  ["2-403", "side; face; suffix in directional words"],
  ["2-443", "measure word for long thin objects: roads, pants, fish"],
  ["1-144", "question particle: and ...?; what about ...?"]
]);
const meaningOverrides = new Map([
  ["2-301", "trợ từ ngữ khí biểu thị đồng ý hoặc nhấn mạnh"],
  ["2-327", "đánh; chơi môn bóng; gọi điện"],
  ["2-332", "trợ từ nối động từ với bổ ngữ mức độ, kết quả hoặc khả năng"],
  ["2-333", "trợ từ biến tính từ thành trạng từ"],
  ["2-403", "mặt, phía; hậu tố trong từ chỉ phương hướng"],
  ["2-443", "lượng từ cho vật dài: đường, quần, cá…"],
  ["1-144", "trợ từ hỏi tiếp: còn… thì sao?"],
  ["1-287", "lượng từ cho động vật hoặc một chiếc trong một cặp"],
  ["1-296", "chữ; chữ Hán; từ"]
]);
const exampleOverrides = new Map([["2-301", "Đúng vậy, tôi cũng thích ăn sủi cảo."]]);
function wordType(pos) {
  const exact = typeMap[pos];
  if (exact) return exact;
  return pos.split("/").map(x => typeMap[`${x.replace(/\./g, "")}.`] || x).join(" / ");
}

const cleaned = rows.map(row => ({
  ...row,
  meaningEn: englishMeaningOverrides.get(`${row.level}-${row.order}`) || row.meaningEn,
  type: wordType(row.pos),
  meaning: meaningOverrides.get(`${row.level}-${row.order}`) || cache[row.meaningEn],
  exampleVn: exampleOverrides.get(`${row.level}-${row.order}`) || cache[row.exampleEn]
}));

const serialized = JSON.stringify(cleaned, null, 0)
  .replaceAll("</script", "<\\/script");
const output = `/* Generated from the official 2026 HSK syllabus word list. Do not edit this bank by hand. */\nconst HSK_2026_VOCABULARY = ${serialized};\n`;
writeFileSync(resolve(root, "hsk-vocabulary-2026.js"), output);
console.log(`Wrote ${cleaned.length} entries to hsk-vocabulary-2026.js`);
