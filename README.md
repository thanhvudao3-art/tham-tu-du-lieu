# Thám tử dữ liệu – Hướng dẫn cho giáo viên

Trò chơi luyện tập Bài 19 *Biểu đồ đoạn thẳng* (Toán 7, Kết nối tri thức), theo kiểu ứng dụng học có chặng đường, rương thưởng, tim, XP và thăng hạng.

## Bước 1. Tạo nơi nhận kết quả (khoảng 5 phút)

1. Mở **script.google.com** (nên dùng cửa sổ ẩn danh, chỉ đăng nhập một tài khoản Google), bấm **Dự án mới**.
2. Xoá hết nội dung có sẵn, dán toàn bộ file `Code.gs`, bấm **Lưu**.
3. Ở ô chọn hàm (cạnh nút *Gỡ lỗi*), chọn **caiDat**, bấm **Chạy**. Google hỏi quyền: **Xem xét quyền › chọn tài khoản › Nâng cao › Đi tới … (không an toàn) › Cho phép**.
4. Khi chạy xong, phần **Nhật ký thực thi** hiện dòng *ĐÃ CÀI ĐẶT XONG* kèm đường link. Mở link: đó là Google Sheet **Kết quả Thám tử dữ liệu** (đã có một dòng thử) trong Drive của thầy cô.
5. Bấm **Triển khai › Tùy chọn triển khai mới**, bấm bánh răng, chọn **Ứng dụng web**:
   - *Thực thi dưới dạng*: **Tôi**
   - *Ai có quyền truy cập*: **Bất kỳ ai**
6. Bấm **Triển khai** và **sao chép URL ứng dụng web** (kết thúc bằng `/exec`).
7. Kiểm tra: dán URL đó vào trình duyệt, thêm `?action=board` ở cuối, nhấn Enter. Thấy `[]` là máy chủ đã chạy.

Mỗi lần sửa mã, phải **Triển khai › Quản lý triển khai › bút chì › Phiên bản mới › Triển khai** thì bản mới mới có hiệu lực.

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

---

# Toán 8 Phiêu lưu – Ôn tập cuối học kì I

Trò chơi ôn tập Toán 8 (Kết nối tri thức) theo ma trận cuối học kì I, mức Nhận biết và Thông hiểu, nằm trong thư mục `toan8-phieu-luu/`.

- Link cho học sinh: `https://thanhvudao3-art.github.io/tham-tu-du-lieu/toan8-phieu-luu/`
- Bảng tổng hợp cho giáo viên: thêm `#giao-vien` vào cuối link, dán các mã kết quả học sinh gửi qua Zalo rồi bấm **Tổng hợp**; bấm **Sao chép bảng** để dán vào Excel.
- Tiến độ của học sinh lưu trên trình duyệt của máy các em.
