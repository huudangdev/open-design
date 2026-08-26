# Nguyên Tắc Thiết Kế — Finviet HĐĐT & CKS Design System

> **Hệ thống trong một câu:** Giao diện thủ tục hành chính Việt-first — thẻ trắng hairline trên nền xám lạnh `#f3f4f6`, xanh tương tác `#1677ff` chỉ dành cho control bấm được / active state, mỗi màn hình một hành động chính (Primary CTA), tiến trình Bước 1→6 luôn hiển thị.

---

## 1. Triết Lý & Vị Thế Thiết Kế (Design Posture)

1. **Thủ tục hành chính Việt-first (Administrative & Procedural Calm)**
   - Bản chất sản phẩm là đăng ký dịch vụ pháp lý và tài chính (Chữ ký số — CKS & Hóa đơn điện tử — HĐĐT). Người dùng (chủ điểm bán, nhân viên kinh doanh thị trường) cần sự tin cậy, chính xác và minh bạch.
   - Tránh màu mè, minh họa vui nhộn hay hoa mỹ không cần thiết. Tone giọng điềm tĩnh, quy củ, hướng dẫn rõ ràng.

2. **Cấu trúc thị giác rõ ràng: Thẻ trắng trên nền xám lạnh**
   - Nền canvas / app webview: `#f3f4f6` (hoặc `#f4f5f6`).
   - Thẻ nội dung (Card / Sheet / Container): Nền trắng tinh khiết (`#ffffff`), bo góc `12px` (`--fbo-radius-card`), viền hairline `1px` (`#e8eaec` / `#d1d5d9`).
   - **Tuyệt đối không dùng drop-shadow nổi bồng bềnh**: Đổ bóng chỉ dùng mức hairline tinh tế `0px 2px 8px rgba(0,0,0,0.02)` trên thẻ danh sách để tạo chiều sâu tự nhiên.

3. **Màu xanh tương tác có chủ đích (`#1677ff`)**
   - Màu xanh dương Ant Design Blue-6 (`#1677ff` / `oklch(0.6 0.196 256.7)`) **chỉ được phép xuất hiện ở các phần tử tương tác**: nút bấm Primary, tab đang chọn, radio/checkbox đã tick, hoặc bước stepper hiện tại.
   - Màu xanh nhận diện thương hiệu Webview Header: `#0070ce` (gradient nhẹ xuống xanh sáng hơn).
   - Text link / hành động phụ: `#0070ce` hoặc `#1677ff` (không dùng làm nền fill).

4. **Nguyên tắc "Mỗi màn hình một hành động chính"**
   - Mỗi màn hình mobile webview (390×844) chỉ chứa **1 nút Primary CTA duy nhất**, cố định ở chân trang trong `Continue Button Container` (docked bottom).
   - Ngoại lệ duy nhất: Màn hình quét "Mã QR thanh toán" — không có nút tiếp tục vì hệ thống tự động kiểm tra và đối soát giao dịch realtime.

5. **Tiến trình 6 bước bất biến (6-Step Registration Stepper)**
   - Luồng đăng ký mới tuân thủ nghiêm ngặt tiến trình 6 bước hiển thị xuyên suốt:
     1. **Chọn gói** (CKS / HĐĐT / Combo)
     2. **Thanh toán** (Chuyển khoản / QR / Cổng thanh toán)
     3. **Hồ sơ đăng ký** (Upload CCCD, GPKD, giấy đề nghị)
     4. **Xử lý hồ sơ** (Kiểm tra và kích hoạt CKS)
     5. **Thông tin tờ khai** (Tờ khai 01/ĐKTĐ-HĐĐT)
     6. **Xử lý tờ khai** (Cơ quan Thuế phê duyệt)

---

## 2. Quy Tắc Nội Dung & Ngôn Ngữ (Content Guidelines)

1. **Ngôn ngữ chuẩn tiếng Việt có dấu**
   - Toàn bộ giao diện người dùng hiển thị 100% tiếng Việt chuẩn chính tả.
   - Tiếng Anh chỉ xuất hiện trong mã nguồn, token hoặc placeholder kỹ thuật nội bộ.

2. **Quy tắc viết hoa (Casing)**
   - Sử dụng **Sentence case** (chỉ viết hoa chữ cái đầu và danh từ riêng).
   - *Ví dụ đúng:* `"Danh sách yêu cầu đăng ký"`, `"Chi tiết trạng thái yêu cầu"`, `"Chọn gói dịch vụ"`.
   - *Tránh:* KHÔNG dùng ALL CAPS (trừ từ viết tắt như CKS, HĐĐT, MST) và KHÔNG dùng Title Case tiếng Anh.

