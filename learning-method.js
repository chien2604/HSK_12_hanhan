/* Lớp phương pháp học: scaffolding, active recall, chữ Hán, bút thuận và thương mại 80/20. */
const radicalsData = [
  {radical:"人",nameVi:"bộ Nhân",pinyin:"rén",meaning:"người",position:"đứng độc lập hoặc biến thể bên trái 亻",examples:["人","你","他","休"],story:"Hình người đang đứng.",memoryTip:"Có người trong chữ → thường liên quan đến người/hành động của người."},
  {radical:"亻",nameVi:"bộ Nhân đứng",pinyin:"rén",meaning:"người",position:"bên trái",examples:["你","他","们","休"],story:"Người đứng nép sang trái để ghép với phần khác.",memoryTip:"亻 là người phiên bản gọn khi đứng bên trái."},
  {radical:"女",nameVi:"bộ Nữ",pinyin:"nǚ",meaning:"phụ nữ, con gái",position:"độc lập, bên trái hoặc phía dưới",examples:["女","好","妈","妹"],story:"Dáng người phụ nữ trong chữ cổ.",memoryTip:"Thấy 女 hãy nghĩ đến mẹ, chị em, con gái hoặc nét mềm."},
  {radical:"子",nameVi:"bộ Tử",pinyin:"zǐ",meaning:"đứa trẻ, con",position:"độc lập, bên phải hoặc phía dưới",examples:["子","好","字","学"],story:"Hình đứa trẻ dang tay.",memoryTip:"女 + 子 = 好: mẹ và con ở cạnh nhau là điều tốt đẹp."},
  {radical:"口",nameVi:"bộ Khẩu",pinyin:"kǒu",meaning:"miệng, cửa",position:"độc lập, bên trái hoặc bao quanh",examples:["口","吗","叫","吃"],story:"Một cái miệng mở ra để nói/ăn.",memoryTip:"口 thường gợi nói, hỏi, ăn uống hoặc cửa/cửa khẩu."},
  {radical:"囗",nameVi:"bộ Vi",pinyin:"wéi",meaning:"vây quanh, khung bao",position:"bao quanh ngoài chữ",examples:["国","回","园"],story:"Một vòng rào bao quanh bên ngoài.",memoryTip:"Gặp khung bao: vào nhà trước, đóng cửa sau khi viết."},
  {radical:"木",nameVi:"bộ Mộc",pinyin:"mù",meaning:"cây, gỗ",position:"độc lập, bên trái hoặc bên dưới",examples:["木","休","林","杯"],story:"Một cái cây có thân, cành và rễ.",memoryTip:"木 liên quan đến cây, gỗ, đồ vật bằng gỗ."},
  {radical:"水",nameVi:"bộ Thủy",pinyin:"shuǐ",meaning:"nước",position:"độc lập hoặc biến thể 氵 bên trái",examples:["水","汉","洗","海"],story:"Dòng nước đang chảy.",memoryTip:"Nước đứng một mình là 水; sang trái thường thành 氵."},
  {radical:"氵",nameVi:"bộ Thủy ba chấm",pinyin:"shuǐ",meaning:"nước",position:"bên trái",examples:["汉","洗","海","河"],story:"Ba giọt nước chảy cạnh chữ.",memoryTip:"Có 氵 thường liên quan đến nước, sông, rửa, biển."},
  {radical:"日",nameVi:"bộ Nhật",pinyin:"rì",meaning:"mặt trời, ngày",position:"độc lập, bên trái hoặc bên trên",examples:["日","明","早","星"],story:"Mặt trời được vẽ thành ô vuông có nét giữa.",memoryTip:"日 thường gợi ngày, sáng, thời gian."},
  {radical:"月",nameVi:"bộ Nguyệt",pinyin:"yuè",meaning:"trăng; cũng dùng cho cơ thể",position:"độc lập hoặc bên trái/phải",examples:["月","明","朋","服"],story:"Vầng trăng khuyết được vuông hóa.",memoryTip:"月 trong nhiều chữ HSK cũng liên quan đến cơ thể/thời gian."},
  {radical:"宀",nameVi:"bộ Miên",pinyin:"mián",meaning:"mái nhà",position:"phía trên",examples:["安","家","字","客"],story:"Một mái nhà che phía trên.",memoryTip:"宀 như cái mái: phần dưới là thứ ở trong nhà."},
  {radical:"心",nameVi:"bộ Tâm",pinyin:"xīn",meaning:"tim, cảm xúc, suy nghĩ",position:"độc lập, phía dưới hoặc biến thể 忄",examples:["心","想","您","忘"],story:"Trái tim được cách điệu.",memoryTip:"心/忄 thường nói về cảm xúc, nhớ, nghĩ, thích."},
  {radical:"忄",nameVi:"bộ Tâm đứng",pinyin:"xīn",meaning:"tâm trí, cảm xúc",position:"bên trái",examples:["快","怕","忙"],story:"Trái tim thu gọn khi đứng cạnh chữ khác.",memoryTip:"忄 là cảm xúc chạy dọc bên trái."},
  {radical:"手",nameVi:"bộ Thủ",pinyin:"shǒu",meaning:"tay",position:"độc lập hoặc biến thể 扌 bên trái",examples:["手","看","拿","打"],story:"Bàn tay có các ngón.",memoryTip:"Có 手/扌 thường là hành động bằng tay."},
  {radical:"扌",nameVi:"bộ Thủ đứng",pinyin:"shǒu",meaning:"tay, cầm nắm",position:"bên trái",examples:["打","找","拉","报"],story:"Bàn tay thu gọn để đứng bên trái.",memoryTip:"扌 thường là cầm, kéo, đánh, báo, thao tác."},
  {radical:"言",nameVi:"bộ Ngôn",pinyin:"yán",meaning:"lời nói",position:"độc lập hoặc biến thể 讠",examples:["说","语","请","认"],story:"Lời nói xếp thành từng nét.",memoryTip:"讠/言 liên quan đến nói, hỏi, ngôn ngữ."},
  {radical:"讠",nameVi:"bộ Ngôn đứng",pinyin:"yán",meaning:"lời nói",position:"bên trái",examples:["说","语","请","谢"],story:"Bộ Ngôn viết gọn ở bên trái.",memoryTip:"Thấy 讠 hãy nghĩ: miệng đang nói bằng chữ."},
  {radical:"火",nameVi:"bộ Hỏa",pinyin:"huǒ",meaning:"lửa",position:"độc lập, bên trái hoặc phía dưới 灬",examples:["火","热","点"],story:"Ngọn lửa bốc lên.",memoryTip:"火/灬 thường liên quan đến nóng, nấu, cháy."},
  {radical:"灬",nameVi:"bộ Hỏa dưới",pinyin:"huǒ",meaning:"lửa, nhiệt",position:"phía dưới",examples:["热","点","煮"],story:"Bốn chấm như than/lửa bên dưới.",memoryTip:"灬 là lửa nằm dưới đáy chữ."},
  {radical:"土",nameVi:"bộ Thổ",pinyin:"tǔ",meaning:"đất",position:"độc lập hoặc bên trái",examples:["土","地","坐"],story:"Mầm cây mọc lên từ mặt đất.",memoryTip:"土 gợi đất, nền, nơi chốn."},
  {radical:"艹",nameVi:"bộ Thảo",pinyin:"cǎo",meaning:"cỏ, cây cỏ",position:"phía trên",examples:["茶","菜","药","花"],story:"Hai nhánh cỏ mọc trên đầu chữ.",memoryTip:"艹 thường liên quan đến cây, rau, trà, thuốc."},
  {radical:"贝",nameVi:"bộ Bối",pinyin:"bèi",meaning:"vỏ sò, tiền của",position:"bên phải hoặc phía dưới",examples:["贵","买","货"],story:"Vỏ sò từng dùng làm tiền.",memoryTip:"贝 hay dính đến tiền, giá trị, hàng hóa."},
  {radical:"车",nameVi:"bộ Xa",pinyin:"chē",meaning:"xe",position:"độc lập hoặc bên trái",examples:["车","辆","转"],story:"Hình chiếc xe nhìn từ trên xuống.",memoryTip:"车 liên quan đến xe, vận chuyển, logistics."},
  {radical:"辶",nameVi:"bộ Sước",pinyin:"chuò",meaning:"đi, di chuyển",position:"bao dưới/bên trái",examples:["这","进","过","送"],story:"Dấu chân đi trên đường.",memoryTip:"辶 thường nói về đi, qua, đến, gửi."},
  {radical:"门",nameVi:"bộ Môn",pinyin:"mén",meaning:"cửa",position:"bao ngoài",examples:["门","问","间"],story:"Hai cánh cửa mở ra.",memoryTip:"门 là khung cửa; bên trong là thứ xảy ra trong cửa."},
  {radical:"纟",nameVi:"bộ Mịch",pinyin:"mì",meaning:"tơ, sợi",position:"bên trái",examples:["红","给","纸"],story:"Sợi tơ được xoắn lại.",memoryTip:"纟 thường liên quan màu, giấy, dây, cho/giao."},
  {radical:"衣",nameVi:"bộ Y",pinyin:"yī",meaning:"quần áo",position:"độc lập hoặc biến thể 衤",examples:["衣","衫","被"],story:"Áo có cổ và tay áo.",memoryTip:"衣/衤 thường liên quan đến mặc, quần áo."},
  {radical:"食",nameVi:"bộ Thực",pinyin:"shí",meaning:"ăn uống",position:"độc lập hoặc biến thể 饣",examples:["饭","饺","馆"],story:"Đồ ăn đựng trong bát.",memoryTip:"饣 thường xuất hiện trong món ăn."},
  {radical:"目",nameVi:"bộ Mục",pinyin:"mù",meaning:"mắt",position:"độc lập hoặc bên trái",examples:["看","眼","着"],story:"Con mắt được dựng đứng.",memoryTip:"目 liên quan nhìn, mắt, quan sát."}
];

