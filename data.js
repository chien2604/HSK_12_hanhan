  /* Dữ liệu học tách riêng để có thể thay bằng JSON/API sau này. */
const PHASES = [
  { name: "Giai đoạn 1: Pinyin và phát âm nền tảng", range: [1, 7] },
  { name: "Giai đoạn 2: Bẻ khóa chữ Hán", range: [8, 14] },
  { name: "Giai đoạn 3: HSK 1 nền tảng giao tiếp", range: [15, 30] },
  { name: "Giai đoạn 4: HSK 2 mở rộng", range: [31, 45] },
  { name: "Giai đoạn 5: Tiếng Trung ứng dụng thực tế", range: [46, 54] },
  { name: "Giai đoạn 6: Tổng ôn HSK 1–2", range: [55, 60] }
];

const v = (char,pinyin,meaning,type,exampleCn,examplePy,exampleVn) => ({char,pinyin,meaning,type,exampleCn,examplePy,exampleVn});
const g = (title,pattern,explanation,cn,py,vn) => ({title,pattern,explanation,examples:[{cn,py,vn}]});
const mc = (question,options,answer) => ({type:"multiple-choice",question,options,answer});
const input = (question,answer) => ({type:"input",question,answer});

const CORE_LESSONS = {
  1:{phase:"Pinyin & nhập môn",title:"Làm quen tiếng Trung và 4 thanh điệu",focus:"Hiểu pinyin, nghe phân biệt 4 thanh và nói lời chào đầu tiên.",goals:["Nhận biết 4 thanh điệu","Đọc đúng nǐ hǎo","Viết được 你 và 好"],pronunciation:{topic:"4 thanh điệu cơ bản",items:[
    {tone:1,pinyin:"mā",description:"Cao và ngang",exampleChar:"妈",meaning:"mẹ"},{tone:2,pinyin:"má",description:"Đi từ thấp lên cao",exampleChar:"麻",meaning:"cây gai"},{tone:3,pinyin:"mǎ",description:"Hạ xuống rồi đi lên",exampleChar:"马",meaning:"ngựa"},{tone:4,pinyin:"mà",description:"Rơi nhanh, dứt khoát",exampleChar:"骂",meaning:"mắng"},{tone:0,pinyin:"ma",description:"Ngắn và nhẹ",exampleChar:"吗",meaning:"trợ từ hỏi"}]},
    vocab:[v("你","nǐ","bạn","đại từ","你好。","Nǐ hǎo.","Xin chào."),v("好","hǎo","tốt, khỏe","tính từ","我很好。","Wǒ hěn hǎo.","Tôi rất khỏe."),v("我","wǒ","tôi","đại từ","我是学生。","Wǒ shì xuésheng.","Tôi là học sinh."),v("吗","ma","không? / à?","trợ từ","你好吗？","Nǐ hǎo ma?","Bạn khỏe không?"),v("很","hěn","rất","phó từ","她很好。","Tā hěn hǎo.","Cô ấy rất khỏe.")],
    grammar:[g("Câu chào hỏi cơ bản","你好！","Dùng để chào trong hầu hết tình huống thông thường.","老师，你好！","Lǎoshī, nǐ hǎo!","Chào thầy/cô!"),g("Câu hỏi với 吗","Câu kể + 吗？","Thêm 吗 ở cuối câu kể để tạo câu hỏi có/không.","你好吗？","Nǐ hǎo ma?","Bạn khỏe không?")],
    listening:[{question:"Nghe và chọn nghĩa đúng.",audioText:"你好",options:["Xin chào","Cảm ơn","Tạm biệt","Xin lỗi"],answer:"Xin chào"}],speaking:[{prompt:"Hãy nói hoặc nhập câu: Xin chào.",expected:"你好"}],quiz:[mc("nǐ hǎo nghĩa là gì?",["Xin chào","Tạm biệt","Xin lỗi","Cảm ơn"],"Xin chào"),input("Viết chữ Hán cho câu: Xin chào.","你好")]},
  2:{phase:"Pinyin & nhập môn",title:"Thanh mẫu b, p, m, f và lời tạm biệt",focus:"Phân biệt âm bật hơi, nói lời cảm ơn và tạm biệt tự nhiên.",goals:["Phân biệt b/p và m/f","Nói cảm ơn, không có gì","Viết 不 và 谢"],pronunciation:{topic:"Thanh mẫu b · p · m · f",items:[{pinyin:"b",description:"Không bật hơi",exampleChar:"爸",meaning:"bà — bố"},{pinyin:"p",description:"Bật hơi mạnh",exampleChar:"朋",meaning:"péng — bạn"},{pinyin:"m",description:"Âm mũi",exampleChar:"妈",meaning:"mā — mẹ"},{pinyin:"f",description:"Môi dưới chạm răng",exampleChar:"饭",meaning:"fàn — cơm"}]},
    vocab:[v("谢谢","xièxie","cảm ơn","động từ","谢谢你。","Xièxie nǐ.","Cảm ơn bạn."),v("不","bù","không","phó từ","我不好。","Wǒ bù hǎo.","Tôi không khỏe."),v("不客气","bú kèqi","không có gì","cụm từ","不客气！","Bú kèqi!","Không có gì!"),v("再见","zàijiàn","tạm biệt","cụm từ","老师，再见。","Lǎoshī, zàijiàn.","Tạm biệt thầy/cô."),v("爸爸","bàba","bố","danh từ","我爸爸很好。","Wǒ bàba hěn hǎo.","Bố tôi rất khỏe.")],grammar:[g("Phủ định với 不","不 + động/tính từ","不 đứng trước từ cần phủ định. Trước thanh 4, bù thường đọc thành bú.","我不是老师。","Wǒ bú shì lǎoshī.","Tôi không phải giáo viên.")],listening:[{question:"Bạn nghe thấy lời nào?",audioText:"谢谢你",options:["Cảm ơn bạn","Xin chào","Tạm biệt","Không có gì"],answer:"Cảm ơn bạn"}],speaking:[{prompt:"Nhập câu: Cảm ơn bạn.",expected:"谢谢你"}],quiz:[mc("Đáp lại 谢谢 thế nào?",["不客气","再见","你好","不好"],"不客气"),input("Viết chữ Hán của zàijiàn.","再见")]},
  3:{phase:"Pinyin & nhập môn",title:"Giới thiệu tên và quốc tịch",focus:"Tự giới thiệu ngắn gọn bằng mẫu 我叫… và 我是…",goals:["Nói tên của mình","Hỏi tên người khác","Giới thiệu là người Việt Nam"],pronunciation:{topic:"Thanh mẫu d · t · n · l",items:[{pinyin:"d",description:"Đầu lưỡi, không bật hơi",exampleChar:"大",meaning:"dà — lớn"},{pinyin:"t",description:"Đầu lưỡi, bật hơi",exampleChar:"他",meaning:"tā — anh ấy"},{pinyin:"n",description:"Âm mũi",exampleChar:"你",meaning:"nǐ — bạn"},{pinyin:"l",description:"Luồng hơi qua hai bên lưỡi",exampleChar:"来",meaning:"lái — đến"}]},vocab:[v("叫","jiào","tên là, gọi","động từ","我叫安。","Wǒ jiào Ān.","Tôi tên An."),v("什么","shénme","cái gì","đại từ hỏi","你叫什么名字？","Nǐ jiào shénme míngzi?","Bạn tên gì?"),v("名字","míngzi","tên","danh từ","我的名字是兰。","Wǒ de míngzi shì Lán.","Tên tôi là Lan."),v("是","shì","là","động từ","我是越南人。","Wǒ shì Yuènán rén.","Tôi là người Việt Nam."),v("越南人","Yuènán rén","người Việt Nam","danh từ","她是越南人。","Tā shì Yuènán rén.","Cô ấy là người Việt Nam.")],grammar:[g("Giới thiệu tên","我叫 + tên","叫 dùng để nói hoặc hỏi tên.","我叫明。","Wǒ jiào Míng.","Tôi tên Minh."),g("Câu chữ 是","A + 是 + B","是 nối chủ ngữ với danh tính, nghề nghiệp hoặc quốc tịch.","我是学生。","Wǒ shì xuésheng.","Tôi là học sinh.")],listening:[{question:"Người nói tên gì?",audioText:"你好，我叫小明",options:["Tiểu Minh","Tiểu Lan","An","Mai"],answer:"Tiểu Minh"}],speaking:[{prompt:"Nhập câu 'Tôi tên An'.",expected:"我叫安"}],quiz:[mc("你叫什么名字？ dùng để hỏi gì?",["Tên","Tuổi","Quốc tịch","Sức khỏe"],"Tên"),input("Điền chữ còn thiếu: 我__学生。","是")]},
  4:{phase:"Pinyin & nhập môn",title:"Số đếm 0–10 và hỏi tuổi",focus:"Đếm thành thạo từ 0 đến 10, hỏi và trả lời tuổi.",goals:["Đếm 0–10","Hỏi 你几岁？","Nói đúng tuổi của mình"],pronunciation:{topic:"Thanh mẫu g · k · h",items:[{pinyin:"g",description:"Gốc lưỡi, không bật hơi",exampleChar:"个",meaning:"gè — lượng từ"},{pinyin:"k",description:"Gốc lưỡi, bật hơi",exampleChar:"看",meaning:"kàn — nhìn"},{pinyin:"h",description:"Xát nhẹ ở cổ",exampleChar:"好",meaning:"hǎo — tốt"}]},vocab:[v("一","yī","một","số từ","我有一个朋友。","Wǒ yǒu yí ge péngyou.","Tôi có một người bạn."),v("二","èr","hai","số từ","二加二等于四。","Èr jiā èr děngyú sì.","Hai cộng hai bằng bốn."),v("三","sān","ba","số từ","三个学生。","Sān ge xuésheng.","Ba học sinh."),v("几","jǐ","mấy","đại từ hỏi","你几岁？","Nǐ jǐ suì?","Bạn mấy tuổi?"),v("岁","suì","tuổi","lượng từ","我二十岁。","Wǒ èrshí suì.","Tôi 20 tuổi.")],grammar:[g("Hỏi tuổi","你几岁？","几 thường hỏi số lượng nhỏ. Người lớn có thể hỏi 你多大？", "我十八岁。","Wǒ shíbā suì.","Tôi 18 tuổi."),g("Số 11–99","hàng chục + 十 + hàng đơn vị","11 là 十一, 20 là 二十, 25 là 二十五.","她二十五岁。","Tā èrshíwǔ suì.","Cô ấy 25 tuổi.")],listening:[{question:"Người nói bao nhiêu tuổi?",audioText:"我十八岁",options:["18","8","28","12"],answer:"18"}],speaking:[{prompt:"Nhập câu 'Tôi 20 tuổi'.",expected:"我二十岁"}],quiz:[mc("Số 8 trong tiếng Trung là?",["八","九","六","十"],"八"),input("Viết số 12 bằng chữ Hán.","十二")]},
  5:{phase:"Pinyin & nhập môn",title:"Gia đình của tôi",focus:"Giới thiệu những thành viên gần gũi trong gia đình.",goals:["Gọi tên 5 thành viên","Dùng trợ từ sở hữu 的","Hỏi đây là ai"],pronunciation:{topic:"Thanh mẫu j · q · x và ü",items:[{pinyin:"j",description:"Mặt lưỡi, không bật hơi",exampleChar:"家",meaning:"jiā — nhà"},{pinyin:"q",description:"Mặt lưỡi, bật hơi",exampleChar:"去",meaning:"qù — đi"},{pinyin:"x",description:"Mặt lưỡi, âm xát",exampleChar:"学",meaning:"xué — học"},{pinyin:"ü",description:"Tròn môi như u, lưỡi đọc i",exampleChar:"女",meaning:"nǚ — nữ"}]},vocab:[v("家","jiā","nhà, gia đình","danh từ","我家有四个人。","Wǒ jiā yǒu sì ge rén.","Nhà tôi có bốn người."),v("妈妈","māma","mẹ","danh từ","这是我妈妈。","Zhè shì wǒ māma.","Đây là mẹ tôi."),v("哥哥","gēge","anh trai","danh từ","我哥哥是老师。","Wǒ gēge shì lǎoshī.","Anh tôi là giáo viên."),v("妹妹","mèimei","em gái","danh từ","妹妹五岁。","Mèimei wǔ suì.","Em gái 5 tuổi."),v("谁","shéi","ai","đại từ hỏi","她是谁？","Tā shì shéi?","Cô ấy là ai?")],grammar:[g("Sở hữu với 的","A + 的 + B","的 nối người sở hữu A với sự vật B. Quan hệ gia đình gần gũi thường có thể bỏ 的.","这是我的书。","Zhè shì wǒ de shū.","Đây là sách của tôi."),g("Hỏi ai","…是谁？","Dùng 谁 để hỏi danh tính một người.","他是谁？","Tā shì shéi?","Anh ấy là ai?")],listening:[{question:"Đây là ai?",audioText:"这是我妈妈",options:["Mẹ tôi","Bố tôi","Em gái","Giáo viên"],answer:"Mẹ tôi"}],speaking:[{prompt:"Nhập câu 'Đây là mẹ tôi'.",expected:"这是我妈妈"}],quiz:[mc("妹妹 nghĩa là gì?",["Em gái","Chị gái","Anh trai","Mẹ"],"Em gái"),input("Điền từ hỏi: 他是__？","谁")]},
  6:{phase:"Pinyin & nhập môn",title:"Ngày tháng và giờ giấc",focus:"Hỏi giờ, nói ngày tháng và sắp xếp một lịch hẹn đơn giản.",goals:["Hỏi mấy giờ","Nói thứ và ngày","Phân biệt 点 và 分"],pronunciation:{topic:"zh · ch · sh · r",items:[{pinyin:"zh",description:"Cong đầu lưỡi, không bật hơi",exampleChar:"中",meaning:"zhōng — giữa"},{pinyin:"ch",description:"Cong lưỡi, bật hơi",exampleChar:"吃",meaning:"chī — ăn"},{pinyin:"sh",description:"Cong lưỡi, âm xát",exampleChar:"十",meaning:"shí — mười"},{pinyin:"r",description:"Cong lưỡi, rung nhẹ",exampleChar:"日",meaning:"rì — ngày"}]},vocab:[v("今天","jīntiān","hôm nay","danh từ","今天星期一。","Jīntiān xīngqīyī.","Hôm nay là thứ Hai."),v("明天","míngtiān","ngày mai","danh từ","明天见。","Míngtiān jiàn.","Hẹn gặp ngày mai."),v("星期","xīngqī","tuần, thứ","danh từ","今天星期几？","Jīntiān xīngqī jǐ?","Hôm nay thứ mấy?"),v("点","diǎn","giờ","lượng từ","现在八点。","Xiànzài bā diǎn.","Bây giờ 8 giờ."),v("分钟","fēnzhōng","phút","danh từ","休息十分钟。","Xiūxi shí fēnzhōng.","Nghỉ 10 phút.")],grammar:[g("Hỏi giờ","现在几点？","Giờ đứng trước 点, phút đứng trước 分.","现在八点半。","Xiànzài bā diǎn bàn.","Bây giờ 8 giờ rưỡi."),g("Nói ngày","…月…号","Tháng dùng 月, ngày dùng 号 hoặc 日.","今天五月一号。","Jīntiān wǔ yuè yī hào.","Hôm nay là ngày 1 tháng 5.")],listening:[{question:"Bây giờ là mấy giờ?",audioText:"现在九点半",options:["9:30","8:30","9:00","10:30"],answer:"9:30"}],speaking:[{prompt:"Nhập câu 'Bây giờ 8 giờ'.",expected:"现在八点"}],quiz:[mc("星期天 là ngày nào?",["Chủ nhật","Thứ Hai","Thứ Bảy","Hôm nay"],"Chủ nhật"),input("Điền: 现在九__。","点")]},
  7:{phase:"Pinyin & nhập môn",title:"Một ngày của tôi",focus:"Kể những hoạt động thường ngày theo đúng trật tự thời gian.",goals:["Nói 5 hoạt động hằng ngày","Dùng 先…然后…","Hỏi đang làm gì"],pronunciation:{topic:"z · c · s",items:[{pinyin:"z",description:"Đầu lưỡi, không bật hơi",exampleChar:"早",meaning:"zǎo — sớm"},{pinyin:"c",description:"Đầu lưỡi, bật hơi",exampleChar:"菜",meaning:"cài — món ăn"},{pinyin:"s",description:"Âm xát, lưỡi phẳng",exampleChar:"四",meaning:"sì — bốn"}]},vocab:[v("起床","qǐchuáng","thức dậy","động từ","我七点起床。","Wǒ qī diǎn qǐchuáng.","Tôi dậy lúc 7 giờ."),v("学习","xuéxí","học tập","động từ","我学习汉语。","Wǒ xuéxí Hànyǔ.","Tôi học tiếng Trung."),v("工作","gōngzuò","làm việc","động từ","爸爸在工作。","Bàba zài gōngzuò.","Bố đang làm việc."),v("睡觉","shuìjiào","đi ngủ","động từ","我十点睡觉。","Wǒ shí diǎn shuìjiào.","Tôi ngủ lúc 10 giờ."),v("现在","xiànzài","bây giờ","danh từ","你现在做什么？","Nǐ xiànzài zuò shénme?","Bây giờ bạn làm gì?")],grammar:[g("Hành động đang diễn ra","在 + động từ","在 đặt trước động từ để diễn tả hành động đang diễn ra.","我在学习。","Wǒ zài xuéxí.","Tôi đang học."),g("Trình tự hành động","先…，然后…","先 là trước tiên; 然后 là sau đó.","我先吃饭，然后学习。","Wǒ xiān chīfàn, ránhòu xuéxí.","Tôi ăn trước, sau đó học.")],listening:[{question:"Người nói làm gì lúc 7 giờ?",audioText:"我七点起床",options:["Thức dậy","Đi ngủ","Học bài","Đi làm"],answer:"Thức dậy"}],speaking:[{prompt:"Nhập câu 'Tôi đang học'.",expected:"我在学习"}],quiz:[mc("睡觉 nghĩa là gì?",["Đi ngủ","Thức dậy","Làm việc","Ăn cơm"],"Đi ngủ"),input("Điền: 我__学习。 (đang)","在")]},
  8:{phase:"Pinyin & nhập môn",title:"Ăn uống và gọi món",focus:"Nói món mình thích, gọi đồ ăn và hỏi giá cơ bản.",goals:["Gọi món lịch sự","Nói thích/không thích","Hỏi bao nhiêu tiền"],pronunciation:{topic:"Vận mẫu a · o · e · ai · ei",items:[{pinyin:"a",description:"Mở miệng rộng",exampleChar:"八",meaning:"bā — tám"},{pinyin:"o",description:"Tròn môi",exampleChar:"我",meaning:"wǒ — tôi"},{pinyin:"e",description:"Lưỡi lùi, môi tự nhiên",exampleChar:"饿",meaning:"è — đói"},{pinyin:"ai",description:"Trượt từ a sang i",exampleChar:"爱",meaning:"ài — yêu"},{pinyin:"ei",description:"Trượt từ e sang i",exampleChar:"杯",meaning:"bēi — cốc"}]},vocab:[v("吃","chī","ăn","động từ","我吃米饭。","Wǒ chī mǐfàn.","Tôi ăn cơm."),v("喝","hē","uống","động từ","她喝茶。","Tā hē chá.","Cô ấy uống trà."),v("米饭","mǐfàn","cơm","danh từ","我要米饭。","Wǒ yào mǐfàn.","Tôi muốn cơm."),v("水","shuǐ","nước","danh từ","请给我水。","Qǐng gěi wǒ shuǐ.","Vui lòng cho tôi nước."),v("喜欢","xǐhuan","thích","động từ","我喜欢中国菜。","Wǒ xǐhuan Zhōngguó cài.","Tôi thích món Trung Quốc.")],grammar:[g("Gọi món với 要","我要 + món","要 diễn tả mong muốn, dùng phổ biến khi gọi món.","我要一杯茶。","Wǒ yào yì bēi chá.","Tôi muốn một cốc trà."),g("Nói sở thích","喜欢 + danh/động từ","喜欢 đứng trước điều mình thích.","我喜欢喝咖啡。","Wǒ xǐhuan hē kāfēi.","Tôi thích uống cà phê.")],listening:[{question:"Khách muốn uống gì?",audioText:"我要一杯茶",options:["Trà","Nước","Cà phê","Sữa"],answer:"Trà"}],speaking:[{prompt:"Nhập câu 'Tôi muốn một cốc trà'.",expected:"我要一杯茶"}],quiz:[mc("喝 dùng cho hành động nào?",["Uống","Ăn","Mua","Nấu"],"Uống"),input("Điền: 我__中国菜。 (thích)","喜欢")]},
  9:{phase:"Pinyin & nhập môn",title:"Địa điểm và phương hướng",focus:"Hỏi một địa điểm ở đâu và hiểu chỉ dẫn gần, xa, trái, phải.",goals:["Hỏi …在哪儿？","Nói ở bên trái/phải","Dùng 里 và 上"],pronunciation:{topic:"Vận mẫu an · en · ang · eng · ong",items:[{pinyin:"an",description:"Âm mũi trước",exampleChar:"三",meaning:"sān — ba"},{pinyin:"en",description:"Âm mũi trước, miệng hẹp",exampleChar:"人",meaning:"rén — người"},{pinyin:"ang",description:"Âm mũi sau",exampleChar:"上",meaning:"shàng — trên"},{pinyin:"eng",description:"Mũi sau, lưỡi lùi",exampleChar:"冷",meaning:"lěng — lạnh"},{pinyin:"ong",description:"Mũi sau, tròn môi",exampleChar:"中",meaning:"zhōng — giữa"}]},vocab:[v("哪儿","nǎr","đâu","đại từ hỏi","洗手间在哪儿？","Xǐshǒujiān zài nǎr?","Nhà vệ sinh ở đâu?"),v("这里","zhèlǐ","ở đây","đại từ","我住在这里。","Wǒ zhù zài zhèlǐ.","Tôi sống ở đây."),v("学校","xuéxiào","trường học","danh từ","学校在前面。","Xuéxiào zài qiánmiàn.","Trường học ở phía trước."),v("左边","zuǒbian","bên trái","danh từ","商店在左边。","Shāngdiàn zài zuǒbian.","Cửa hàng ở bên trái."),v("右边","yòubian","bên phải","danh từ","医院在右边。","Yīyuàn zài yòubian.","Bệnh viện ở bên phải.")],grammar:[g("Hỏi vị trí","Địa điểm + 在哪儿？","在哪儿 đặt cuối câu để hỏi vị trí.","火车站在哪儿？","Huǒchēzhàn zài nǎr?","Ga tàu ở đâu?"),g("Nói vị trí","A + 在 + B + phương vị","Từ phương vị như 里, 上, 下, 左边 đứng sau B.","书在桌子上。","Shū zài zhuōzi shàng.","Sách ở trên bàn.")],listening:[{question:"Trường học ở đâu?",audioText:"学校在左边",options:["Bên trái","Bên phải","Phía trước","Ở đây"],answer:"Bên trái"}],speaking:[{prompt:"Nhập câu 'Nhà vệ sinh ở đâu?'.",expected:"洗手间在哪儿"}],quiz:[mc("右边 nghĩa là gì?",["Bên phải","Bên trái","Phía trên","Phía trong"],"Bên phải"),input("Điền: 学校__哪儿？","在")]},
  10:{phase:"Pinyin & nhập môn",title:"Tổng ôn nhập môn: cuộc gặp đầu tiên",focus:"Ghép kiến thức 9 ngày thành một đoạn hội thoại trọn vẹn.",goals:["Tự giới thiệu 4 câu","Phản xạ hỏi–đáp cơ bản","Hoàn thành bài kiểm tra chặng 1"],pronunciation:{topic:"Biến điệu trong hội thoại",items:[{pinyin:"ní hǎo",description:"Hai thanh 3: âm đầu đọc gần thanh 2",exampleChar:"你好",meaning:"xin chào"},{pinyin:"bú shì",description:"不 trước thanh 4 đọc thành bú",exampleChar:"不是",meaning:"không phải"},{pinyin:"yí ge",description:"一 trước thanh 4 đọc thành yí",exampleChar:"一个",meaning:"một cái"},{pinyin:"yì tiān",description:"一 trước thanh 1/2/3 đọc thành yì",exampleChar:"一天",meaning:"một ngày"}]},vocab:[v("认识","rènshi","quen, biết","động từ","很高兴认识你。","Hěn gāoxìng rènshi nǐ.","Rất vui được biết bạn."),v("高兴","gāoxìng","vui","tính từ","我很高兴。","Wǒ hěn gāoxìng.","Tôi rất vui."),v("朋友","péngyou","bạn bè","danh từ","他是我的朋友。","Tā shì wǒ de péngyou.","Anh ấy là bạn tôi."),v("汉语","Hànyǔ","tiếng Trung","danh từ","我学习汉语。","Wǒ xuéxí Hànyǔ.","Tôi học tiếng Trung."),v("也","yě","cũng","phó từ","我也是学生。","Wǒ yě shì xuésheng.","Tôi cũng là học sinh.")],grammar:[g("Cũng với 也","Chủ ngữ + 也 + động từ","也 luôn đứng trước động từ hoặc 是.","她也喜欢汉语。","Tā yě xǐhuan Hànyǔ.","Cô ấy cũng thích tiếng Trung."),g("Lời làm quen","很高兴认识你","Câu lịch sự dùng khi gặp một người lần đầu.","我也很高兴认识你。","Wǒ yě hěn gāoxìng rènshi nǐ.","Tôi cũng rất vui được biết bạn.")],listening:[{question:"Người nói đang làm gì?",audioText:"你好，我叫安，我是越南人，我学习汉语",options:["Tự giới thiệu","Gọi món","Hỏi đường","Hỏi giờ"],answer:"Tự giới thiệu"}],speaking:[{prompt:"Nhập câu 'Rất vui được biết bạn'.",expected:"很高兴认识你"}],quiz:[mc("我也喜欢汉语 nghĩa là gì?",["Tôi cũng thích tiếng Trung","Tôi không học tiếng Trung","Bạn tôi là người Trung Quốc","Tôi rất vui"],"Tôi cũng thích tiếng Trung"),input("Viết câu: Tôi là người Việt Nam.","我是越南人"),mc("Cách đọc đúng của 你好 trong hội thoại?",["ní hǎo","nǐ hǎo","nì hāo","ní hào"],"ní hǎo")]}
};

