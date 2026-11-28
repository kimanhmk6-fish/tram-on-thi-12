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
    subject: "📐 Toán Học – Hàm Số",
    badge: "#BDE0FE",
    text: "Cho hàm số y = x³ - 3x + 2. Đồ thị hàm số này có bao nhiêu điểm cực trị?",
    options: ["0 điểm", "1 điểm", "2 điểm", "3 điểm"],
    correct: 2,
    digit: "2",
    digitSlot: 0, // chữ số thứ 1 của mã khóa
    correctMsg: "✓ Chính xác! Kiến thức ứng dụng đạo hàm khảo sát hàm số của cậu vững ghê.",
    wrongHint: "Gợi ý của thầy: Đạo hàm y' = 3x² - 3 = 0 có 2 nghiệm phân biệt x = ±1. Thử lại nha!",
    secretNote: null
  },
  lit_01: {
    id: "lit_01",
    subject: "📖 Ngữ Văn – Đọc Hiểu",
    badge: "#FFC8DD",
    text: "Trong câu: 'Trái tim tớ là một hàm số liên tục, giới hạn luôn hướng về cậu', biện pháp tu từ chính được sử dụng là gì?",
    options: ["Hoán dụ", "So sánh", "Nói giảm nói tránh", "Điệp ngữ"],
    correct: 1,
    digit: null, // câu Văn không góp chữ số vào mã khóa
    digitSlot: null,
    correctMsg: "✓ Đúng rồi! Cậu tinh ý ghê, nhận ra phép so sánh qua từ 'là'.",
    wrongHint: "Gợi ý: Để ý từ 'là' nối hai vế hình ảnh với nhau. Thử lại nhé!",
    secretNote: "📜 Mảnh giấy lạ: 'Nếu cậu đang đọc dòng này... thì cậu đang đi đúng hướng rồi đấy. — Một người bạn cùng lớp'"
  },
  phy_01: {
    id: "phy_01",
    subject: "⚛️ Vật Lý – Khí Lý Tưởng",
    badge: "#FDE4CF",
    text: "Nén đẳng nhiệt một khối khí lý tưởng để thể tích giảm đi một nửa thì áp suất khí sẽ tăng lên mấy lần?",
    options: ["2 lần", "3 lần", "4 lần", "Không đổi"],
    correct: 0,
    digit: "2",
    digitSlot: 1, // chữ số thứ 2 của mã khóa
    correctMsg: "✓ Chuẩn! Định luật Boyle áp dụng đúng rồi.",
    wrongHint: "Gợi ý: p₁V₁ = p₂V₂. V giảm 2 lần thì p tăng 2 lần nhé!",
    secretNote: null
  },
  chem_01: {
    id: "chem_01",
    subject: "🧪 Hóa Học – Carbohydrate",
    badge: "#D8F3DC",
    text: "Phân tử Glucose (C₆H₁₂O₆) ở dạng mạch hở có bao nhiêu nhóm chức hydroxyl (-OH)?",
    options: ["3 nhóm", "4 nhóm", "5 nhóm", "6 nhóm"],
    correct: 2,
    digit: "5",
    digitSlot: 2, // chữ số thứ 3 của mã khóa
    correctMsg: "✓ Đúng rồi! Cấu trúc Glucose nắm chắc ghê.",
    wrongHint: "Gợi ý: Glucose gồm 1 nhóm -CHO và 5 nhóm -OH gắn trên 5 C còn lại.",
    secretNote: "📜 Mảnh giấy lạ (2): 'Cậu có để ý... web này không có quảng cáo không? Vì nó không phải web ôn thi bình thường. — Vẫn là người bạn đó'"
  },
  eng_01: {
    id: "eng_01",
    subject: "🌍 Tiếng Anh – Unit 1: Life Stories",
    badge: "#E2ECE9",
    text: "Chọn đáp án đúng: While I _______ for the exam, my crush suddenly sent me a cute message.",
    options: ["studied", "was studying", "have studied", "am studying"],
    correct: 1,
    digit: "0",
    digitSlot: 3, // chữ số cuối của mã khóa
    correctMsg: "✓ Perfect! Quá khứ tiếp diễn dùng đúng chỗ rồi.",
    wrongHint: "Gợi ý: Hành động đang diễn ra trong quá khứ (sau While) → quá khứ tiếp diễn.",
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
    "Chỉ có 1 người làm nó. Và người đó... đã lén đặt tên cậu vào ô 'người chơi'.",
    "Không có gì to tát đâu. Chỉ là...",
    "người đó muốn tặng cậu một món quà nhỏ,",
    "và muốn cậu tự chọn — vì người đó không dám gặp trực tiếp. 🥺",
    "— Người tạo web (cậu đoán ra rồi đấy)"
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
    desc: "Lên sóng Liên Quân / Valorant / Roblox cùng nhau 1 tối cuối tuần. Voice chat, cười xỉu.",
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
