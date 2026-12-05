# Thám tử dữ liệu – Hướng dẫn cho giáo viên

Trò chơi luyện tập Bài 19 *Biểu đồ đoạn thẳng* (Toán 7, Kết nối tri thức), theo kiểu ứng dụng học có chặng đường, rương thưởng, tim, XP và thăng hạng.

## Bước 1. Tạo bảng tính nhận kết quả (khoảng 5 phút)

1. Vào Google Drive, tạo một **Google Sheet** mới, đặt tên ví dụ *Kết quả Thám tử dữ liệu 7A1*.
2. Trong Sheet, chọn **Tiện ích mở rộng › Apps Script**.
3. Xoá hết nội dung có sẵn, dán toàn bộ file `Code.gs`, bấm **Lưu**.
4. Bấm **Triển khai › Tùy chọn triển khai mới**, chọn loại **Ứng dụng web**:
   - *Thực thi dưới dạng*: **Tôi** (tài khoản của thầy cô)
   - *Ai có quyền truy cập*: **Bất kỳ ai**
5. Bấm **Triển khai**, cấp quyền khi Google hỏi, rồi **sao chép địa chỉ Ứng dụng web** (dạng `https://script.google.com/macros/s/…/exec`).

Kết quả học sinh sẽ ghi vào trang tính tên **KetQua**: thời gian, họ tên, lớp, vòng chơi, cấp, độ chính xác, XP, hạng, số phút và các kĩ năng còn sai.

## Bước 2. Đưa trò chơi lên web

Chọn **một** trong hai cách.

### Cách A – GitHub Pages (đường link gọn, tải nhanh)

1. Mở file `index.html`, tìm dòng `const API_URL='';` và dán địa chỉ ở Bước 1 vào giữa hai dấu nháy:
   `const API_URL='https://script.google.com/macros/s/…/exec';`
2. Đưa file lên kho GitHub, bật **Settings › Pages › Deploy from a branch › main / (root)**.
3. Sau 1–2 phút, link trò chơi có dạng `https://<tên-tài-khoản>.github.io/<tên-kho>/`.

### Cách B – Chạy ngay trong Google (không cần GitHub)

1. Trong dự án Apps Script ở Bước 1, bấm **+ › HTML**, đặt tên đúng là `index`.
2. Dán toàn bộ nội dung `index.html` vào, **Lưu**.
3. **Triển khai › Quản lý triển khai › Chỉnh sửa › Phiên bản mới › Triển khai.**
4. Gửi cho học sinh chính địa chỉ Ứng dụng web. Cách này không cần điền `API_URL`.

## Bước 3. Giao cho học sinh

- Gửi link qua Zalo lớp hoặc Google Classroom. Lần đầu mở, học sinh nhập **họ tên và lớp** (ghi đúng như thầy cô quy định, ví dụ `7A1`).
- Mỗi lần học sinh hoàn thành hoặc bỏ dở một vòng, một dòng mới được ghi vào Sheet.
- Bảng xếp hạng trong trò chơi lấy XP cao nhất của từng em trong cùng lớp.

## Đọc dữ liệu trong Google Sheet

- **Ai đã làm, làm đến đâu:** lọc cột *Họ tên* và *Vòng chơi*.
- **Em nào cần hỗ trợ:** lọc *Chính xác (%)* dưới 70, xem cột *Kĩ năng còn sai*.
- **Kĩ năng cả lớp hay sai:** chọn cột *Kĩ năng còn sai* › Dữ liệu › Tạo bảng tổng hợp (pivot).

## Dự phòng: nộp bằng mã kết quả

Nếu không dùng Google Sheet, học sinh vào tab **Hồ sơ › Sao chép mã kết quả** và gửi mã cho thầy cô. Thầy cô mở tab Hồ sơ, mục **Dành cho giáo viên**, dán các mã (mỗi mã một dòng) để có bảng tổng hợp và bấm sao chép để dán vào Excel.

## Lưu ý

- Tiến độ, XP và rương lưu trên trình duyệt của máy học sinh. Đổi máy hoặc xoá dữ liệu trình duyệt thì bắt đầu lại; các dòng đã gửi về Sheet vẫn còn.
- Phần nghe phát âm dùng giọng đọc có sẵn của điện thoại hoặc máy tính; máy không có giọng tiếng Anh thì nút loa không phát.
- Các bảng số liệu "số sách lớp 7A" là số liệu giả định; các biểu đồ còn lại lấy từ SGK.