const FUTURE_TITLES = [
  "Lớp học và đồ dùng học tập","Sở thích của bạn","Mua sắm cơ bản","Màu sắc và quần áo","Thời tiết hôm nay","Phương tiện đi lại","Ở nhà hàng","Sức khỏe và cơ thể","Nghề nghiệp","Động vật quen thuộc","Ôn từ vựng HSK 1 · phần 1","Ôn ngữ pháp HSK 1 · phần 1","Luyện nghe HSK 1","Luyện nói HSK 1",
  "Hẹn gặp bạn bè","Đi siêu thị","Thuê phòng","Gọi điện thoại","Một chuyến du lịch","Kể về cuối tuần","Mời và đáp lời mời","So sánh đơn giản với 比","Trải nghiệm với 过","Hành động hoàn tất với 了","Ôn hội thoại HSK 1","Đề kiểm tra HSK 1",
  "Mở rộng số lượng và tiền tệ","Kế hoạch tương lai","Mô tả người và vật","Bổ ngữ kết quả","Khả năng với 会、能、可以","Khoảng cách và phương hướng","Thói quen và tần suất","Mùa và khí hậu","Khám bệnh","Học tập và công việc","Giao tiếp tại khách sạn","Bưu điện và ngân hàng","Đề luyện nghe HSK 2","Đề luyện đọc HSK 2",
  "Hệ thống hóa 300 từ HSK","Phân biệt từ dễ nhầm","Phản xạ thanh điệu","Chép chính tả","Hội thoại theo tình huống","Tổng ôn ngữ pháp","Thi thử HSK 1","Chữa đề HSK 1","Thi thử HSK 2","Chinh phục cột mốc HSK 1–2"
];

