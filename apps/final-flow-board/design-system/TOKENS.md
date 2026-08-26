# Design Tokens Specification — Finviet HĐĐT & CKS

Tài liệu đặc tả toàn bộ các biến Tokens kỹ thuật số được trích xuất trực tiếp từ file thiết kế gốc (`Fastboy.fig` và `fig-tokens.css`).

---

## 1. Bảng Màu (Color Tokens)

### 1.1. Màu Thương Hiệu & Tương Tác (Brand & Interactive Colors)

| Token Key | CSS Variable | Hex (.fig) | OKLch | Mục đích sử dụng |
| :--- | :--- | :--- | :--- | :--- |
| **Header Blue** | `--fbo-header-blue` | `#0070ce` | `oklch(0.53 0.16 248.5)` | Nền thanh tiêu đề Webview (App Header) |
| **Interactive Blue (Primary)** | `--fbo-primary` | `#1677ff` | `oklch(0.60 0.196 256.7)` | Nút Primary CTA, Tab active, Radio/Checkbox checked, Stepper active |
| **Primary Hover** | `--fbo-primary-hover` | `#4096ff` | `oklch(0.67 0.16 254.2)` | Trạng thái hover trên nút và link |
| **Primary Active** | `--fbo-primary-active` | `#0958d9` | `oklch(0.48 0.21 258.0)` | Trạng thái nhấn (active/pressed) |
| **Primary Sub-Bg** | `--fbo-primary-bg` | `#e6f4ff` | `oklch(0.96 0.03 250.0)` | Nền highlight nhẹ, item được chọn trong list |
| **CTA Dock Blue** | `--fbo-cta` | `#2563eb` | `oklch(0.54 0.20 258.8)` | Nút xác nhận cuối luồng trong footer dock |
| **Brand Blue Finviet** | `--colors-brand-blue-finviet` | `#0d88cb` | `oklch(0.58 0.14 235.0)` | Màu logo / nhận diện Finviet |
| **Brand Yellow Finviet** | `--colors-brand-primary` | `#fec020` | `oklch(0.82 0.16 85.0)` | Điểm nhấn thương hiệu phụ |

---

### 1.2. Màu Trung Tính & Bề Mặt (Neutrals & Surfaces)

| Token Key | CSS Variable | Hex (.fig) | RGB / Alpha | Mục đích sử dụng |
| :--- | :--- | :--- | :--- | :--- |
| **Canvas Background** | `--fbo-surface-app` / `--bg` | `#f3f4f6` | `rgb(243, 244, 246)` | Nền tổng thể của trang webview |
| **Card Surface** | `--fbo-surface` / `--surface` | `#ffffff` | `rgb(255, 255, 255)` | Nền thẻ (Card), biểu mẫu, bottom sheet |
| **Muted Surface** | `--fbo-surface-muted` | `#f4f5f6` | `rgb(244, 245, 246)` | Nền ô input disabled, chip phụ |
| **Info Surface** | `--fbo-surface-info` | `#f0f8ff` | `rgb(240, 248, 255)` | Nền alert thông báo hướng dẫn |
| **Warning Surface** | `--fbo-surface-warning` | `#fffbe6` | `rgb(255, 251, 230)` | Nền alert cảnh báo, chờ duyệt |
| **Error Surface** | `--fbo-surface-error` | `#fff2f0` | `rgb(255, 242, 240)` | Nền alert lỗi, từ chối |
| **Text Primary (Dark Ink)**| `--fbo-text` / `--fg` | `#1f2937` | `rgb(31, 41, 55)` | Tiêu đề, nhãn chính, nội dung văn bản |
| **Text Strong** | `--fbo-text-strong` | `#18181b` | `rgb(24, 24, 27)` | Số tiền lớn, điểm nhấn đậm |
| **Text Secondary** | `--fbo-text-secondary` / `--muted` | `#6b7280` | `rgb(107, 114, 128)` | Nhãn phụ, caption, hướng dẫn, timestamp |
| **Text Tertiary (Disabled)**| `--fbo-text-tertiary` | `#8c8c8c` | `rgb(140, 140, 140)` | Placeholder, text vô hiệu hóa |

---

### 1.3. Màu Ngữ Nghĩa & Trạng Thái (Semantic Status Colors)

| Trạng thái | Text Color | Nền (Surface) | Viền (Border) | Nhóm áp dụng |
| :--- | :--- | :--- | :--- | :--- |
| **Success (Thành công/Đã duyệt)** | `#079449` / `#16a34a` | `#f6ffed` | `#b7eb8f` | `Đã duyệt thanh toán`, `Hồ sơ hoàn tất` |
| **Warning (Chờ xử lý/Bổ sung)** | `#f97316` / `#faad14` | `#fffbe6` | `#ffe58f` | `Chờ kích hoạt CKS`, `Bổ sung hồ sơ` |
| **Error (Từ chối/Thất bại)** | `#ff4d4f` / `#d93843` | `#fff2f0` | `#ffccc7` | `Từ chối`, `Hủy yêu cầu`, lỗi xác thực |
| **Info (Thông tin điều chỉnh)** | `#0070ce` / `#1677ff` | `#f0f8ff` | `#91caff` | `Điều chỉnh`, hướng dẫn thủ tục |

---

### 1.4. Đường Kẻ & Viền Hairline (Borders & Dividers)

| Token Key | CSS Variable | Hex / RGB | Mục đích sử dụng |
| :--- | :--- | :--- | :--- |
| **Border Soft (Hairline Card)**| `--fbo-border-soft` | `#e8eaec` / `rgb(232,234,236)` | Đường chia thẻ card, divider nhẹ |
| **Border Input (Control)** | `--fbo-border` / `--border` | `#d1d5d9` / `rgb(209,213,217)` | Viền ô nhập liệu (TextField, Select) |
| **Border Strong (Emphasis)** | `--fbo-border-strong` | `#b9c1c7` / `rgb(185,193,199)` | Viền khi cần nhấn mạnh |
| **Table Divider** | `--fbo-divider` | `#e2e8f0` / `rgb(226,232,240)` | Đường gạch ngang phân tách giữa các hàng |

