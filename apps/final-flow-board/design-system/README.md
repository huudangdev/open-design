# Finviet HĐĐT & CKS — Design System Directory

Thư mục lưu trữ và bóc tách toàn diện hệ thống thiết kế (Design System), Tokens, Components và Nguyên tắc thiết kế của dự án **Finviet HĐĐT & CKS**.

---

## 📁 Cấu Trúc Thư Mục

```
design-system/
├── README.md               # Tổng quan và hướng dẫn tra cứu Design System
├── DESIGN_PRINCIPLES.md    # Triết lý thiết kế, Posture Rules & Quy tắc ngôn ngữ
├── TOKENS.md               # Đặc tả toàn bộ Design Tokens (Color, Typography, Spacing, Elevation, Radii)
├── COMPONENTS.md           # Danh mục và đặc tả chi tiết 190+ components và symbols
├── tokens.css              # File CSS Custom Properties chứa toàn bộ biến Tokens kỹ thuật số
├── components.css          # File CSS chứa stylesheet chuẩn cho các components lõi
└── index.html              # Trang Showcase trực quan, tương tác (Interactive Design System Documentation)
```

---

## 🌐 Cách Xem Trực Tiếp Trên Trình Duyệt

Khi dự án đang chạy trên localhost:
- Truy cập trang tài liệu Design System trực quan: **[http://localhost:3334/design-system/](http://localhost:3334/design-system/)**
- Hoặc file root: **[http://localhost:3334/design-system.html](http://localhost:3334/design-system.html)**

---

## 🔑 Tóm Tắt Các Nguyên Tắc & Tokens Cốt Lõi

1. **Posture:** Thủ tục hành chính Việt-first. Thẻ trắng bo góc `12px` với viền hairline `1px` trên nền xám lạnh `#f3f4f6`.
2. **Màu xanh tương tác:** `#1677ff` (Ant Design Blue-6) chỉ dành riêng cho các phần tử bấm được hoặc trạng thái active.
3. **Mỗi màn hình một hành động chính:** Nút Primary CTA cố định ở thanh Dock đáy màn hình.
4. **Tiến trình 6 bước bất biến:** Luồng đăng ký luôn thể hiện rõ 6 bước từ Chọn gói đến Xử lý tờ khai.
5. **Định dạng:** Tiền tệ `1,068,000đ`, ngày tháng `DD/MM/YYYY`, trạng thái dạng Text có màu ở góc thẻ card.
