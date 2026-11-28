// ==========================================================
// DỮ LIỆU CÂU HỎI - HK1 LỚP 12 (2026-2027)
// Nhóm biên soạn: "12A1 Study Group" (ngụy trang)
// ==========================================================

const CONTACT_LINK = "https://www.messenger.com/t/100019310386735";
// Link nhắn tin của người tạo web (theo ID Facebook, vì tài khoản chưa đặt username
// nên m.me/<username> không dùng được; messenger.com/t/<id> mở đúng cuộc trò chuyện)

const QUESTIONS = {
  math_01: {
    id: "math_01",
    subject: "📐 Toán Học – Tiệm Cận",
    badge: "#BDE0FE",
    text: "Đồ thị hàm số y = (2x - 1) / (x² - 3x + 2) có bao nhiêu đường tiệm cận đứng?",
    options: ["0 đường", "1 đường", "2 đường", "3 đường"],
    correct: 2,
    digit: "2",
    digitSlot: 0, // chữ số thứ 1 của mã khóa
    correctMsg: "✓ Chính xác! Mẫu số có 2 nghiệm x = 1, x = 2 và tử số tại hai điểm đó đều khác 0, nên có 2 tiệm cận đứng.",
    wrongHint: "Gợi ý của thầy: Giải mẫu số x² - 3x + 2 = 0 được x = 1 và x = 2; kiểm tra tiếp tử số tại 2 điểm này có bằng 0 không. Thử lại nha!",
    secretNote: null
  },
  lit_01: {
    id: "lit_01",
    subject: "📖 Ngữ Văn – Thơ Hiện Đại",
    badge: "#FFC8DD",
    text: "Trong câu: 'Nơi có cậu, mùa hè cũng hóa dịu dàng; nơi có cậu, ngày mưa cũng thành thơ; nơi có cậu, một ngày bình thường cũng đủ để nhớ cả đời', biện pháp tu từ chính được sử dụng là gì?",
    options: ["Ẩn dụ", "Điệp ngữ", "Nhân hóa", "Nói quá"],
    correct: 1,
    digit: null, // câu Văn không góp chữ số vào mã khóa
    digitSlot: null,
    correctMsg: "✓ Đúng rồi! Cụm 'nơi có cậu' được lặp nguyên vẹn ở đầu cả 3 vế câu — đó là điệp ngữ (điệp cấu trúc), các hình ảnh ẩn dụ trong câu chỉ là yếu tố phụ.",
    wrongHint: "Gợi ý: Câu này có cả hình ảnh ẩn dụ, nhưng để ý cụm từ nào được lặp lại nguyên vẹn ở đầu mỗi vế — phép tu từ chủ đạo nằm ở chỗ đó. Thử lại nhé!",
    secretNote: "📜 Mảnh giấy lạ: 'Nếu cậu đang đọc dòng này... thì cậu đang đi đúng hướng rồi đấy. — Một người bạn'"
  },
  phy_01: {
    id: "phy_01",
    subject: "⚛️ Vật Lý – Khí Lý Tưởng",
    badge: "#FDE4CF",
    text: "Một khối khí lý tưởng được đun nóng đẳng áp từ 27°C lên 327°C. Thể tích của khối khí tăng lên bao nhiêu lần so với ban đầu?",
    options: ["2 lần", "11 lần", "12 lần", "1,5 lần"],
    correct: 0,
    digit: "2",
    digitSlot: 1, // chữ số thứ 2 của mã khóa
    correctMsg: "✓ Chuẩn! Đổi sang Kelvin: 300K → 600K, đẳng áp nên V tỉ lệ với T, thể tích tăng 2 lần.",
    wrongHint: "Gợi ý: Đẳng áp thì V₁/T₁ = V₂/T₂, nhưng T phải tính bằng Kelvin (K = °C + 273), đừng chia thẳng 327 cho 27 nhé!",
    secretNote: null
  },
  chem_01: {
    id: "chem_01",
    subject: "🧪 Hóa Học – Peptit",
    badge: "#D8F3DC",
    text: "Một hexapeptit mạch hở (tạo từ các α-amino axit) có bao nhiêu liên kết peptit trong phân tử?",
    options: ["3 liên kết", "4 liên kết", "5 liên kết", "6 liên kết"],
    correct: 2,
    digit: "5",
    digitSlot: 2, // chữ số thứ 3 của mã khóa
    correctMsg: "✓ Đúng rồi! 6 gốc amino axit nối nhau bằng 5 liên kết peptit (số liên kết = số gốc − 1).",
    wrongHint: "Gợi ý: Cứ 2 gốc amino axit kề nhau nối bằng 1 liên kết peptit. Hexapeptit có 6 gốc thì có bao nhiêu khoảng nối?",
    secretNote: "📜 Mảnh giấy lạ (2): 'Cậu có để ý... web này không có quảng cáo không? Vì nó không phải web ôn thi bình thường. — Vẫn là người bạn đó'"
  },
  eng_01: {
    id: "eng_01",
    subject: "🌍 Tiếng Anh – Past Perfect",
    badge: "#E2ECE9",
    text: "Choose the correct answer: Long before anyone noticed, he _______ that song in secret for weeks, saving it for one special person.",
    options: ["has been practising", "had been practising", "practises", "will practise"],
    correct: 1,
    digit: "0",
    digitSlot: 3, // chữ số cuối của mã khóa
    correctMsg: "✓ Perfect! Hành động luyện tập bắt đầu và kéo dài liên tục trước một thời điểm trong quá khứ → quá khứ hoàn thành tiếp diễn.",
    wrongHint: "Gợi ý: 'Long before...' + 'for weeks' cho thấy hành động kéo dài liên tục trước một mốc quá khứ → cần thì quá khứ hoàn thành tiếp diễn (had been + V-ing).",
    secretNote: null
  }
};