---

## 2. Hệ Thống Typography (Typography Tokens)

### 2.1. Phông Chữ (Font Family Stacks)

- **Display & Headings:** `Helvetica Neue, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
- **Body Text & UI Controls:** `Inter, Helvetica Neue, -apple-system, BlinkMacSystemFont, sans-serif`
- **Numbers / Monospace (Mã số, MST):** `SFMono-Regular, Consolas, Menlo, Monaco, monospace`

### 2.2. Thang Cỡ Chữ & Chiều Cao Dòng (Type Scale)

| Kích thước (Size) | Line Height | Weight | Tên Token | Ngữ cảnh sử dụng |
| :--- | :--- | :--- | :--- | :--- |
| **24px** (`1.5rem`) | `28px` / `32px` | `700 Bold` | `--fbo-fs-xl` | Số tiền thanh toán lớn, màn hình kết quả |
| **18px** (`1.125rem`) | `24px` | `700 Bold` | `--fbo-fs-lg` | Tiêu đề màn hình (Screen Header), Section Header |
| **16px** (`1.0rem`) | `24px` | `600 SemiBold` / `500 Medium` | `--fbo-fs-md` | Tiêu đề Card, Nút bấm chính (Button CTA) |
| **14px** (`0.875rem`) | `22px` / `20px` | `400 Regular` / `500 Medium` | `--fbo-fs-sm` | **Nội dung chính (~90% UI)**: Form input, nhãn, giá trị, item list |
| **13px** (`0.8125rem`)| `18px` | `400 Regular` | `--fbo-fs-caption` | Ghi chú trong bảng điều khiển |
| **12px** (`0.75rem`) | `16px` | `400 Regular` / `500 Medium` | `--fbo-fs-xs` | Caption phụ, timestamp, quy định file upload |

---

## 3. Thang Đo Khoảng Cách (Spacing Tokens)

Tuân thủ lưới khoảng cách cơ số 4px Ant Design:

| Token Key | Kích thước (px) | CSS Variable | Ứng dụng |
| :--- | :--- | :--- | :--- |
| **`space-1` (XXS)** | `4px` | `--fbo-space-xxs` | Khoảng cách icon và text, badge padding |
| **`space-2` (XS)** | `8px` | `--fbo-space-xs` | Khoảng cách giữa các hàng nhãn - giá trị |
| **`space-3` (SM)** | `12px` | `--fbo-space-sm` | **Padding mặc định của Card, Page Gutter hai bên** |
| **`space-4` (MD)** | `16px` | `--fbo-space-md` | Khoảng cách giữa các khối Card, padding form lớn |
| **`space-5` (LG)** | `20px` | `--fbo-space-lg` | Padding trên/dưới của Section |
| **`space-6` (XL)** | `24px` | `--fbo-space-xl` | Khoảng cách ngăn cách các nhóm tính năng lớn |

---

## 4. Bo Góc & Chiều Cao Điều Khiển (Radii & Control Heights)

### 4.1. Bo Góc (Border Radii)

| Token Key | Giá trị | CSS Variable | Ứng dụng |
| :--- | :--- | :--- | :--- |
| **Radius XS** | `2px` | `--fbo-radius-xs` | Checkbox con |
| **Radius SM** | `4px` | `--fbo-radius-sm` | Tag nhỏ, tooltip |
| **Radius Base** | `6px` | `--fbo-radius` | Nút bấm nhỏ, ô input chuẩn |
| **Radius LG** | `8px` | `--fbo-radius-lg` | Nút Primary CTA, ô input lớn, Alert box |
| **Radius Card** | **`12px`** | `--fbo-radius-card` | **Thẻ gói cước, thẻ yêu cầu đăng ký, bottom sheet** |
| **Radius XL** | `16px` | `--fbo-radius-xl` | Khung popover lớn |
| **Radius Device**| `40px` | `--fbo-radius-device`| Khung viền mô phỏng màn hình iPhone |
| **Radius Full** | `9999px` | `--fbo-radius-full` | Ô tìm kiếm (SearchField), Badge đếm |

### 4.2. Chiều Cao Control (Control Heights)

| Token | Chiều cao | Padding ngang | Ứng dụng |
| :--- | :--- | :--- | :--- |
| **Control SM** | `24px` | `7px` | Nút phụ, chip nhỏ |
| **Control Default** | `32px` | `11px` | Ô input chuẩn, dropdown chọn |
| **Control LG** | `40px` | `15px` | Nút CTA tiếp tục, ô tìm kiếm chính |

---

## 5. Đổ Bóng & Viền Focus (Elevation & Shadows)

| Token Key | Giá trị CSS | Mục đích |
| :--- | :--- | :--- |
| **Card Shadow** | `0px 2px 8px rgba(0, 0, 0, 0.02)` | Đổ bóng siêu nhẹ cho thẻ danh sách |
| **Store Elevation** | `0px 2px 6px 2px rgba(191, 191, 191, 0.25)` | Đổ bóng thẻ Điểm bán tại Entry Point |
| **Dock Bottom Shadow** | `0px -2px 8px rgba(0, 0, 0, 0.06)` | Đổ bóng hắt lên của thanh công cụ chân trang |
| **Focus Ring** | `0 0 0 2px rgba(5, 145, 255, 0.1)` | Vòng sáng báo hiệu focus khi nhấn tab/nhập liệu |