const CORE_RULES_OF_DAY = {
  1: {
    title: "Quy tắc nhớ nhanh hôm nay",
    rule: "Khi hai thanh 3 đứng cạnh nhau, âm đầu thường đọc gần thành thanh 2.",
    example: "你好: nǐ hǎo → đọc là ní hǎo.",
    tip: "Nhớ nhanh: 3 + 3 khi đọc thành 2 + 3."
  },
  2: {
    title: "Quy tắc nhớ nhanh hôm nay",
    rule: "Pinyin b không đọc như b tiếng Việt; nó gần âm p nhưng không bật hơi.",
    example: "ba 八 khác pa 怕 ở luồng hơi.",
    tip: "Đặt tay trước miệng: p có hơi bật ra rõ, b thì không."
  },
  3: {
    title: "Quy tắc nhớ nhanh hôm nay",
    rule: "d/t dùng đầu lưỡi; d không bật hơi, t bật hơi mạnh.",
    example: "dà 大 khác tā 他 ở luồng hơi và vị trí đầu lưỡi.",
    tip: "Đọc t thì để tay trước miệng cảm nhận hơi bật ra."
  },
  4: {
    title: "Quy tắc nhớ nhanh hôm nay",
    rule: "g/k/h là nhóm gốc lưỡi; g không bật hơi, k bật hơi, h là âm xát nhẹ.",
    example: "gè 个 khác kàn 看 ở luồng hơi.",
    tip: "Đẩy phần sau lưỡi lên nhẹ, đừng đọc thành g/k kiểu tiếng Việt quá nặng."
  },
  5: {
    title: "Quy tắc nhớ nhanh hôm nay",
    rule: "Sau j/q/x, âm ü vẫn đọc là ü nhưng khi viết bỏ hai chấm.",
    example: "jǚ viết là ju, qù viết là qu, xué 写 là xué.",
    tip: "Miệng tròn như u, lưỡi đặt phía trước như i."
  },
  6: {
    title: "Quy tắc nhớ nhanh hôm nay",
    rule: "zh/ch/sh/r là nhóm cong lưỡi.",
    example: "zhi 知, chi 吃, shi 是 đều cần cong đầu lưỡi nhẹ.",
    tip: "Cong nhẹ thôi; cong quá sẽ làm âm bị cứng và khó nghe."
  },
  7: {
    title: "Quy tắc nhớ nhanh hôm nay",
    rule: "z/c/s là nhóm lưỡi phẳng, không cong lưỡi như zh/ch/sh.",
    example: "zi 字 khác zhi 知; si 四 khác shi 是.",
    tip: "Đầu lưỡi để phẳng gần răng trên."
  },
  8: {
    title: "Quy tắc nhớ nhanh hôm nay",
    rule: "Vận mẫu kép cần đọc liền mạch như một âm trượt, không tách đôi.",
    example: "ài 爱 trượt từ a sang i; bēi 杯 trượt từ e sang i.",
    tip: "Đọc chậm một lần rồi nối nhanh hơn, đừng ngắt giữa hai phần."
  },
  9: {
    title: "Quy tắc nhớ nhanh hôm nay",
    rule: "Phân biệt mũi trước -n và mũi sau -ng bằng vị trí lưỡi.",
    example: "sān 三 kết ở đầu lưỡi; shàng 上 kết sâu hơn phía sau.",
    tip: "Âm -ng vang hơn và lưỡi lùi về sau hơn."
  },
  10: {
    title: "Quy tắc nhớ nhanh hôm nay",
    rule: "不 và 一 đổi thanh theo âm đứng sau trong hội thoại tự nhiên.",
    example: "不是 đọc bú shì; 一个 đọc yí ge; 一天 đọc yì tiān.",
    tip: "Đừng học từng chữ rời: hãy luyện theo cụm ngắn."
  }
};
Object.entries(CORE_RULES_OF_DAY).forEach(([day, ruleOfDay]) => { CORE_LESSONS[day].ruleOfDay = ruleOfDay; });