const strokeRulesData = [
  {title:"Từ trên xuống dưới",explanation:"Phần ở trên viết trước, phần ở dưới viết sau để chữ không bị lệch.",exampleChar:"三",exampleSteps:["Viết nét ngang trên","Viết nét ngang giữa","Viết nét ngang dưới"],tip:"Giống xây nhà: đặt tầng trên theo trật tự rồi mới xuống dưới."},
  {title:"Từ trái sang phải",explanation:"Bộ phận bên trái thường viết trước bộ phận bên phải.",exampleChar:"你",exampleSteps:["Viết 亻 bên trái","Viết phần 尔 bên phải"],tip:"Chữ trái-phải thường trái hẹp, phải rộng."},
  {title:"Ngang trước, sổ sau",explanation:"Khi nét ngang và nét sổ cắt nhau, thường viết ngang trước.",exampleChar:"十",exampleSteps:["Viết 横 héng","Viết 竖 shù"],tip:"Ngang đặt khung, sổ xuyên qua sau."},
  {title:"Phẩy trước, mác sau",explanation:"撇 thường đi trước 捺 để giữ nhịp mở chữ.",exampleChar:"人",exampleSteps:["Viết 撇 bên trái","Viết 捺 bên phải"],tip:"Phẩy kéo ra, mác đỡ lại."},
  {title:"Ngoài trước, trong sau",explanation:"Với chữ có khung bao, viết phần bao ngoài trước rồi mới viết phần trong.",exampleChar:"同",exampleSteps:["Viết khung ngoài","Viết phần bên trong"],tip:"Mở cánh cửa trước rồi mới đặt đồ vào trong."},
  {title:"Vào nhà trước, đóng cửa sau",explanation:"Với 国, 回, 园: viết khung, viết ruột, nét đáy cuối cùng như đóng cửa.",exampleChar:"国",exampleSteps:["Viết khung ngoài nhưng chưa đóng đáy","Viết 玉 bên trong","Viết nét ngang đáy cuối cùng"],tip:"Đừng đóng cửa trước khi người trong nhà vào."},
  {title:"Giữa trước, hai bên sau",explanation:"Với chữ đối xứng, nét giữa giúp canh trọng tâm.",exampleChar:"小",exampleSteps:["Viết nét giữa","Viết chấm/trái","Viết chấm/phải"],tip:"Dựng cột giữa trước, hai bên cân theo sau."},
  {title:"Nét bao ngoài trước, nét đáy cuối",explanation:"Khung ngoài giúp định tỷ lệ; nét đáy hoàn tất chữ.",exampleChar:"回",exampleSteps:["Mở khung ngoài","Viết 口 bên trong","Đóng nét đáy ngoài"],tip:"Khung chữ phải có không gian thở, đừng ép ruột chữ."}
];

