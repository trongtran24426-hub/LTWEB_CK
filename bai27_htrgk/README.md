# JavaLab — Bài tập 26 & 27

Website tĩnh gồm trò chơi phản xạ BT26 và trang học/thực hành Java BT27. BT26 có thời lượng tùy chọn, ba cấp độ, đổi màu sân chơi và bảng thành tích Top 5 trên trình duyệt. BT27 có trang giới thiệu, bốn chương lý thuyết, bài tập có lời giải, khu vực giáo viên/sinh viên và trang hồ sơ.

## Chạy thử

Mở `index.html` trong trình duyệt, hoặc chạy máy chủ tĩnh tại thư mục dự án:

```powershell
python -m http.server 8000
```

Sau đó mở `http://localhost:8000`.

## Cá nhân hóa trang sinh viên

Mở `trangchu.html`, dùng biểu mẫu “Cập nhật thông tin sinh viên và liên kết bài tập” để nhập họ tên, mã số, đường dẫn ảnh và URL kết quả BT23, BT23a, BT23b hoặc BT26. Dữ liệu được lưu trong LocalStorage của trình duyệt hiện tại. Ảnh có thể là URL HTTPS hoặc tệp đặt trong thư mục website, ví dụ `avatar.jpg`.

LocalStorage không được chia sẻ với khách truy cập khác. Để thông tin hiện mặc định cho mọi người trên website đã deploy, sửa giá trị hồ sơ ban đầu trong HTML/JavaScript trước khi xuất bản; không yêu cầu khách truy cập tự nhập thông tin.

```html
<img class="profile-photo" src="anh-sinh-vien.jpg" alt="Ảnh sinh viên">
```

BT23/23a/23b yêu cầu nhập URL kết quả thật vì source/đường dẫn bài tập cũ chưa có trong thư mục dự án. Nếu URL chưa có, thẻ bài tập đưa bạn tới ô nhập URL thay vì mở một địa chỉ giả. BT25 mở ảnh kết quả đã lưu; BT26 có game tại `bai26.html` và hướng dẫn tại `bai26-huongdan.html`.

## Trò chơi BT26

- Chọn thời lượng 15, 30, 45 hoặc 60 giây; điểm được tính khi click mục tiêu.
- Đạt 3/3 điểm của một chặng để lên cấp; Level 3 tiếp tục các vòng thưởng.
- Khi hết giờ, thao tác chơi bị khóa và tổng điểm được lưu vào bảng Top 5 trong LocalStorage.
- Tên, MSSV và bảng điểm chỉ lưu trên trình duyệt/thiết bị hiện tại, không đồng bộ giữa người dùng.

## Sử dụng phòng thực hành

- Chuyển giữa vai trò **Sinh viên** và **Giáo viên** tại trang `practice.html`.
- Giáo viên tạo bài, thêm test theo định dạng `đầu vào => đầu ra mong đợi` (mỗi test một dòng), lưu đề kiểm tra/thi và xem kết quả nộp.
- Sinh viên nhập họ tên, mã số sinh viên, chọn một bài kiểm tra hoặc 2–3 bài thi, nộp mã Java cùng đầu ra cho từng test.
- Mỗi test đúng được 2 điểm. Bài tập, đề và kết quả được lưu trong LocalStorage của trình duyệt hiện tại.

**Giới hạn quan trọng:** Đây là website tĩnh không có máy chủ biên dịch Java. Hệ thống lưu mã sinh viên nộp và đối chiếu đầu ra họ nhập với đáp án; sinh viên cần tự chạy chương trình bằng JDK/IDE trước. Không xem đây là trình chấm mã Java tự động an toàn cho kỳ thi có giám sát.

## Xuất bản Netlify

1. Cá nhân hóa `trangchu.html` và kiểm tra website chạy được.
2. Nén các tệp website thành ZIP hoặc đăng nhập Netlify.
3. Với Netlify Drop, kéo thư mục chứa `index.html`, `practice.html`, `trangchu.html`, `styles.css`, `app.js` lên trang deploy để nhận URL public.
4. Đính kèm URL deploy và tệp ZIP theo yêu cầu bài tập.

Website không gửi thông tin cá nhân hay dữ liệu bài làm lên máy chủ; LocalStorage thuộc trình duyệt và thiết bị đang sử dụng.
