# Sổ tay công việc Pro

## 1. Chạy thử trên máy tính
Giải nén ZIP. Mở terminal tại thư mục chứa index.html, chạy `python -m http.server 8000` (cần Python), mở http://localhost:8000. Thêm ghi chú, tải lại trang để kiểm tra lưu IndexedDB. Không mở trực tiếp file HTML nếu muốn kiểm tra PWA.

## 2. Đưa lên GitHub Pages
1. Đăng nhập github.com, tạo repository public tên so-tay-pro. Không tải bản sao lưu, mật khẩu hay dữ liệu công việc lên repository.
2. Upload index.html, style.css, app.js, manifest.json, sw.js và hai icon PNG vào thư mục gốc, commit.
3. Settings > Pages > Deploy from a branch > main > / (root) > Save.
4. Chờ GitHub cấp URL HTTPS, mở URL đó. Mã nguồn công khai; dữ liệu ghi chú không nằm trong repository.

## 3. Cài đặt
Android: mở URL bằng Chrome, menu ba chấm > Cài đặt ứng dụng hoặc Thêm vào màn hình chính.
iPhone: mở URL bằng Safari, Chia sẻ > Thêm vào MH chính > Thêm.
Máy tính: Chrome/Edge, chọn biểu tượng cài đặt ở thanh địa chỉ nếu có. Mở online lần đầu để cache tài nguyên, sau đó thử chế độ máy bay. Menu có thể khác theo phiên bản trình duyệt.

## 4. Đồng bộ tùy chọn
1. Tạo dự án tại supabase.com, chọn gói miễn phí nếu còn phù hợp.
2. SQL Editor > New query, dán nội dung supabase.sql và Run một lần.
3. Authentication > Providers: bật email/password. Cấu hình Site URL thành URL GitHub Pages. Xác nhận email nếu được yêu cầu.
4. Lấy Project URL và publishable key hoặc anon key từ phần Connect/API Keys. Không dùng secret hoặc service_role.
5. Trong app > Cài đặt, nhập URL, key, email, mật khẩu; Đăng ký rồi Đăng nhập. Đẩy lên cloud để tạo bản đầu tiên. Trên thiết bị thứ hai, đăng nhập cùng tài khoản, Tải từ cloud.
6. Trước khi đổi thiết bị, đẩy bản mới nhất. Trước khi sửa trên thiết bị khác, tải bản mới nhất. Nếu báo xung đột, sao lưu JSON và đối chiếu thủ công. Không có tự động gộp. Phiên đăng nhập chỉ giữ trong bộ nhớ; đăng nhập lại khi tải lại trang hoặc hết hạn token.

## 5. Báo cáo và dữ liệu
Chọn khoảng ngày (tuần/tháng/quý/năm), nhóm, độ chi tiết rồi Tổng hợp. Chỉnh nội dung trước khi xuất DOCX hoặc TXT; CSV xuất danh sách theo bộ lọc. In/lưu PDF tùy trình duyệt. DOCX là báo cáo cá nhân A4, Times New Roman 14, chưa phải văn bản hành chính hoàn chỉnh theo Nghị định 30. Nhập giọng nói bằng micro bàn phím nếu thiết bị hỗ trợ.
Sao lưu JSON thường xuyên. Khôi phục thay thế toàn bộ dữ liệu. Xóa dữ liệu trình duyệt có thể mất ghi chú. Không nhập thông tin người bệnh hoặc tài liệu mật khi chưa có phê duyệt. Dữ liệu local không mã hóa riêng. Không có đính kèm, nhắc việc nền, lịch lặp, AI, XLSX, PIN hay đồng bộ tự động trong bản này.

## 6. Kiểm tra trước khi sử dụng thực tế
Thử thêm/sửa/xóa nhóm và ghi chú, tải lại, thử offline, xuất DOCX mở trong Word, CSV mở trong Excel, sao lưu và khôi phục, đồng bộ hai thiết bị và thử xung đột. Chỉ kiểm tra cú pháp JavaScript trong môi trường tạo mã; chưa kiểm thử trên điện thoại hay Supabase thật. Gói miễn phí và giao diện dịch vụ có thể thay đổi.