const basicStrokesData = [
  {stroke:"一",nameCn:"横",pinyin:"héng",nameVi:"nét ngang",howToWrite:"Đưa bút từ trái sang phải, hơi chắc tay ở đầu và cuối nét.",commonMistake:"Viết xiên quá hoặc quá cong.",exampleChars:["一","二","十","木"]},
  {stroke:"丨",nameCn:"竖",pinyin:"shù",nameVi:"nét sổ",howToWrite:"Đưa bút từ trên xuống dưới, giữ trục thẳng.",commonMistake:"Nét bị nghiêng làm chữ mất trọng tâm.",exampleChars:["十","中","木"]},
  {stroke:"丶",nameCn:"点",pinyin:"diǎn",nameVi:"nét chấm",howToWrite:"Chấm ngắn, có hướng, không phải một dấu tròn.",commonMistake:"Chấm quá to hoặc đặt sai vị trí.",exampleChars:["六","不","字"]},
  {stroke:"㇀",nameCn:"提",pinyin:"tí",nameVi:"nét hất",howToWrite:"Hất từ trái dưới lên phải trên, gọn và nhanh.",commonMistake:"Viết như nét ngang khiến chữ nặng.",exampleChars:["地","我","洗"]},
  {stroke:"丿",nameCn:"撇",pinyin:"piě",nameVi:"nét phẩy",howToWrite:"Kéo từ phải trên xuống trái dưới, cuối nét nhẹ dần.",commonMistake:"Kéo quá thẳng hoặc quá dài.",exampleChars:["人","大","木"]},
  {stroke:"㇏",nameCn:"捺",pinyin:"nà",nameVi:"nét mác",howToWrite:"Kéo từ trái trên xuống phải dưới, cuối nét mở nhẹ.",commonMistake:"Không có độ đỡ ở cuối nét.",exampleChars:["人","大","木"]},
  {stroke:"𠃍",nameCn:"折",pinyin:"zhé",nameVi:"nét gập",howToWrite:"Đổi hướng dứt khoát ở góc gập, không nhấc bút giữa chừng.",commonMistake:"Gập tròn quá làm chữ thiếu lực.",exampleChars:["口","日","回"]},
  {stroke:"亅",nameCn:"钩",pinyin:"gōu",nameVi:"nét móc",howToWrite:"Đi hết nét chính rồi móc ngắn, rõ hướng.",commonMistake:"Móc quá dài hoặc móc sai phía.",exampleChars:["小","手","我"]}
];

