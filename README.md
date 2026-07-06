# HSK 1–2 Mastery Hub

Single-page web app học tiếng Trung cho người Việt mới bắt đầu.

## Chạy ứng dụng

Ứng dụng không cần build. Mở `index.html` trực tiếp, hoặc chạy local server:

```bash
python3 -m http.server 4173
```

Sau đó truy cập `http://localhost:4173`.

## Cấu trúc

- `index.html`: layout và thư viện CDN.
- `styles.css`: hệ thống giao diện responsive đỏ–trắng.
- `data.js`: dữ liệu nền, 10 bài nhập môn và bảng phát âm.
- `hsk-vocabulary-2026.js`: ngân hàng 500 từ tích lũy HSK 1–2 theo đề cương áp dụng từ tháng 7/2026.
- `future-lessons.js`: nội dung chi tiết ngày 11–60, gồm mục tiêu, phát âm, từ vựng, ngữ pháp, nghe, nói và quiz.
- `app.js`: render SPA, phát âm, luyện viết, quiz, flashcard và lưu tiến độ.

Sau 60 ngày, lộ trình đã giới thiệu đủ 500/500 mục từ bắt buộc của HSK 2 theo chuẩn 2026. Các ngày 51–60 ôn lại có chủ đích để củng cố nghe, đọc, chính tả, hội thoại và thi thử; “đủ độ phủ” không đồng nghĩa tự động đạt kỳ thi nếu chưa luyện phản xạ thường xuyên.

Nguồn đối chiếu từ vựng: 《新版HSK考试大纲》 (CLEC, 2025), mục HSK 1–2. File ngân hàng được tạo bằng `node scripts/build-future-lessons.mjs`; ví dụ và bản tổng hợp nguồn từ Mandarin Zone (cho phép chia sẻ kèm ghi nguồn).

Tiến độ được lưu trong `localStorage` với key `hsk-mastery-progress-v1`.
