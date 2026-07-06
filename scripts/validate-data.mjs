import { readFileSync } from "node:fs";
import vm from "node:vm";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL(".", import.meta.url)), "..");
const context = vm.createContext({ console });
for (const file of ["data.js", "hsk-vocabulary-2026.js", "future-lessons.js", "learning-method.js"]) {
  vm.runInContext(readFileSync(resolve(root, file), "utf8"), context, { filename: file });
}

const report = vm.runInContext(`(() => {
  const required = ["phase", "title", "focus", "goals", "ruleOfDay", "pronunciation", "vocab", "grammar", "listening", "speaking", "quiz", "businessApplication", "hanziFocus"];
  const errors = [];
  for (let day = 1; day <= 60; day++) {
    const lesson = dailyData[day];
    if (!lesson) { errors.push(\`Ngày \${day}: không có dữ liệu\`); continue; }
    if (lesson.isPlaceholder) errors.push(\`Ngày \${day}: vẫn là placeholder\`);
    for (const field of required) if (!lesson[field] || (Array.isArray(lesson[field]) && !lesson[field].length)) errors.push(\`Ngày \${day}: thiếu \${field}\`);
    if (lesson.goals?.length !== 3) errors.push(\`Ngày \${day}: goals phải có 3 mục\`);
    for (const field of ["title", "rule", "example", "tip"]) if (!lesson.ruleOfDay?.[field]) errors.push(\`Ngày \${day}: ruleOfDay thiếu \${field}\`);
    for (const word of lesson.vocab || []) if (!word.hanziInsight?.memoryTip || !word.hanziInsight?.radicals?.length) errors.push(\`Ngày \${day}: \${word.char} thiếu hanziInsight\`);
    if (!lesson.businessApplication?.coreWord) errors.push(\`Ngày \${day}: thiếu businessApplication.coreWord\`);
    if (lesson.pronunciation?.items?.length < 3) errors.push(\`Ngày \${day}: phát âm có ít hơn 3 mục\`);
    for (const item of lesson.listening || []) if (!item.options.includes(item.answer)) errors.push(\`Ngày \${day}: đáp án nghe không nằm trong lựa chọn\`);
    for (const item of lesson.quiz || []) if (item.type === "multiple-choice" && !item.options.includes(item.answer)) errors.push(\`Ngày \${day}: đáp án quiz không nằm trong lựa chọn\`);
  }
  const key = word => \`\${word.char}|\${word.pinyin.toLowerCase().replace(/\\s+/g, "")}\`;
  const taught = new Set(Object.values(CORE_LESSONS).flatMap(lesson => lesson.vocab.map(key)));
  const missing = HSK_2026_VOCABULARY.filter(word => !taught.has(key(word))).map(word => word.char + " " + word.pinyin);
  return { errors, lessons: Object.keys(CORE_LESSONS).length, placeholders: Object.values(dailyData).filter(x => x.isPlaceholder).length, officialEntries: HSK_2026_VOCABULARY.length, officialCovered: HSK_2026_VOCABULARY.length - missing.length, missing, totalLessonCards: Object.values(CORE_LESSONS).reduce((sum, lesson) => sum + lesson.vocab.length, 0), coverage: HSK_COVERAGE };
})()`, context);

console.log(JSON.stringify(report, null, 2));
if (report.errors.length || report.missing.length || report.lessons !== 60 || report.placeholders) process.exitCode = 1;
