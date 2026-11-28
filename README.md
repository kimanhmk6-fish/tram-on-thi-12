# Trạm Ôn Thi HK1 – Nhóm 12A1

Web ôn thi "bí ẩn": ban đầu trông như web ôn thi HK1 lớp 12 nghiêm túc, giải xong 3 chặng mới lộ thư mật + chọn quà.

## Chạy local
Mở `index.html` bằng Live Server (VS Code) hoặc `npx serve .`

## Cấu trúc
```
index.html
css/style.css
js/questions.js       dữ liệu câu hỏi, thư mật, quà
js/GameState.js       trạng thái game
js/QuestionEngine.js  hiển thị & chấm câu hỏi
js/StageManager.js    3 chặng + mã khóa
js/RewardManager.js   màn kết & chọn quà
js/app.js             khởi tạo
```

## Trước khi gửi cho "người ấy"
`CONTACT_LINK` trong `js/questions.js` đã gắn link Messenger thật của
người tạo web (`messenger.com/t/<ID Facebook>` — tài khoản chưa đặt
username nên không dùng dạng `m.me/<username>`). Muốn đổi người nhận thì
thay ID trong link. Nếu để placeholder `your.username`, web sẽ copy sẵn
nội dung tin nhắn và báo người chơi tự gửi thay vì mở link hỏng.

## Mã khóa
2250 — góp bởi Toán (2), Lý (2), Hóa (5), Anh (0). Câu Văn không góp số,
chỉ thả mảnh giấy bí ẩn.

## Nhạc nền
File `audio/bgm.mp3` (bản mp3 chuyển từ file .weba gốc cho tương thích
iOS Safari), phát lặp ở âm lượng 35% sau khi bấm "Bắt đầu ôn tập";
nút 🔊 tắt/bật cả nhạc nền lẫn tiếng hiệu ứng.
Lưu ý: file mp3 là file nhị phân nên không đẩy được qua công cụ push
GitHub của Muse — bản chạy nhạc đầy đủ là bản Netlify
(tram-on-thi-hk1.netlify.app, deploy bằng zip). Bản GitHub Pages vẫn
chạy bình thường, chỉ thiếu nhạc nền.
