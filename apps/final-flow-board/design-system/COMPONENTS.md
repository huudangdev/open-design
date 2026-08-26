# Danh Mục & Đặc Tả Components — Finviet HĐĐT & CKS

Tài liệu bóc tách và phân loại toàn bộ 190+ components và symbols của hệ thống thiết kế Finviet Onboarding CKS & HĐĐT.

---

## Mục Lục Phân Nhóm Components

1. [Actions & Buttons (Nút Bấm & Hành Động)](#1-actions--buttons)
2. [Navigation & Stepper (Điều Hướng & Tiến Trình Bước)](#2-navigation--stepper)
3. [Form Controls & Inputs (Biểu Mẫu & Nhập Liệu)](#3-form-controls--inputs)
4. [Feedback & Status Tags (Trạng Thái & Phản Hồi)](#4-feedback--status-tags)
5. [Product Cards & Blocks (Thẻ Sản Phẩm & Gói Dịch Vụ)](#5-product-cards--blocks)
6. [Detail & Key-Value Rows (Hàng Dữ Liệu Chi Tiết)](#6-detail--key-value-rows)
7. [Iconography & Glyphs (Hệ Thống Biểu Tượng)](#7-iconography--glyphs)
8. [Hướng Dẫn Gọi Component Trong Code](#8-huong-dan-goi-component-trong-code)

---

## 1. Actions & Buttons

### 1.1. `AtomButton` / `ButtonBasic` (Nút bấm chính)
Nút bấm tương tác chủ đạo trong toàn bộ các màn hình và form.
- **Biến thể (Variants):**
  - `Primary`: Nền xanh `#1677ff`, chữ trắng `#ffffff`, bo góc `8px`, chiều cao `40px` (Control LG) hoặc `32px` (Control Default).
  - `Secondary / Outlined`: Nền trắng `#ffffff`, viền xám `#d1d5d9`, chữ đen `#1f2937`.
  - `Ghost / Text`: Không nền, không viền, chữ `#1677ff` hoặc `#6b7280`.
  - `Disabled`: Nền `#f5f5f5`, viền `#d9d9d9`, chữ `rgba(0,0,0,0.25)`.
- **Props chính:** `type`, `size`, `disabled`, `loading`, `icon`, `children`.

### 1.2. `ButtonDock` / `Continue Button Container` (Thanh Dock chân trang)
Container cố định ở đáy màn hình di động (390px), chứa nút hành động tiếp tục của mỗi bước.
- **Đặc tính kỹ thuật:**
  - `position: fixed; bottom: 0; left: 0; right: 0;`
  - Chiều cao padding: `12px 16px 34px 16px` (tính kèm vùng an toàn Home Indicator 34px).
  - Nền: Trắng `#ffffff`, viền trên hairline `1px solid #e8eaec`, đổ bóng hắt lên `0 -2px 8px rgba(0,0,0,0.06)`.

---

## 2. Navigation & Stepper

### 2.1. `Step` / `StepNumber` / `Process` (Thanh tiến trình 6 bước)
Thanh tiến trình hiển thị đầu mỗi màn hình luồng đăng ký mới / gia hạn.
- **6 Bước tiêu chuẩn:**
  1. `Chọn gói`
  2. `Thanh toán`
  3. `Hồ sơ đăng ký`
  4. `Xử lý hồ sơ`
  5. `Thông tin tờ khai`
  6. `Xử lý tờ khai`
- **Trạng thái từng bước:**
  - `Completed`: Icon check tròn xanh lá `#52c41a` hoặc số bước màu xanh.
  - `Active (Đang thực hiện)`: Số tròn xanh dương `#1677ff`, chữ tiêu đề in đậm `#1f2937`.
  - `Pending (Chưa tới)`: Số tròn xám viền mờ `#d1d5d9`, chữ xám `#6b7280`.

### 2.2. `Header` / `HeaderSection` / `NavigationBar`
Thanh tiêu đề điều hướng trên cùng của màn hình webview.
- **Đặc tính kỹ thuật:**
  - Chiều cao: `90px` (gồm 44px Status Bar + 46px Header Action Bar).
  - Nền: Gradient xanh `#0070ce` chuyển sắc nhẹ.
  - Nút Back (`ArrowLeft`): Icon mũi tên trắng mảnh, bên cạnh là tiêu đề màn hình chữ trắng 18px Bold.

---

## 3. Form Controls & Inputs

### 3.1. `TextField` / `Input` / `InputPassword` (Ô nhập văn bản)
- **Đặc tính:**
  - Chiều cao `40px` (LG) hoặc `32px` (SM).
  - Viền `1px solid #d1d5d9`, bo góc `6px` / `8px`.
  - Nền trắng `#ffffff`, padding ngang `12px`.
  - Hỗ trợ Prefix / Suffix icon (như icon tìm kiếm, icon xóa, icon mắt ẩn/hiện mật khẩu).

### 3.2. `TraCUMST` (Ô tra cứu Mã số thuế tự động)
- Component tích hợp nút "Tra cứu" ngay trong ô nhập MST. Khi bấm tra cứu, tự động hiển thị tên công ty và địa chỉ đăng ký kinh doanh.

### 3.3. `InputOTP` / `OTPBasic` (Ô nhập mã xác thực OTP)
- Bộ 6 ô vuông rời nhau (`44×48px`), tự động nhảy focus khi nhập số, hiển thị thời gian đếm ngược gửi lại mã (`Gửi lại mã (59s)`).

### 3.4. `Checkbox` & `RadioButton`
- Checkbox: Hình vuông `16×16px`, bo góc `2px`, khi chọn có icon check trắng trên nền xanh `#1677ff`.
- RadioButton: Hình tròn `16×16px`, khi chọn có chấm tròn xanh tâm `#1677ff`.

### 3.5. `UploadListFile` / `UploadFileListItem` (Khu vực tải tài liệu)
- Khung nét đứt (dashed border) `1px dashed #d1d5d9`, bo góc `8px`, nền xám nhạt `#fafafa`.
- Kèm icon `PaperClip` hoặc `DataDownload`, dòng hướng dẫn dung lượng: *"Chấp nhận file JPG, PNG, PDF, tối đa 5MB"*.
- Hiển thị danh sách file đã đính kèm có nút xem trước (`Eye1`) và nút xóa (`IDeleteLine`).

---

## 4. Feedback & Status Tags

### 4.1. `StatusCKS` / `NgKCKSStatus` (Nhãn trạng thái yêu cầu)
Hiển thị ở góc trên bên phải của các thẻ yêu cầu.
- **Quy tắc:** Dạng văn bản ngắn gọn, font-size `14px`, weight `500`.
- **Màu sắc phân định:**
  - *Xanh lá (`#079449`):* `Đã duyệt thanh toán`, `Hồ sơ hoàn tất`, `Thành công`.
  - *Cam (`#f97316`):* `Chờ xử lý`, `Chờ kích hoạt CKS`, `Chờ bổ sung tờ khai`, `Hồ sơ đang xử lý`.
  - *Đỏ (`#ff4d4f`):* `Từ chối`, `Hủy yêu cầu`, `Lỗi thanh toán`.
  - *Xanh dương (`#0070ce`):* `Điều chỉnh`.

### 4.2. `Alert` (Hộp thông báo chỉ dẫn)
Khối thông báo có icon đi kèm, bo góc `8px`, padding `12px 16px`:
- `Info Alert`: Nền `#f0f8ff`, viền `#91caff`, chữ `#0070ce`.
- `Warning Alert`: Nền `#fffbe6`, viền `#ffe58f`, chữ `#d46b08`.
- `Error Alert`: Nền `#fff2f0`, viền `#ffccc7`, chữ `#cf1322`.
- `Success Alert`: Nền `#f6ffed`, viền `#b7eb8f`, chữ `#389e0d`.

---

## 5. Product Cards & Blocks

### 5.1. `Lightening` / `DangKyHDDTChonGoi` (Thẻ chọn gói cước)
Thẻ gói cước lựa chọn thời hạn 1 năm / 2 năm / 3 năm hoặc Combo.
- **Trạng thái Default:** Nền trắng `#ffffff`, viền xám `#e8eaec`, radio chưa tick.
- **Trạng thái Selected:** Nền xanh nhẹ `#e6f4ff`, viền xanh đậm `#1677ff` dày `1.5px`, radio tick xanh.
- **Nội dung thẻ:** Tên gói, số năm sử dụng, giá gốc gạch ngang, giá khuyến mãi in đậm lớn (`3,234,000đ`).

### 5.2. `NgKCKSList` / `CardNgKCKS` (Thẻ yêu cầu trong danh sách)
Thẻ hiển thị thông tin từng đơn hàng/yêu cầu của điểm bán:
- Tiêu đề: Tên gói cước + Mã yêu cầu (`#YCKT00234`).
- Trạng thái góc phải: Màu sắc chuẩn.
- Các dòng thông tin chi tiết: MST, Điểm bán, Ngày tạo, Số tiền.

### 5.3. `ThanhToN` / `XacNhanGiaoDich` (Khối thông tin thanh toán)
- Hiển thị tài khoản thụ hưởng, ngân hàng, số tài khoản, số tiền chuyển khoản chính xác từng đồng kèm mã QR chuyển khoản VietQR nhanh.

---

## 6. Detail & Key-Value Rows

- **Quy cách hàng dữ liệu:**
  - Nhãn (Label): Nằm bên trái, màu `#6b7280`, font-size `14px`.
  - Giá trị (Value): Nằm bên phải, căn phải (text-align: right), màu `#1f2937`, font-weight `500`.
  - Khoảng cách giữa các hàng: `8px` hoặc `12px`.
  - Phân cách giữa các block bằng đường hairline `1px solid #f0f0f0`.

---

## 7. Iconography & Glyphs

Hệ thống bao gồm **71 biểu tượng vector** được trích xuất nguyên bản từ Figma:
- **Nhóm Ant Design Actions & Status:** `SearchOutlined`, `DownOutlined`, `CheckCircleFilled`, `CloseCircleFilled`, `ExclamationCircleFilled`, `EyeInvisibleOutlined`, `DeleteOutlined`.
- **Nhóm Product Symbols:** `filter`, `settings-gear`, `cart-full`, `document-copy`, `eye 1`, `image`, `Remove`, `Xmark`, `Check`, `arrow-sm-up/down/left/right`, `calendar-date`, `c-info`, `c-warning`.
- **Nhóm Vuesax Glyphs:** `vuesax/linear/document-text`, `vuesax/bold/convert-card`, `vuesax/bulk/close-circle`, `vuesax/linear/add-circle`.
- **Cách dùng trong code:**
  - Sử dụng trực tiếp SVG path hoặc gọi qua React wrapper `FboIcon({ name: 'CheckCircle' })`.

---

## 8. Hướng Dẫn Gọi Component Trong Code

### 8.1. Trong HTML / CSS Thuần
```html
<!-- Nút bấm Primary -->
<button class="fbo-btn fbo-btn-primary">Đăng ký mới</button>

<!-- Nút bấm Outlined -->
<button class="fbo-btn fbo-btn-outlined">Quay lại</button>

<!-- Thẻ Card thông tin -->
<div class="fbo-card">
  <div class="fbo-card-header">
    <span class="fbo-card-title">Gói HĐĐT 1 năm</span>
    <span class="fbo-status fbo-status-success">Đã duyệt thanh toán</span>
  </div>
  <div class="fbo-kv-row">
    <span class="fbo-kv-label">Mã số thuế</span>
    <span class="fbo-kv-value">0314567890</span>
  </div>
</div>
```

### 8.2. Trong React / Bundle JS (`window.OnboardingCKSHTDesignSystem_fe2992`)
```javascript
const NS = window.OnboardingCKSHTDesignSystem_fe2992;

// Render Stepper Bước 1
ReactDOM.createRoot(document.getElementById('stepper-root')).render(
  React.createElement(NS.Step, {
    text1: "1",
    text2: "Chọn gói",
    mode: "active"
  })
);

// Render Nút bấm CTA
ReactDOM.createRoot(document.getElementById('button-root')).render(
  React.createElement(NS.AtomButton, {
    text: "Tiếp tục",
    type: "primary"
  })
);
```
