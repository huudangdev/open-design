# Brand spec — Finviet HĐĐT & CKS (trích từ Fastboy.fig, export 04/08/2026)

Hệ thống trong một câu: giao diện thủ tục hành chính Việt-first — thẻ trắng
hairline trên nền xám lạnh, xanh #1677ff chỉ dành cho control bấm được, mỗi
màn hình một hành động chính, tiến trình Bước 1→6 luôn hiện.

## Tokens (OKLch, quy đổi từ hex đo trực tiếp trong .fig)

| Token | OKLch | Hex nguồn (.fig) |
| --- | --- | --- |
| `--bg` | `oklch(0.967 0.003 264.5)` | `#f3f4f6` — nền canvas/webview |
| `--surface` | `oklch(1 0 0)` | `#ffffff` — card, field, sheet |
| `--fg` | `oklch(0.278 0.033 262)` | `#1f2937` — chữ nội dung |
| `--muted` | `oklch(0.551 0.023 264.4)` | `#6b7280` — nhãn, chữ phụ |
| `--border` | `oklch(0.872 0.009 258.3)` | `#d1d5d9` — hairline field/control |
| `--accent` | `oklch(0.6 0.196 256.7)` | `#1677ff` — nút primary, tab active, selection |

Accent phụ (link chữ): `#0070ce` — chỉ cho text bấm được, không dùng làm fill.

## Type

- Display/heading: **Helvetica Neue** 400/500/700 (fallback Inter, SF Pro Display, system-ui)
- Body/UI: **Inter** 400/500/600/700 (fallback Helvetica Neue, SF Pro Text, Roboto, system-ui)
- Mono (số liệu, mã): SFMono-Regular (fallback Consolas, Menlo, monospace)
- Trong .fig các màn webview dùng SF Pro/Helvetica Neue; giữ nguyên khi
  figma-to-code, không thay bằng face khác.

## Posture rules (quan sát từ .fig)

1. Thẻ trắng radius 12 trên nền `#f3f4f6`, phân tách bằng hairline 1px — không đổ bóng.
2. Xanh `#1677ff` chỉ đánh dấu tương tác (nút, tab, item được chọn); trạng thái luôn kèm một câu tiếng Việt, không chỉ dùng màu.
3. Mỗi màn một nút primary, dock đáy trong Continue Button Container (trừ màn "Mã QR thanh toán" mới — không có nút, chờ đối soát tự động).
4. Tiền luôn có phân cách hàng nghìn + hậu tố đ (vd `1,068,000đ`); upload luôn ghi định dạng & dung lượng tối đa ngay dưới dropzone.
5. Stepper 6 bước cố định của luồng đăng ký: Chọn gói → Thanh toán → Hồ sơ đăng ký → Xử lý hồ sơ → Thông tin tờ khai → Xử lý tờ khai.