const businessChineseData = [
  {word:"出口",pinyin:"chūkǒu",meaning:"xuất khẩu",topic:"Xuất khẩu và nhập khẩu",breakdown:[{char:"出",meaning:"đi ra"},{char:"口",meaning:"cửa/miệng/cửa khẩu"}],context:"Dùng trong logistics, hải quan và thương mại quốc tế.",exampleCn:"越南出口水果到中国。",examplePy:"Yuènán chūkǒu shuǐguǒ dào Zhōngguó.",exampleVn:"Việt Nam xuất khẩu trái cây sang Trung Quốc.",memoryTip:"出口 là hàng đi ra khỏi cửa khẩu."},
  {word:"进口",pinyin:"jìnkǒu",meaning:"nhập khẩu",topic:"Xuất khẩu và nhập khẩu",breakdown:[{char:"进",meaning:"đi vào"},{char:"口",meaning:"cửa khẩu"}],context:"Dùng khi hàng đi vào một thị trường.",exampleCn:"中国进口很多水果。",examplePy:"Zhōngguó jìnkǒu hěn duō shuǐguǒ.",exampleVn:"Trung Quốc nhập khẩu rất nhiều trái cây.",memoryTip:"进口 là hàng đi vào cửa khẩu."},
  {word:"中国市场",pinyin:"Zhōngguó shìchǎng",meaning:"thị trường Trung Quốc",topic:"Xuất khẩu và nhập khẩu",breakdown:[{char:"市场",meaning:"thị trường"}],context:"Dùng khi nói về bán hàng sang Trung Quốc.",exampleCn:"我们想了解中国市场。",examplePy:"Wǒmen xiǎng liǎojiě Zhōngguó shìchǎng.",exampleVn:"Chúng tôi muốn tìm hiểu thị trường Trung Quốc.",memoryTip:"市场 = nơi mua bán."},
  {word:"越南产品",pinyin:"Yuènán chǎnpǐn",meaning:"sản phẩm Việt Nam",topic:"Xuất khẩu và nhập khẩu",breakdown:[{char:"产品",meaning:"sản phẩm"}],context:"Dùng khi giới thiệu hàng Việt Nam.",exampleCn:"这是越南产品。",examplePy:"Zhè shì Yuènán chǎnpǐn.",exampleVn:"Đây là sản phẩm Việt Nam.",memoryTip:"产品 là thứ được sản xuất ra."},
  {word:"物流",pinyin:"wùliú",meaning:"logistics",topic:"Logistics và vận chuyển",breakdown:[{char:"物",meaning:"vật/hàng"},{char:"流",meaning:"dòng chảy"}],context:"Dòng chảy của hàng hóa từ nơi bán đến nơi mua.",exampleCn:"物流很重要。",examplePy:"Wùliú hěn zhòngyào.",exampleVn:"Logistics rất quan trọng.",memoryTip:"物流 = dòng chảy của hàng hóa."},
  {word:"运输",pinyin:"yùnshū",meaning:"vận chuyển",topic:"Logistics và vận chuyển",breakdown:[{char:"运",meaning:"chuyển vận"},{char:"输",meaning:"chuyển đi"}],context:"Dùng cho vận chuyển hàng bằng xe, tàu, máy bay.",exampleCn:"货物正在运输。",examplePy:"Huòwù zhèngzài yùnshū.",exampleVn:"Hàng hóa đang được vận chuyển.",memoryTip:"Hai chữ đều gợi chuyển động."},
  {word:"海关",pinyin:"hǎiguān",meaning:"hải quan",topic:"Logistics và vận chuyển",breakdown:[{char:"海",meaning:"biển"},{char:"关",meaning:"cửa ải"}],context:"Cơ quan kiểm soát hàng qua biên giới.",exampleCn:"货物在海关。",examplePy:"Huòwù zài hǎiguān.",exampleVn:"Hàng hóa đang ở hải quan.",memoryTip:"关 là cửa kiểm soát."},
  {word:"报关",pinyin:"bàoguān",meaning:"khai báo hải quan",topic:"Logistics và vận chuyển",breakdown:[{char:"报",meaning:"báo/khai"},{char:"关",meaning:"hải quan/cửa ải"}],context:"Khai thông tin hàng hóa với hải quan.",exampleCn:"我们需要报关。",examplePy:"Wǒmen xūyào bàoguān.",exampleVn:"Chúng tôi cần khai báo hải quan.",memoryTip:"报关 = báo với cửa hải quan."},
  {word:"港口",pinyin:"gǎngkǒu",meaning:"cảng",topic:"Logistics và vận chuyển",breakdown:[{char:"港",meaning:"cảng biển"},{char:"口",meaning:"cửa"}],context:"Nơi tàu ra vào và hàng hóa bốc dỡ.",exampleCn:"货物到了港口。",examplePy:"Huòwù dào le gǎngkǒu.",exampleVn:"Hàng hóa đã đến cảng.",memoryTip:"口 là cửa, 港口 là cửa ra biển."},
  {word:"货物",pinyin:"huòwù",meaning:"hàng hóa",topic:"Logistics và vận chuyển",breakdown:[{char:"货",meaning:"hàng"},{char:"物",meaning:"vật"}],context:"Từ chung chỉ hàng trong vận chuyển/thương mại.",exampleCn:"这些货物很重。",examplePy:"Zhèxiē huòwù hěn zhòng.",exampleVn:"Những hàng hóa này rất nặng.",memoryTip:"货 + 物 = vật/hàng để giao dịch."},
  {word:"价格",pinyin:"jiàgé",meaning:"giá cả",topic:"Đàm phán giá cả",breakdown:[{char:"价",meaning:"giá trị"},{char:"格",meaning:"mức/chuẩn"}],context:"Dùng khi hỏi hoặc bàn giá.",exampleCn:"这个价格可以吗？",examplePy:"Zhège jiàgé kěyǐ ma?",exampleVn:"Mức giá này được không?",memoryTip:"价格 là con số của giá trị."},
  {word:"合同",pinyin:"hétong",meaning:"hợp đồng",topic:"Đàm phán giá cả",breakdown:[{char:"合",meaning:"hợp lại"},{char:"同",meaning:"cùng"}],context:"Văn bản thỏa thuận giữa hai bên.",exampleCn:"我们签合同。",examplePy:"Wǒmen qiān hétong.",exampleVn:"Chúng tôi ký hợp đồng.",memoryTip:"Hai bên hợp lại cùng đồng ý."},
  {word:"付款",pinyin:"fùkuǎn",meaning:"thanh toán",topic:"Đàm phán giá cả",breakdown:[{char:"付",meaning:"trả"},{char:"款",meaning:"khoản tiền"}],context:"Dùng trong mua bán và hợp đồng.",exampleCn:"什么时候付款？",examplePy:"Shénme shíhou fùkuǎn?",exampleVn:"Khi nào thanh toán?",memoryTip:"付 là trả, 款 là tiền."},
  {word:"水果",pinyin:"shuǐguǒ",meaning:"trái cây",topic:"Nông sản và xuất khẩu",breakdown:[{char:"水",meaning:"nước"},{char:"果",meaning:"quả"}],context:"Mặt hàng xuất khẩu phổ biến.",exampleCn:"越南水果很好吃。",examplePy:"Yuènán shuǐguǒ hěn hǎochī.",exampleVn:"Trái cây Việt Nam rất ngon.",memoryTip:"Quả mọng nước → 水果."},
  {word:"榴莲",pinyin:"liúlián",meaning:"sầu riêng",topic:"Nông sản và xuất khẩu",breakdown:[{char:"榴",meaning:"lựu/sầu riêng trong từ ghép"},{char:"莲",meaning:"sen"}],context:"Nông sản nhiệt đới xuất khẩu.",exampleCn:"榴莲可以出口到中国。",examplePy:"Liúlián kěyǐ chūkǒu dào Zhōngguó.",exampleVn:"Sầu riêng có thể xuất khẩu sang Trung Quốc.",memoryTip:"Học theo cụm 榴莲, đừng tách nghĩa từng chữ quá cứng."},
  {word:"检疫",pinyin:"jiǎnyì",meaning:"kiểm dịch",topic:"Nông sản và xuất khẩu",breakdown:[{char:"检",meaning:"kiểm tra"},{char:"疫",meaning:"dịch bệnh"}],context:"Quan trọng với nông sản qua biên giới.",exampleCn:"水果需要检疫。",examplePy:"Shuǐguǒ xūyào jiǎnyì.",exampleVn:"Trái cây cần kiểm dịch.",memoryTip:"检 là kiểm tra, 疫 là dịch."},
  {word:"标准",pinyin:"biāozhǔn",meaning:"tiêu chuẩn",topic:"Nông sản và xuất khẩu",breakdown:[{char:"标",meaning:"mốc/nhãn"},{char:"准",meaning:"chuẩn"}],context:"Yêu cầu chất lượng khi xuất khẩu.",exampleCn:"产品要符合标准。",examplePy:"Chǎnpǐn yào fúhé biāozhǔn.",exampleVn:"Sản phẩm cần phù hợp tiêu chuẩn.",memoryTip:"标准 là cái mốc để đo đúng/sai."},
  {word:"关税",pinyin:"guānshuì",meaning:"thuế quan",topic:"Hiệp định và thương mại quốc tế",breakdown:[{char:"关",meaning:"cửa ải"},{char:"税",meaning:"thuế"}],context:"Thuế đánh vào hàng qua biên giới.",exampleCn:"关税会影响价格。",examplePy:"Guānshuì huì yǐngxiǎng jiàgé.",exampleVn:"Thuế quan sẽ ảnh hưởng đến giá cả.",memoryTip:"Thuế ở cửa khẩu = 关税."},
  {word:"供应链",pinyin:"gōngyìngliàn",meaning:"chuỗi cung ứng",topic:"Hiệp định và thương mại quốc tế",breakdown:[{char:"供应",meaning:"cung ứng"},{char:"链",meaning:"chuỗi"}],context:"Dòng liên kết từ sản xuất đến khách hàng.",exampleCn:"供应链很长。",examplePy:"Gōngyìngliàn hěn cháng.",exampleVn:"Chuỗi cung ứng rất dài.",memoryTip:"链 là mắt xích nối thành chuỗi."}
];

