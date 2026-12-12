# VCL Tự Thu: hướng dẫn cài bản thử

Gồm 2 file:
- `index.html`: trang web cho khách (tìm bài, thu bản mẫu, thu từng đoạn, nghe thử, gửi).
- `Code.gs`: máy chủ nhỏ trên Apps Script (tìm YouTube, lưu file về Drive, ghi sheet đơn).

## A. Cài Apps Script (khoảng 5 phút, chỉ làm 1 lần)
1. Vào script.google.com bằng nick vclstudio25, bấm Dự án mới, đặt tên "VCL Tu Thu". Đây là dự án riêng, không đụng project lịch và kỹ sư.
2. Xóa code mẫu, dán toàn bộ `Code.gs` vào.
3. Ở cột trái, bấm Dịch vụ (dấu +), chọn **YouTube Data API v3**, rồi bấm Thêm.
4. Chọn hàm `thuTimKiem`, bấm Chạy, rồi cấp quyền. Trong Nhật ký sẽ thấy danh sách bài và link thư mục "VCL TU THU" trên Drive.
5. Bấm Triển khai, chọn Tùy chọn triển khai mới, loại Ứng dụng web.
   - Thực thi với tư cách: **Tôi**
   - Người có quyền truy cập: **Bất kỳ ai**
6. Copy URL web app (dạng https://script.google.com/macros/s/.../exec), gửi cho Claude để dán vào dòng `API_URL` trong `index.html`.

## B. Đưa trang lên mạng
Trang phải chạy trên https riêng, vì trang của Claude và trang Apps Script đều chặn micro. Có 2 cách:
- **GitHub Pages (khuyên dùng):** kết nối GitHub với Claude, Claude tự tạo repo và bật Pages. Gói miễn phí yêu cầu repo **công khai**. Code không chứa mật khẩu nên công khai được.
- **Netlify Drop:** vào app.netlify.com/drop, kéo file `index.html` vào là có link ngay. Đăng ký nick miễn phí để link không bị hết hạn.

## C. Test (2 điện thoại)
1. Máy A mở link bằng **Safari/Chrome** (không mở trong Zalo), điền tên, tìm bài, chọn video.
2. Thu bản mẫu: bật loa ngoài nhỏ vừa, cầm máy gần miệng, hát hết bài.
3. Máy B mở link "máy B" hiện dưới video, đeo tai nghe Bluetooth.
4. Ở máy A, chọn 2 máy, bấm Thu đoạn, rồi bấm phát trên máy B và hát 1 đoạn. Bấm Dừng thu, web tự dò vị trí và phát thử.
5. Nếu nghe giọng lệch, kéo thanh "sớm/muộn". Ghi lại số ms đã chỉnh để Claude căn mặc định.
6. Bấm Giữ những đoạn ưng, rồi bấm Gửi. Kiểm tra thư mục Drive "VCL TU THU" và sheet "VCL Tu Thu - don".

## Cần để ý khi test
- Quảng cáo YouTube đầu video: chờ hết quảng cáo rồi mới hát.
- iPhone: khi mic đang bật, tiếng video có thể nhỏ đi. Ghi lại nếu bị.
- Bản thử chưa xử lý điệp khúc lặp. Khi thu điệp khúc, điền mốc phút:giây gần đúng để web tìm đúng chỗ.
- Tìm kiếm: khoảng 100 lượt mỗi ngày miễn phí (cùng 1 từ khóa được nhớ trong 6 giờ).