// ==========================================================
// THƯ MẬT - Chỉ hiện ở màn kết thúc
// ==========================================================

const SECRET_LETTER = {
  title: "Thư gửi người đã giải xong mật mã",
  lines: [
    "Chào cậu,",
    "Nếu cậu đọc được dòng này, nghĩa là cậu đã giải xong cả 3 chặng.",
    "Thật ra... web này không phải của nhóm 12A1 nào cả.",
    "Có một người... đã lén đặt tên cậu vào ô 'người chơi'.",
    "Không có gì to tát đâu. Chỉ là...",
    "người đó muốn tặng cậu một món quà nhỏ, khiến cho ngày nhàm chán hôm nay trở nên vui hơn",
    "và muốn cậu tự chọn. 🥺",
    "— Meo meo"
  ]
};

// ==========================================================
// DANH SÁCH PHẦN THƯỞNG (chọn 1)
// ==========================================================

const REWARDS = [
  {
    id: "sing",
    icon: "🎤",
    title: "Hát tặng 1 bài",
    desc: "Người tạo web sẽ thu âm 1 bài hát cậu chọn và gửi qua chat. (Không hay lắm đâu, nhưng có tâm 🥲)",
    action: "Nhắn tin chọn bài hát 💬"
  },
  {
    id: "game",
    icon: "🎮",
    title: "Chơi game chung 1 tối",
    desc: "Chơi game online chung với nhau 1 tối cuối tuần. Voice chat, cười xỉu.",
    action: "Nhắn tin hẹn giờ chơi 🎮"
  },
  {
    id: "milktea",
    icon: "🧋",
    title: "1 cốc trà sữa",
    desc: "Người tạo web bao 1 cốc trà sữa 30% đường — ship tận nơi hoặc để shipper gửi kèm lời nhắn.",
    action: "Nhắn tin đặt trà sữa 🧋"
  },
  {
    id: "wish",
    icon: "⭐",
    title: "Điều ước của cậu",
    desc: "Cậu được yêu cầu 1 điều (trong khả năng của người tạo web). Không gặp mặt trực tiếp, không gì quá đáng nha 😌",
    action: "Nhắn tin điều ước ⭐"
  }
];