const HANZI_INSIGHTS = {
  "安":{radicals:[{radical:"宀",name:"bộ Miên",meaning:"mái nhà"},{radical:"女",name:"bộ Nữ",meaning:"người phụ nữ"}],structure:"trên-dưới",story:"Người phụ nữ ở dưới mái nhà thì bình an.",memoryTip:"Mái nhà + người phụ nữ = bình an.",commonWords:["安全","安静","平安"]},
  "好":{radicals:[{radical:"女",name:"bộ Nữ",meaning:"người phụ nữ"},{radical:"子",name:"bộ Tử",meaning:"đứa trẻ"}],structure:"trái-phải",story:"Người mẹ và đứa trẻ ở cạnh nhau là điều tốt đẹp.",memoryTip:"Nữ + tử = tốt đẹp.",commonWords:["你好","很好","好吃"]},
  "休":{radicals:[{radical:"亻",name:"bộ Nhân đứng",meaning:"người"},{radical:"木",name:"bộ Mộc",meaning:"cây"}],structure:"trái-phải",story:"Người dựa vào cây để nghỉ ngơi.",memoryTip:"Người + cây = nghỉ.",commonWords:["休息","休假"]},
  "你":{radicals:[{radical:"亻",name:"bộ Nhân đứng",meaning:"người"},{radical:"尔",name:"thành phần âm",meaning:"gợi âm nǐ"}],structure:"trái-phải",story:"Một người đứng trước mặt ta: bạn.",memoryTip:"亻 nhắc đây là đại từ chỉ người.",commonWords:["你好","你们"]},
  "我":{radicals:[{radical:"戈",name:"bộ Qua",meaning:"vũ khí/cái tôi tự bảo vệ"}],structure:"đơn thể",story:"Chữ 我 cổ gợi một người cầm công cụ để biểu thị bản thân.",memoryTip:"Tôi là người tự nhận mình.",commonWords:["我们","我的"]},
  "人":{radicals:[{radical:"人",name:"bộ Nhân",meaning:"người"}],structure:"đơn thể",story:"Hai nét như dáng người đang bước.",memoryTip:"Một người đứng bằng hai chân.",commonWords:["人口","中国人"]},
  "大":{radicals:[{radical:"大",name:"bộ Đại",meaning:"to, lớn"}],structure:"đơn thể",story:"Người dang rộng tay chân để biểu thị lớn.",memoryTip:"Người dang tay = to.",commonWords:["大学","大家"]},
  "小":{radicals:[{radical:"小",name:"bộ Tiểu",meaning:"nhỏ"}],structure:"đối xứng",story:"Một nét giữa và hai chấm nhỏ hai bên.",memoryTip:"Chữ nhỏ phải giữ trọng tâm giữa.",commonWords:["小姐","小学"]},
  "口":{radicals:[{radical:"口",name:"bộ Khẩu",meaning:"miệng/cửa"}],structure:"bao quanh",story:"Hình cái miệng mở ra.",memoryTip:"口 nói, ăn, hỏi hoặc cửa khẩu.",commonWords:["出口","人口"]},
  "日":{radicals:[{radical:"日",name:"bộ Nhật",meaning:"mặt trời/ngày"}],structure:"bao quanh",story:"Mặt trời được viết thành ô vuông có nét giữa.",memoryTip:"日 gợi ánh sáng và thời gian.",commonWords:["今天","日子"]},
  "月":{radicals:[{radical:"月",name:"bộ Nguyệt",meaning:"trăng/tháng/cơ thể"}],structure:"đơn thể",story:"Trăng khuyết được vuông hóa.",memoryTip:"月 vừa là tháng, vừa hay xuất hiện trong chữ về cơ thể.",commonWords:["月亮","明月"]},
  "木":{radicals:[{radical:"木",name:"bộ Mộc",meaning:"cây"}],structure:"đơn thể",story:"Ngang là cành, sổ là thân, phẩy/mác là rễ.",memoryTip:"Nhìn như một cái cây.",commonWords:["木头","树木"]},
  "水":{radicals:[{radical:"水",name:"bộ Thủy",meaning:"nước"}],structure:"đơn thể",story:"Dòng nước chảy tách thành các nhánh.",memoryTip:"Nước đứng một mình là 水.",commonWords:["水果","喝水"]},
  "女":{radicals:[{radical:"女",name:"bộ Nữ",meaning:"phụ nữ/con gái"}],structure:"đơn thể",story:"Dáng người phụ nữ trong chữ cổ.",memoryTip:"女 là chìa khóa của 好, 妈, 妹.",commonWords:["女儿","女人"]},
  "子":{radicals:[{radical:"子",name:"bộ Tử",meaning:"đứa trẻ/con"}],structure:"đơn thể",story:"Đứa trẻ dang tay.",memoryTip:"子 kết hợp với 女 thành 好.",commonWords:["孩子","儿子"]},
  "妈":{radicals:[{radical:"女",name:"bộ Nữ",meaning:"phụ nữ/mẹ"},{radical:"马",name:"thành phần âm",meaning:"gợi âm ma"}],structure:"trái-phải",story:"Bên trái là nữ, bên phải gợi âm ma: mẹ.",memoryTip:"女 cho nghĩa, 马 gợi âm.",commonWords:["妈妈"]},
  "吗":{radicals:[{radical:"口",name:"bộ Khẩu",meaning:"miệng/hỏi"},{radical:"马",name:"thành phần âm",meaning:"gợi âm ma"}],structure:"trái-phải",story:"Có miệng bên trái vì dùng để hỏi.",memoryTip:"口 + ma = trợ từ hỏi 吗.",commonWords:["好吗","是吗"]},
  "叫":{radicals:[{radical:"口",name:"bộ Khẩu",meaning:"miệng"},{radical:"丩",name:"thành phần phụ",meaning:"gợi âm/dáng gọi"}],structure:"trái-phải",story:"Gọi tên là hành động bằng miệng.",memoryTip:"口 nhắc: phải mở miệng để gọi.",commonWords:["叫做","叫名字"]},
  "吃":{radicals:[{radical:"口",name:"bộ Khẩu",meaning:"miệng"},{radical:"乞",name:"thành phần âm",meaning:"gợi âm chī"}],structure:"trái-phải",story:"Ăn cần cái miệng.",memoryTip:"口 + âm chī = ăn.",commonWords:["吃饭","好吃"]},
  "喝":{radicals:[{radical:"口",name:"bộ Khẩu",meaning:"miệng"},{radical:"曷",name:"thành phần âm",meaning:"gợi âm hē"}],structure:"trái-phải",story:"Uống cũng là hành động bằng miệng.",memoryTip:"Thấy 口 trong 喝: đưa nước vào miệng.",commonWords:["喝水","喝茶"]},
  "学":{radicals:[{radical:"子",name:"bộ Tử",meaning:"đứa trẻ"},{radical:"冖",name:"mái/che",meaning:"môi trường học"}],structure:"trên-dưới",story:"Đứa trẻ ở dưới mái học tập.",memoryTip:"Trẻ con đi học dưới mái trường.",commonWords:["学习","学校"]},
  "校":{radicals:[{radical:"木",name:"bộ Mộc",meaning:"cây/gỗ"},{radical:"交",name:"thành phần âm",meaning:"gợi âm jiào/xiào"}],structure:"trái-phải",story:"Trường học xưa có kiến trúc gỗ, 木 gợi vật liệu.",memoryTip:"木 bên trái, âm ở bên phải.",commonWords:["学校"]},
  "家":{radicals:[{radical:"宀",name:"bộ Miên",meaning:"mái nhà"},{radical:"豕",name:"heo",meaning:"tài sản trong nhà xưa"}],structure:"trên-dưới",story:"Dưới mái nhà có vật nuôi/tài sản: đó là nhà.",memoryTip:"宀 là mái, bên dưới là thứ sống trong nhà.",commonWords:["家人","国家"]},
  "字":{radicals:[{radical:"宀",name:"bộ Miên",meaning:"mái nhà"},{radical:"子",name:"bộ Tử",meaning:"đứa trẻ"}],structure:"trên-dưới",story:"Đứa trẻ dưới mái nhà học chữ.",memoryTip:"宀 + 子 = 字.",commonWords:["汉字","名字"]},
  "明":{radicals:[{radical:"日",name:"bộ Nhật",meaning:"mặt trời"},{radical:"月",name:"bộ Nguyệt",meaning:"mặt trăng"}],structure:"trái-phải",story:"Mặt trời và mặt trăng cùng chiếu thì sáng.",memoryTip:"日 + 月 = 明.",commonWords:["明天","明白"]},
  "语":{radicals:[{radical:"讠",name:"bộ Ngôn",meaning:"lời nói"},{radical:"吾",name:"thành phần âm",meaning:"gợi âm yǔ"}],structure:"trái-phải",story:"Ngôn ngữ là lời nói có hệ thống.",memoryTip:"讠 nhắc đây là chữ liên quan đến nói.",commonWords:["汉语","语言"]},
  "谢":{radicals:[{radical:"讠",name:"bộ Ngôn",meaning:"lời nói"},{radical:"射",name:"thành phần âm",meaning:"gợi âm xiè"}],structure:"trái-phải",story:"Cảm ơn là lời nói được gửi ra.",memoryTip:"讠 + lời cảm tạ = 谢.",commonWords:["谢谢","感谢"]},
  "买":{radicals:[{radical:"乛/头",name:"thành phần giản hóa",meaning:"hành động mua"}],structure:"trên-dưới",story:"Chữ giản thể của mua, học theo hình khối trước.",memoryTip:"买 đối lập với 卖: mua vào, bán ra.",commonWords:["买东西","买票"]},
  "贵":{radicals:[{radical:"贝",name:"bộ Bối",meaning:"tiền/của"},{radical:"中",name:"thành phần trên",meaning:"phần cấu tạo"}],structure:"trên-dưới",story:"Có 贝 ở dưới nên liên quan đến giá trị/tiền.",memoryTip:"Đắt thì dính đến tiền 贝.",commonWords:["贵不贵","很贵"]},
  "货":{radicals:[{radical:"贝",name:"bộ Bối",meaning:"tiền/hàng hóa"},{radical:"化",name:"thành phần âm",meaning:"gợi âm huò"}],structure:"trên-dưới",story:"Hàng hóa là thứ có giá trị giao dịch.",memoryTip:"贝 nhắc hàng có giá trị.",commonWords:["货物","发货"]},
  "车":{radicals:[{radical:"车",name:"bộ Xa",meaning:"xe"}],structure:"đơn thể",story:"Hình chiếc xe được giản hóa.",memoryTip:"车 là chìa khóa của vận chuyển.",commonWords:["汽车","火车"]},
  "问":{radicals:[{radical:"门",name:"bộ Môn",meaning:"cửa"},{radical:"口",name:"bộ Khẩu",meaning:"miệng"}],structure:"bao quanh",story:"Đứng trước cửa mở miệng hỏi.",memoryTip:"门 + 口 = hỏi.",commonWords:["请问","问题"]}
};

