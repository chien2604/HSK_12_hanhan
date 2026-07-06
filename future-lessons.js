/* Nội dung ngày 11–60, dựng từ ngân hàng 500 từ của đề cương HSK áp dụng từ 07/2026. */
(() => {
  const wordKey = word => `${word.char}|${word.pinyin.toLowerCase().replace(/\s+/g, "")}`;
  const existing = new Set(Object.values(CORE_LESSONS).flatMap(lesson => lesson.vocab.map(wordKey)));
  const available = HSK_2026_VOCABULARY.filter(word => !existing.has(wordKey(word)));

  const HINTS = [
    "班 本子 笔 词 课 教室 学校 学生 老师 书 写 读", "爱好 唱 跳舞 运动 足球 电影 音乐 看书", "买 卖 钱 块 贵 便宜 商店 超市 东西", "白色 黑色 红色 颜色 衣服 裤子 穿 长", "天气 晴 阴 雨 雪 冷 热 风", "车 车站 公共汽车 地铁 出租车 飞机 骑 开", "饭 菜 茶 咖啡 饺子 包子 面条 好吃", "病 医院 医生 身体 手 眼睛 药 疼", "工作 公司 医生 老师 服务员 上班", "猫 狗 鸟 鱼 动物 熊猫", "的 了 吗 呢 很 也 都 不", "比 更 最 太 真 别 不要", "听 说 问 回答 懂 再", "介绍 认识 叫 姓 名字", "朋友 一起 见 欢迎 高兴", "超市 水果 苹果 西瓜 牛奶 鸡蛋", "房间 家 床 门 桌子 椅子 住", "电话 手机 打电话 接 给", "旅游 机场 飞机 火车 票 酒店", "周末 玩 休息 睡觉 运动", "请 欢迎 希望 想 要 愿意", "比 高 矮 大 小 长 短", "过 去过 看过 吃过", "了 已经 完 做", "会话 说话 聊天 问题", "考试 题 答案 对 错", "百 千 元 角 块 钱 多少", "打算 准备 将来 明年 希望", "高 矮 胖 瘦 漂亮 新 旧", "完 好 到 见 懂", "会 能 可以 应该 得", "离 近 远 前 后 左 右", "常常 经常 每 有时候 一直", "春 夏 秋 冬 季节 天气", "医院 医生 药 病 疼 检查", "学习 工作 公司 课 考试", "酒店 房间 服务 住", "银行 邮局 钱 卡 信", "听 声音 说 再 一次", "读 句子 文章 意思", "词 字 句子 语法", "别 再 又 才 就", "声 调 读 说", "写 字 听", "帮助 问路 点菜 买票", "把 被 比 从 对 给", "一级 考试 题", "答案 错 对 为什么", "二级 考试 阅读 听力", "成功 进步 坚持 加油"
  ].map(line => line.split(" "));

  const GRAMMAR = [
    ["在 lớp học", "Chủ ngữ + 在 + nơi chốn + động từ", "Đặt nơi diễn ra hành động sau 在.", "我在教室学习。", "Wǒ zài jiàoshì xuéxí.", "Tôi học trong lớp."],
    ["Sở thích", "喜欢 / 爱好 + danh từ hoặc động từ", "Dùng 喜欢 để nói điều mình thích; 爱好 còn có nghĩa là sở thích.", "我的爱好是看书。", "Wǒ de àihào shì kàn shū.", "Sở thích của tôi là đọc sách."],
    ["Hỏi giá", "多少钱？", "Đặt 多少钱 sau món đồ để hỏi giá.", "这件衣服多少钱？", "Zhè jiàn yīfu duōshao qián?", "Bộ quần áo này bao nhiêu tiền?"],
    ["Lượng từ 件", "số + 件 + quần áo", "件 là lượng từ thường dùng cho áo và sự việc.", "我买了一件白色衣服。", "Wǒ mǎi le yí jiàn báisè yīfu.", "Tôi đã mua một bộ đồ màu trắng."],
    ["Mức độ với 太…了", "太 + tính từ + 了", "Diễn tả mức độ rất cao, thường mang cảm thán.", "今天太热了！", "Jīntiān tài rè le!", "Hôm nay nóng quá!"],
    ["Phương tiện", "坐 / 骑 / 开 + phương tiện", "坐 dùng khi đi xe; 骑 khi cưỡi/đạp; 开 khi lái.", "我坐地铁去公司。", "Wǒ zuò dìtiě qù gōngsī.", "Tôi đi tàu điện ngầm đến công ty."],
    ["Gọi món", "请给我 + món ăn", "Mẫu lịch sự để yêu cầu món hoặc đồ vật.", "请给我一碗面条。", "Qǐng gěi wǒ yì wǎn miàntiáo.", "Cho tôi một bát mì."],
    ["Nói triệu chứng", "Chủ ngữ + bộ phận cơ thể + 疼", "疼 đứng sau bộ phận cơ thể bị đau.", "我头疼。", "Wǒ tóuténg.", "Tôi đau đầu."],
    ["Nghề nghiệp", "在 + nơi + 工作", "Dùng 在 để nói nơi làm việc.", "她在医院工作。", "Tā zài yīyuàn gōngzuò.", "Cô ấy làm việc ở bệnh viện."],
    ["Sự tồn tại", "Nơi chốn + 有 + sự vật", "有 cho biết một người/vật tồn tại tại đâu.", "公园里有一只猫。", "Gōngyuán lǐ yǒu yì zhī māo.", "Trong công viên có một con mèo."],
    ["Tổng ôn trợ từ", "Câu kể + 吗 / 呢", "吗 tạo câu hỏi có-không; 呢 hỏi tiếp hoặc hỏi trạng thái.", "我很好，你呢？", "Wǒ hěn hǎo, nǐ ne?", "Tôi khỏe, còn bạn?"],
    ["Mệnh lệnh phủ định", "别 / 不要 + động từ", "Dùng 别 hoặc 不要 để khuyên ai đừng làm gì.", "别说话。", "Bié shuōhuà.", "Đừng nói chuyện."],
    ["Yêu cầu lặp lại", "请 + 再 + động từ + 一次", "再表示 hành động sẽ lặp lại.", "请再说一次。", "Qǐng zài shuō yí cì.", "Vui lòng nói lại một lần."],
    ["Giới thiệu", "给 + người + 介绍", "给 nêu người nhận hành động.", "我给你介绍一下。", "Wǒ gěi nǐ jièshào yíxià.", "Tôi giới thiệu với bạn một chút."],
    ["Hẹn gặp", "thời gian + địa điểm + 见", "Thời gian thường đứng trước địa điểm và động từ.", "明天下午学校见。", "Míngtiān xiàwǔ xuéxiào jiàn.", "Chiều mai gặp ở trường."],
    ["Số lượng không xác định", "几 / 多少 + lượng từ", "几 hỏi số nhỏ; 多少 dùng rộng hơn.", "你买了几个苹果？", "Nǐ mǎi le jǐ ge píngguǒ?", "Bạn đã mua mấy quả táo?"],
    ["Vị trí với 里", "Danh từ + 里", "里 chỉ phía trong một nơi hoặc vật chứa.", "房间里有一张床。", "Fángjiān lǐ yǒu yì zhāng chuáng.", "Trong phòng có một chiếc giường."],
    ["Gọi điện cho ai", "给 + người + 打电话", "Người nhận cuộc gọi đứng sau 给.", "我给妈妈打电话。", "Wǒ gěi māma dǎ diànhuà.", "Tôi gọi điện cho mẹ."],
    ["Mục đích", "去 + nơi + động từ", "Động từ sau địa điểm nêu mục đích chuyến đi.", "我去北京旅游。", "Wǒ qù Běijīng lǚyóu.", "Tôi đi Bắc Kinh du lịch."],
    ["Thời gian đã qua", "thời gian + động từ + 了", "了 báo hiệu hành động đã hoàn tất.", "周末我看电影了。", "Zhōumò wǒ kàn diànyǐng le.", "Cuối tuần tôi đã xem phim."],
    ["Đáp lời mời", "好啊 / 对不起，我不能…", "Dùng 好啊 để nhận lời và nêu lý do lịch sự khi từ chối.", "好啊，我们一起去吧。", "Hǎo a, wǒmen yìqǐ qù ba.", "Được, chúng ta cùng đi nhé."],
    ["So sánh với 比", "A + 比 + B + tính từ", "Tính từ đứng sau đối tượng được so sánh.", "今天比昨天冷。", "Jīntiān bǐ zuótiān lěng.", "Hôm nay lạnh hơn hôm qua."],
    ["Trải nghiệm với 过", "động từ + 过", "过 cho biết từng có trải nghiệm trong quá khứ.", "我去过中国。", "Wǒ qùguo Zhōngguó.", "Tôi từng đến Trung Quốc."],
    ["Hoàn tất với 了", "động từ + 了 + tân ngữ", "了 sau động từ đánh dấu việc đã hoàn tất.", "我吃了早饭。", "Wǒ chī le zǎofàn.", "Tôi đã ăn sáng."],
    ["Câu hỏi lựa chọn", "A 还是 B？", "还是 nối các lựa chọn trong câu hỏi.", "你喝茶还是咖啡？", "Nǐ hē chá háishi kāfēi?", "Bạn uống trà hay cà phê?"],
    ["Câu hỏi nguyên nhân", "为什么…？因为…", "为什么 hỏi lý do; 因为 mở đầu câu trả lời.", "你为什么学汉语？", "Nǐ wèishénme xué Hànyǔ?", "Vì sao bạn học tiếng Trung?"],
    ["Tiền tệ", "số + 块/元 + số + 角", "块 là cách nói thông dụng của 元; 角 là một phần mười tệ.", "一共二十块五。", "Yígòng èrshí kuài wǔ.", "Tổng cộng 20 tệ 5 hào."],
    ["Kế hoạch với 打算", "打算 + động từ", "打算 diễn tả dự định đã có trong đầu.", "我明年打算出国学习。", "Wǒ míngnián dǎsuàn chūguó xuéxí.", "Năm sau tôi dự định du học."],
    ["Định ngữ với 的", "cụm mô tả + 的 + danh từ", "Cụm trước 的 bổ nghĩa cho danh từ phía sau.", "穿红衣服的人是我姐姐。", "Chuān hóng yīfu de rén shì wǒ jiějie.", "Người mặc đồ đỏ là chị tôi."],
    ["Bổ ngữ kết quả", "động từ + 完/好/到/见", "Thành tố sau động từ nêu kết quả đạt được.", "我做完作业了。", "Wǒ zuòwán zuòyè le.", "Tôi làm xong bài tập rồi."],
    ["会、能、可以", "chủ ngữ + 会/能/可以 + động từ", "会 là kỹ năng; 能 là năng lực/điều kiện; 可以 là sự cho phép.", "我会说汉语。", "Wǒ huì shuō Hànyǔ.", "Tôi biết nói tiếng Trung."],
    ["Khoảng cách với 离", "A + 离 + B + 近/远", "离 nêu khoảng cách giữa hai nơi.", "车站离学校很近。", "Chēzhàn lí xuéxiào hěn jìn.", "Ga xe cách trường rất gần."],
    ["Tần suất", "常常 / 经常 / 有时候 + động từ", "Phó từ tần suất đứng trước động từ.", "我常常坐地铁上班。", "Wǒ chángcháng zuò dìtiě shàngbān.", "Tôi thường đi tàu điện ngầm đi làm."],
    ["Mùa với 的时候", "mùa/thời gian + 的时候", "的时候 tạo cụm chỉ thời điểm.", "冬天的时候这里很冷。", "Dōngtiān de shíhou zhèlǐ hěn lěng.", "Vào mùa đông nơi đây rất lạnh."],
    ["Lời khuyên với 应该", "应该 + động từ", "应该 diễn tả điều nên làm.", "你应该多休息。", "Nǐ yīnggāi duō xiūxi.", "Bạn nên nghỉ ngơi nhiều."],
    ["Vừa… vừa…", "一边…一边…", "Nối hai hành động diễn ra cùng lúc.", "他一边听音乐一边学习。", "Tā yìbiān tīng yīnyuè yìbiān xuéxí.", "Anh ấy vừa nghe nhạc vừa học."],
    ["Yêu cầu tại khách sạn", "我想要 / 我需要…", "Dùng 想要 mềm hơn khi nêu yêu cầu.", "我想要一个安静的房间。", "Wǒ xiǎng yào yí ge ānjìng de fángjiān.", "Tôi muốn một phòng yên tĩnh."],
    ["Đến nơi làm việc", "到 + nơi + 去 + động từ", "到 nêu đích đến; cụm sau nêu hành động tiếp theo.", "我到银行去换钱。", "Wǒ dào yínháng qù huàn qián.", "Tôi đến ngân hàng đổi tiền."],
    ["Nghe hiểu", "听得懂 / 听不懂", "得/不 chen giữa động từ và bổ ngữ để nói có/không đạt được kết quả.", "这句话我听得懂。", "Zhè jù huà wǒ tīngdedǒng.", "Tôi nghe hiểu câu này."],
    ["Đọc hiểu", "看得懂 / 看不懂", "Mẫu khả năng dùng tương tự với động từ 看.", "这本书我看不懂。", "Zhè běn shū wǒ kànbudǒng.", "Tôi đọc không hiểu cuốn sách này."],
    ["Từ và câu", "用 + từ + 说一句话", "用 nêu công cụ hoặc từ được sử dụng.", "请用这个词说一句话。", "Qǐng yòng zhège cí shuō yí jù huà.", "Hãy dùng từ này nói một câu."],
    ["Lại: 又 và 再", "又 + đã xảy ra; 再 + chưa xảy ra", "又 thường nhìn về quá khứ, 再 hướng đến lần tiếp theo.", "他昨天又迟到了。", "Tā zuótiān yòu chídào le.", "Hôm qua anh ấy lại đến muộn."],
    ["Trọng âm câu", "từ cần nhấn + đọc rõ hơn", "Nhấn từ mang thông tin mới, không nhấn đều mọi âm tiết.", "我今天去，不是明天。", "Wǒ jīntiān qù, bú shì míngtiān.", "Tôi đi hôm nay, không phải ngày mai."],
    ["Chính tả", "nghe → nhận thanh → viết chữ", "Tách câu thành cụm ngắn rồi kiểm tra lượng từ và trợ từ.", "老师说一句，我写一句。", "Lǎoshī shuō yí jù, wǒ xiě yí jù.", "Giáo viên nói một câu, tôi viết một câu."],
    ["Hội thoại lịch sự", "请问… / 麻烦你…", "Mở đầu bằng 请问 khi hỏi người lạ; 麻烦你 khi nhờ giúp.", "请问，地铁站怎么走？", "Qǐngwèn, dìtiězhàn zěnme zǒu?", "Xin hỏi, đi đến ga tàu điện thế nào?"],
    ["Ôn trật tự câu", "thời gian + chủ ngữ + nơi chốn + động từ", "Sắp xếp từ thời gian và nơi chốn trước động từ chính.", "明天我在学校考试。", "Míngtiān wǒ zài xuéxiào kǎoshì.", "Ngày mai tôi thi ở trường."],
    ["Thi thử HSK 1", "đọc câu hỏi → tìm từ khóa → chọn", "Đọc toàn câu và loại lựa chọn sai ngữ cảnh.", "他几点去学校？", "Tā jǐ diǎn qù xuéxiào?", "Mấy giờ anh ấy đến trường?"],
    ["Tự sửa lỗi", "chủ ngữ + phó từ + động từ + tân ngữ", "Kiểm tra phó từ đã đứng trước động từ hay chưa.", "我也喜欢喝茶。", "Wǒ yě xǐhuan hē chá.", "Tôi cũng thích uống trà."],
    ["Thi thử HSK 2", "nghe/đọc theo cụm nghĩa", "Dựa vào quan hệ thời gian, nguyên nhân và so sánh để chọn đáp án.", "因为下雨，所以他没来。", "Yīnwèi xiàyǔ, suǒyǐ tā méi lái.", "Vì trời mưa nên anh ấy không đến."],
    ["Cột mốc HSK 2", "500 từ + mẫu câu cốt lõi + phản xạ", "Tiếp tục ôn cách quãng để chuyển kiến thức thành kỹ năng.", "只要每天学习，就会进步。", "Zhǐyào měitiān xuéxí, jiù huì jìnbù.", "Chỉ cần học mỗi ngày thì sẽ tiến bộ."]
  ];

  const byLevel = level => available.filter(word => word.level === level);
  const splitQuotas = (total, count) => Array.from({ length: count }, (_, i) => Math.floor(total / count) + (i < total % count ? 1 : 0));
  const allocate = (pool, startIndex, count) => {
    const quotas = splitQuotas(pool.length, count);
    const buckets = Array.from({ length: count }, () => []);
    const used = new Set();
    buckets.forEach((bucket, i) => {
      const hints = HINTS[startIndex + i] || [];
      for (const word of pool) {
        if (bucket.length >= quotas[i]) break;
        if (!used.has(word.order) && hints.some(hint => word.char.includes(hint) || hint.includes(word.char))) {
          bucket.push(word); used.add(word.order);
        }
      }
    });
    const rest = pool.filter(word => !used.has(word.order));
    let cursor = 0;
    buckets.forEach((bucket, i) => { while (bucket.length < quotas[i]) bucket.push(rest[cursor++]); });
    return buckets;
  };

  const hsk1Buckets = allocate(byLevel(1), 0, 26);
  const hsk2Buckets = allocate(byLevel(2), 26, 14);
  const allOfficial = HSK_2026_VOCABULARY;
  const reviewBuckets = Array.from({ length: 10 }, (_, i) =>
    Array.from({ length: 12 }, (_, j) => allOfficial[(i * 47 + j * 41) % allOfficial.length])
  );
  const buckets = [...hsk1Buckets, ...hsk2Buckets, ...reviewBuckets];

  const makeVocab = word => v(word.char, word.pinyin, word.meaning, word.type, word.exampleCn, word.examplePy, word.exampleVn);
  const distractors = (words, index, field = "meaning") => {
    const values = [words[index][field]];
    for (let offset = 1; values.length < 4; offset++) {
      const candidate = words[(index + offset) % words.length][field];
      if (!values.includes(candidate)) values.push(candidate);
    }
    return values.sort((a, b) => (a.length + index) % 3 - (b.length + index) % 3);
  };

  buckets.forEach((words, index) => {
    const day = index + 11;
    const guide = GRAMMAR[index];
    const vocab = words.map(makeVocab);
    const phase = PHASES.find(item => day >= item.range[0] && day <= item.range[1]).name.replace(/^Giai đoạn \d+: /, "");
    const levelText = day <= 36 ? "HSK 1" : day <= 50 ? "HSK 2" : "HSK 1–2";
    CORE_LESSONS[day] = {
      phase,
      title: FUTURE_TITLES[index],
      focus: `${levelText}: học ${words.length} từ trọng tâm, một mẫu ngữ pháp và luyện đủ nghe · nói · đọc · viết.`,
      ruleOfDay: {
        title: "Quy tắc nhớ nhanh hôm nay",
        rule: guide[2],
        example: `${guide[3]} · ${guide[4]}`,
        tip: `Ghi nhớ mẫu: ${guide[1]}`
      },
      goals: [`Nhớ và dùng được ${words.length} từ trong bài`, `Hiểu mẫu ${guide[1]}`, "Hoàn thành nghe, nói và quiz cuối ngày"],
      pronunciation: { topic: `Nghe và nhại từ khóa ${levelText}`, items: words.slice(0, 5).map(word => ({ pinyin: word.pinyin, description: "Đọc chậm từng âm tiết, sau đó nối tự nhiên.", exampleChar: word.char, meaning: word.meaning })) },
      vocab,
      grammar: [g(...guide)],
      listening: [{ question: "Nghe câu và chọn bản dịch đúng.", audioText: words[0].exampleCn, options: distractors(words, 0, "exampleVn"), answer: words[0].exampleVn }],
      speaking: [{ prompt: `Hãy nói hoặc nhập lại câu: ${words[1].exampleVn}`, expected: words[1].exampleCn }],
      quiz: [
        mc(`${words[2].char} nghĩa là gì?`, distractors(words, 2), words[2].meaning),
        input(`Viết chữ Hán cho: ${words[3].meaning}`, words[3].char),
        mc(`Pinyin đúng của ${words[4].char} là gì?`, [words[4].pinyin, ...words.filter((_, i) => i !== 4).slice(0, 3).map(word => word.pinyin)], words[4].pinyin)
      ]
    };
    dailyData[day] = CORE_LESSONS[day];
  });

  globalThis.HSK_COVERAGE = {
    standard: "HSK 2026 (500 từ tích lũy ở cấp 2)",
    required: HSK_2026_VOCABULARY.length,
    covered: new Set(Object.values(CORE_LESSONS).flatMap(lesson => lesson.vocab.map(wordKey))).size,
    officialCovered: HSK_2026_VOCABULARY.filter(word => Object.values(CORE_LESSONS).some(lesson => lesson.vocab.some(item => wordKey(item) === wordKey(word)))).length
  };
})();