3. **Xưng hô & Ngôi thứ**
   - Giao diện trung tính, phi cá nhân hóa (Impersonal): Không xưng *"tôi"*, hạn chế xưng *"bạn"*.
   - Đặt tên theo đúng đối tượng nội dung: *"Trạng thái hồ sơ"*, *"Người cập nhật"*, *"Nguồn tạo"*, *"Chi tiết điểm bán"*.
   - Câu lệnh sử dụng thể mệnh lệnh lịch sự: *"Vui lòng kiểm tra lại thông tin"*, *"Vui lòng bổ sung hồ sơ tờ khai"*.

4. **Thuật ngữ & Từ viết tắt chuẩn ngành**
   - Giữ nguyên các thuật ngữ viết tắt phổ biến không cần diễn giải rườm rà:
     - **CKS**: Chữ ký số
     - **HĐĐT**: Hóa đơn điện tử
     - **MST**: Mã số thuế
     - **MC**: Merchant / Điểm bán
     - **DMS / SM**: Hệ thống quản lý bán hàng / Giám sát bán hàng

5. **Quy ước hiển thị trường dữ liệu (Field Label - Value Pattern)**
   - Cặp nhãn - giá trị bố trí: Nhãn bên trái (màu xám phụ `#6b7280`), Giá trị bên phải (màu chữ chính `#1f2937`), căn phải.
   - *Ví dụ:*
     - `Mã số thuế · 0314567890`
     - `Địa chỉ · 34 Hoàng Việt, P.4, Q.Tân Bình, TP.HCM`
     - `Ngày cập nhật · 08/08/2026 - 13:33`
   - Khi dữ liệu trống: Hiển thị ký tự gạch ngang `---` (không để trống, không ghi "N/A").

6. **Định dạng tiền tệ, ngày tháng và tệp tin**
   - **Tiền tệ:** Luôn có dấu phẩy phân cách hàng nghìn và hậu tố `đ` (ví dụ: `1,068,000đ`, `3,234,000đ`).
   - **Ngày tháng:** `DD/MM/YYYY` (ví dụ: `26/08/2026`).
   - **Ngày giờ:** `DD/MM/YYYY - HH:mm` (ví dụ: `26/08/2026 - 14:30`).
   - **Upload file:** Luôn ghi rõ định dạng cho phép và dung lượng tối đa ngay bên dưới khu vực upload (ví dụ: *"Chấp nhận file JPG, PNG, PDF, tối đa 5MB"*).

7. **Bộ từ vựng trạng thái đóng (Closed Status Vocabulary)**
   Tuyệt đối không tự ý sáng tạo trạng thái mới, chỉ sử dụng bộ trạng thái đã định nghĩa:
   - `Chờ xử lý`
   - `Chờ kiểm tra thanh toán`
   - `Chờ kiểm tra hồ sơ`
   - `Chờ kích hoạt CKS`
   - `Chờ bổ sung tờ khai`
   - `Bổ sung thanh toán`
   - `Bổ sung hồ sơ`
   - `Điều chỉnh`
   - `Hồ sơ đang xử lý`
   - `Cơ quan Thuế đang xử lý`
   - `Đã duyệt thanh toán`
   - `Đã kiểm tra hồ sơ`
   - `Hồ sơ hoàn tất`
   - `Từ chối`

---

## 3. Trạng Thái Thị Giác & Tương Tác (States & Interactions)

1. **Hiển thị trạng thái bằng Text + Màu sắc (Status as Text)**
   - Trạng thái yêu cầu / hồ sơ được hiển thị dưới dạng văn bản có màu (`14px font-weight: 500`) ở góc trên bên phải của Card, không dùng badge/tag đóng khung quá cồng kềnh.
   - Xanh lá `#079449` / `#16a34a`: Hoàn tất / Đã duyệt / Thành công.
   - Cam `#f97316` / Vàng `#faad14`: Chờ xử lý / Đang xử lý / Cần bổ sung.
   - Đỏ `#ff4d4f` / `#ef4444`: Từ chối / Lỗi thanh toán.

2. **Trạng thái điều khiển (Component Interaction States)**
   - **Default:** Border xám `#d1d5d9`, text `#1f2937`.
   - **Hover:** Border sáng lên 1 tone `#4096ff`.
   - **Focus:** Outline viền đôi nhẹ `0 0 0 2px rgba(5,145,255,0.1)`.
   - **Active / Pressed:** Sậm hơn 1 tone `#0958d9`.
   - **Disabled:** Nền xám `#f5f5f5`, chữ xám mờ `rgba(0,0,0,0.25)`, không giảm opacity toàn khối mà chỉ đổi màu style control.

3. **Chuyển động & Animation (Motion Rules)**
   - Tinh gọn, thanh lịch theo chuẩn Ant Design: thời gian chuyển đổi `0.2s ease-in-out` cho màu sắc/border.
   - Không sử dụng hiệu ứng nảy (bounce), phóng to thu nhỏ thái quá, hoặc các animation gây phân tâm khi làm việc với biểu mẫu hành chính.