const GENERIC_INSIGHT = char => ({
  radicals:[{radical:char,name:"chữ đang học",meaning:"quan sát hình dáng và vị trí nét"}],
  structure:"quan sát tổng thể",
  story:"Chữ này chưa có phân tích sâu trong thư viện. Hãy nghe âm, nhìn khối chữ và luyện đặt đúng vị trí trong ô.",
  memoryTip:"Nhớ theo 3 bước: âm → nghĩa → hình dáng.",
  commonWords:[]
});

function insightForChar(char){return HANZI_INSIGHTS[char] || GENERIC_INSIGHT(char)}
function insightForWord(word){
  const chars=[...word.char];
  return {
    ...insightForChar(chars[0]),
    perChar: chars.map(char => ({char, ...insightForChar(char)}))
  };
}

function attachLearningMethodData(){
  Object.values(CORE_LESSONS).forEach((lesson, index) => {
    lesson.learningPrinciple = {
      scaffold: "Học ít nhưng chắc: nghe âm, hiểu chữ, dùng trong một câu thật.",
      activeRecall: "Sau mỗi phần, hãy tự trả lời câu hỏi nhỏ trước khi xem lại đáp án.",
      cognitiveLoad: "Mỗi card chỉ giữ một ý chính để tránh quá tải."
    };
    lesson.hanziFocus = lesson.hanziFocus || {
      title: "Bẻ khóa chữ Hán - Học hiểu, không học vẹt",
      chars: [...new Set(lesson.vocab.flatMap(word => [...word.char]))].slice(0, 6)
    };
    lesson.vocab.forEach(word => { word.hanziInsight ??= insightForWord(word); });
    lesson.activeRecall = {
      pronunciation: { question: "Điểm phát âm quan trọng nhất hôm nay là gì?", answer: lesson.ruleOfDay?.rule || lesson.pronunciation.topic },
      vocab: { question: `Hãy che nghĩa và tự nhớ lại 2 từ trong bài "${lesson.title}".`, answer: lesson.vocab.slice(0, 2).map(w => `${w.char} = ${w.meaning}`).join("; ") },
      hanzi: { question: "Khi nhìn một chữ mới, bạn cần hỏi 3 điều gì?", answer: "Âm đọc là gì? Nghĩa là gì? Chữ gồm bộ phận nào/câu chuyện nào?" },
      writing: { question: "Nguyên tắc bút thuận đầu tiên cần nhớ là gì?", answer: "Thường viết từ trên xuống dưới, từ trái sang phải; đặt chữ đúng trong ô." },
      grammar: { question: "Hãy tự đặt một câu theo mẫu ngữ pháp vừa học.", answer: lesson.grammar?.[0]?.pattern || "Dùng mẫu câu chính của bài." },
      listening: { question: "Trước khi nhìn đáp án, bạn nghe được từ khóa nào?", answer: lesson.listening?.[0]?.audioText || "Nghe lại và bắt từ khóa." },
      speaking: { question: "Bạn có thể nói câu này mà không nhìn chữ không?", answer: lesson.speaking?.[0]?.expected || "Nhại lại chậm rồi tăng tốc." },
      quiz: { question: "Câu nào khiến bạn do dự nhất?", answer: "Đánh dấu từ/cấu trúc đó để ôn lại trong flashcard." }
    };
    const business = businessChineseData[index % businessChineseData.length];
    lesson.businessApplication ??= {
      title: "Ứng dụng thương mại hôm nay",
      coreWord: business.word,
      pinyin: business.pinyin,
      meaning: business.meaning,
      breakdown: business.breakdown,
      context: business.context,
      exampleCn: business.exampleCn,
      examplePy: business.examplePy,
      exampleVn: business.exampleVn,
      memoryTip: business.memoryTip,
      topic: business.topic
    };
  });

  const hanziRoute = {
    8: ["Bẻ khóa chữ Hán: 8 nét cơ bản", "Nhận diện 8 nét nền tảng, ô điền và cách đặt chữ trong ô."],
    9: ["Bộ thủ thường gặp: 人, 口, 日, 月", "Hiểu bộ thủ như manh mối nghĩa, không học vẹt hình chữ."],
    10: ["Quy tắc bút thuận và chữ khung bao", "Nắm quy tắc vào nhà trước, đóng cửa sau qua 国, 回, 口."],
    11: ["Bộ thủ trong đời sống: 女, 子, 宀, 木", "Phân tích 好, 安, 家, 休 bằng câu chuyện ghi nhớ."],
    12: ["Chữ trái-phải và trên-dưới", "Biết canh trái hẹp phải rộng, trên gọn dưới đỡ."],
    13: ["Luyện viết khoa học với ô mễ", "Đặt trọng tâm chữ đúng ô, không chỉ viết đúng nét."],
    14: ["Ôn bẻ khóa chữ Hán nhập môn", "Tự phân tích chữ mới bằng bộ thủ, cấu trúc và câu chuyện."]
  };
  Object.entries(hanziRoute).forEach(([day, [title, focus]]) => {
    if (!dailyData[day]) return;
    dailyData[day].phase = "Bẻ khóa chữ Hán";
    dailyData[day].title = title;
    dailyData[day].focus = focus;
    dailyData[day].goals = ["Nhận diện bộ phận chính của chữ", "Viết đúng bút thuận và đúng vị trí trong ô", "Tự kể một câu chuyện ghi nhớ cho chữ mới"];
  });
}

attachLearningMethodData();