/* future-lessons.js bổ sung ngày 11–60 trước khi app.js khởi động. */
const dailyData = { ...CORE_LESSONS };

const PRONUNCIATION_BOARD = {
  tones:[
    {name:"Thanh 1",py:"mā",symbol:"¯",desc:"Cao và ngang",points:"8,10 92,10",audio:"妈"},
    {name:"Thanh 2",py:"má",symbol:"´",desc:"Đi từ thấp lên cao",points:"8,32 92,7",audio:"麻"},
    {name:"Thanh 3",py:"mǎ",symbol:"ˇ",desc:"Xuống rồi đi lên",points:"8,18 45,34 92,8",audio:"马"},
    {name:"Thanh 4",py:"mà",symbol:"`",desc:"Rơi mạnh và dứt khoát",points:"8,7 92,34",audio:"骂"},
    {name:"Thanh nhẹ",py:"ma",symbol:"·",desc:"Ngắn, nhẹ, không nhấn",points:"22,21 66,24",audio:"吗"}
  ],
  initials:["b","p","m","f","d","t","n","l","g","k","h","j","q","x","zh","ch","sh","r","z","c","s","y","w"],
  finals:["a","o","e","i","u","ü","ai","ei","ao","ou","an","en","ang","eng","ong","ia","ie","iao","iu","ian","in","iang","ing","iong","ua","uo","uai","ui","uan","un","uang","ueng","üe","üan","ün"],
  rules:[
    ["Hai thanh 3","nǐ hǎo được đọc thành ní hǎo: âm tiết đầu biến gần thành thanh 2."],
    ["Biến điệu của 不","bù đứng trước thanh 4 sẽ đọc thành bú, ví dụ bú shì (不是)."],
    ["Biến điệu của 一","yí trước thanh 4; yì trước thanh 1, 2, 3; yī khi đọc số hoặc đứng một mình."],
    ["Quy tắc ü","j/q/x + ü bỏ hai chấm khi viết: ju, qu, xu, nhưng vẫn giữ cách phát âm ü."],
    ["Thanh nhẹ","吗, 呢, 的, 了 thường được đọc ngắn và nhẹ trong nhiều ngữ cảnh."]
  ]
};
