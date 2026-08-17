# Onboarding CKS & HĐĐT — design system

A mobile **webview** design system for the digital-signature (**CKS** — *chữ ký số*) and
electronic-invoice (**HĐĐT** — *hóa đơn điện tử*) registration flow that a field-sales /
store-management app opens for a merchant point of sale. Everything here was extracted from
one source file; nothing was invented.

## Source

- Figma file (attached as a mounted virtual filesystem): **"Fastboy - Onboarding CKS&HĐĐT - Webview.fig"**
  - 1 page (`Page-1`), 8 top-level frames: `Entry point`, `List MC đăng ký CKS & HDDT`,
    `Luồng đăng ký mới` (new-registration flow), `Luồng gia hạn` (renewal flow),
    `Status CKS`, `[Status CKS]_SM (NEW)`, `[Status CKS]_Merchant (OLD)`, plus a designer
    `title` note.
  - 117 component sets + 98 standalone symbols, 706 Figma Variables, 21,227 nodes.
  - No public Figma URL, GitHub repo or codebase was provided. If you have access to the
    original file, it is the authority for anything ambiguous here.

No logo or brand mark exists anywhere in the source file, so **this system ships no logo**.
Wherever a mark would go, the product name is set in plain type (see `thumbnail.html`).
Do not add one.

## What the product is

Two surfaces:

1. **Store app (host)** — a field-sales / store-management app. Its *Chi tiết điểm bán*
   (store detail) screen shows the merchant card and a list of store tasks
   (*Bày hàng*, *Khảo sát*, *Đặt hàng*, *Tồn kho*) with the last row —
   *Đăng ký hóa đơn điện tử & Chữ ký số* — opening the webview.
2. **Registration webview (390×844)** — the flow this file is about:
   list of requests → choose package → enter business details → payment (incl. bank transfer)
   → declaration form (*tờ khai 01*) → tax-authority review → success. Plus a renewal branch
   (*Luồng gia hạn*) with a change-of-details declaration.

The component layer is **Ant Design 5 redrawn as a Figma library** (Button/Basic with 1913
variants, Select/Select Input with 144, DatePicker Input with 117, and the full AntD token
naming — `colorPrimary`, `controlHeightSM`, `borderRadiusLG`) sitting under a thin layer of
product-specific components in Vietnamese (`Card đăng ký CKS`, `Tác vụ cửa hàng`,
`Kỳ thanh toán`, `Tra cứu MST`, `[Đăng ký CKS]_Status`).

---

## CONTENT FUNDAMENTALS

**Language.** Vietnamese, with diacritics, always. English appears only in the *component
library's* own specimen labels (`Label`, `Placeholder`, `Close now`) — never in product copy.

**Casing.** Sentence case with Vietnamese proper-noun capitals: *"Danh sách yêu cầu đăng ký"*,
*"Chi tiết trạng thái yêu cầu"*, *"Đăng ký hóa đơn điện tử & Chữ ký số"*. No ALL CAPS, no
Title Case, no trailing punctuation on labels. Buttons are bare verb phrases: *"Đăng ký mới"*,
*"Tiếp tục"*, *"Huỷ"*.

**Person.** Impersonal — the interface never says *tôi* (I) and rarely says *bạn* (you).
Copy names the object, not the actor: *"Trạng thái hồ sơ"*, *"Người cập nhật"*, *"Nguồn tạo"*.
Instructions use bare imperatives (*"Vui lòng bổ sung…"*).

**Domain abbreviations are used unexpanded** and are part of the voice:
CKS (chữ ký số), HĐĐT (hóa đơn điện tử), MST (mã số thuế), MC (merchant), DMS, SM.

**Field-label pattern.** Left label in secondary grey, right value in primary ink, one per row:
`Địa chỉ · 34 Hoàng Việt, P4, Tân Bình, HCM` / `Email · cohoa@hotmail.com` /
`Ngày cập nhật · 08/08/2025 - 13:33`. Dates are `DD/MM/YYYY`, datetimes `DD/MM/YYYY - HH:mm`,
phone numbers plain digits or `(+84) 964 113 022`. Empty values render as `---`, not "N/A"
and not blank.

**Status copy is a closed vocabulary** — reuse it verbatim, never paraphrase:
*Chờ xử lý · Chờ kiểm tra thanh toán · Chờ kiểm tra hồ sơ · Chờ kích hoạt CKS ·
Chờ bổ sung tờ khai · Bổ sung thanh toán · Bổ sung hồ sơ · Điều chỉnh · Hồ sơ đang xử lý ·
Cơ quan Thuế đang xử lý · Đã duyệt thanh toán · Đã kiểm tra hồ sơ · Hồ sơ hoàn tất · Từ chối*.

**Vibe.** Administrative and calm. This is paperwork the merchant must get through, so the copy
is procedural and precise rather than friendly or promotional. Sample content uses a real-sounding
small shop ("Cô Ba Lagi", code `CN0422239`) rather than lorem.

**Emoji: no.** The only emoji in the file are in a designer's own annotation layer
(`✏️ title`) — an artifact of the working file, not product content.

---

## VISUAL FOUNDATIONS

**Colour.** Two blues do the work. `rgb(0,112,206)` is the webview **header** fill (a slight
vertical gradient down to a lighter blue); `rgb(22,119,255)` (AntD Blue-6) is the **interactive**
blue for links, primary buttons and active states, with the Blue 1/3/4/5/7 ramp handling
bg/border/hover/active. `rgb(13,136,203)` is the *brand blue* variable (`--colors-brand-blue-finviet`,
also `--surface-brand`, `--text-highlight`) and `rgb(254,192,32)` the *brand yellow*
(`--colors-brand-primary`) — both live in the token set but are barely used on these screens.
Body ink is `rgb(35,38,40)` / `rgb(24,24,27)`; secondary `rgb(104,113,121)`; the page behind cards
is `rgb(244,245,246)`. Semantics are AntD: green `rgb(82,196,26)` (success text darkens to
`rgb(7,148,73)`), gold `rgb(250,173,20)`, red `rgb(255,77,79)`. Exactly two background colours
per screen: white cards on light-grey page.

**Type.** SF Pro for app/webview chrome, Helvetica Neue throughout the library specimens,
Manrope for the POS-mode token set (`--pos-font-family-fontfamily`). Scale is tight —
**12 / 13 / 14 / 16 / 18 / 24 px** and 14px carries ~90% of all text (135 of 165 SF Pro runs).
Line heights 20 / 22 / 24 / 28. Weights: Regular 400, Medium 500, Bold 700 — nothing lighter,
nothing heavier. Screen titles are 18 Bold, section headings 18 Bold, body 14 Regular,
captions 12 Regular. No letter-spacing tracking anywhere (`letterSpacingBodyM: 0`).

**Spacing.** 4 / 8 / 12 / 16 / 20 / 24 from the `Size/base` variables. Page gutter 12px,
card padding 12px, row gap 8–12px, control padding 15px inline (not 16 — copy it as 15).
Control heights are 24 / 32 / 40 only.

**Radii.** 2 / 4 / 6 / 8 from `borderRadiusXS…LG`, 12px on store and list cards, 16px `radi-xl`,
40px only on the device frame. Nothing is fully pill-shaped except the search field.

**Backgrounds.** Flat colour. No photographic hero imagery, no illustration system, no gradient
washes, no repeating pattern or texture. The only two gradients are the header bar and a faint
watermark bitmap behind the store card. Only three bitmaps exist in the whole file: the store
avatar, that watermark, and a scan of the government declaration form used as a document preview.
The `BG/1…BG/4` components are flat coloured tiles behind service icons.

**Cards.** White, radius 8–12, and one of two elevations: the store card gets a hard grey drop
shadow `0px 2px 6px 2px rgb(191,191,191)`; list/request cards get a 1px `rgb(232,234,236)` hairline
with an almost invisible `rgba(0,0,0,0.02)` shadow. Never both a heavy shadow and a border.
No coloured left-border accents anywhere.

**Borders.** Three weights of grey, all 1px: `rgb(232,234,236)` (soft dividers),
`rgb(209,213,217)` (input borders), `rgb(185,193,199)` (emphasis / specimen strokes).
Table rows are separated by `rgb(226,232,240)` hairlines.

**States.** Ant Design's model, verbatim. Hover = one step *lighter* on the ramp
(Blue-6 → Blue-5); active/press = one step *darker* (Blue-6 → Blue-7). No scale or translate on
press. Focus = a 2px `rgba(5,145,255,0.1)` outline ring (`--fbo-focus-ring`, AntD `controlOutline`)
plus the hover border colour. Disabled = grey fill `rgb(245,245,245)` with `rgba(0,0,0,0.25)` text —
never reduced opacity on the whole control.

**Animation.** The source file specifies none: no prototype transitions, no motion tokens.
Treat motion as Ant Design defaults — 0.2s ease-in-out colour/border fades, nothing bouncy,
nothing decorative. Do not invent entrance animations.

**Transparency & blur.** Used only in the AntD neutral opacity tokens
(`rgba(0,0,0,0.88 / 0.45 / 0.25 / 0.06)`) for text and fills. No backdrop blur, no frosted
glass, no protection gradients over imagery — the design has no imagery to protect.

**Status is text, not a badge.** Request state is rendered as coloured 14px text at the top-right
of a card. There are no filled status pills in this system; the only chip-shaped things are
`Chip`, `Badge` and `Chip - Chi trả sau'`.

**Layout rules.** Fixed 390px width. Status bar (44) + header (90) pinned top; content scrolls;
a `Button dock` with the full-width primary CTA and a 34px home indicator pinned bottom.
Two-column key/value rows right-align their values.

**Imagery colour vibe.** Not applicable — there is no photography or illustration system.
The one photo-like asset is a blue-tinted flat store avatar; the document preview is
black-on-white scanned paper.

---

## ICONOGRAPHY

- **Ant Design icons** are the primary set, present in the file as individual symbols named
  `Icon / SearchOutlined`, `Icon / DownOutlined`, `Icon / CheckCircleFilled`, … — outline for
  actions and fills for status. `Icon / SearchOutlined` alone has 2,956 instances (it is the
  library's default icon slot, so most of those are placeholders).
- **A second, product-owned set** in line/fill pairs: `filter`, `settings-gear`, `cart-full`,
  `document-copy`, `eye 1`, `image`, `Remove`, `Xmark`, `Check`, `arrow-sm-{up,down,left,right}`,
  `calendar-date`, `c-info`, `c-warning`.
- **Vuesax** glyphs appear for a few specific spots (`vuesax/linear/document-text`,
  `vuesax/bold/convert-card`, `vuesax/bulk/close-circle`, `vuesax/linear/add-circle`).
- **`IC/…` service tiles** are multi-colour icons on `BG/1…4` coloured squares
  (`IC/4G`, `IC/the cao`, `IC/game`, `IC/top up 1`, `IC/tra sau`, `IC/thu hộ tài chính`).
- No icon font, no sprite sheet, and **no emoji** in product UI.
- All 71 glyphs were extracted as real SVG path data into `assets/icons/icon-data.js` and are
  rendered by the `FboIcon` wrapper. Nothing was substituted from a CDN library and nothing was
  hand-drawn. A handful of glyphs (`c-info`, `c-warning`, `cart-full`, `document-copy`, `eye 1`,
  `IC/4G`, `IC/the cao`, `IC/tai khoan game`) had undecodable vector geometry in the binary and
  extract as empty boxes — see Caveats.

---

## Font substitutions

The file references **SF Pro**, **SF Pro Text** and **Helvetica Neue** — system faces, so no
binaries ship inside a `.fig`. `tokens/fonts.css` resolves them through the Apple system stack
(genuine SF on Apple hardware, Helvetica/Arial elsewhere) and pulls **Manrope** and **Inter**
from Google Fonts, which the file also references. **If you have the real SF Pro / Helvetica Neue
webfont files, drop them in and add `@font-face` rules — that is the one substitution in here.**
Three minor faces used once each in designer annotations (Hannari, Afacad, Cabin, ABeeZee) are
deliberately not carried over.

---

## Intentional additions

Everything else is a 1:1 extraction. Three additions, confirmed intentional:

- **`FboIcon`** (`assets/icons/FboIcon.jsx`) — a thin wrapper that renders one glyph from the
  extracted icon data by name. The source has no Icon component for the set, only 71 loose symbols.
- **`EntryPoint`, `ListMCNgKCKS`, `LuNgNgKM`, `LuNgGiaHN`, `StatusCKSSMNEW`,
  `StatusCKSMerchantOLD`** (`ui_kits/flow-canvas/`) — intentional additions in name only: the six
  top-level Figma sections (`Entry point`, `List MC đăng ký CKS & HDDT`, `Luồng đăng ký mới`,
  `Luồng gia hạn`, `[Status CKS]_SM (NEW)`, `[Status CKS]_Merchant (OLD)`) extracted 1:1 as
  runnable frame components for `Flow Canvas.html`. Their local helpers `ArrowSmDown2`,
  `ArrowSmLeft2`, `Remove2`, `VuesaxBulkCloseCircle`, `VuesaxLinearAddCircle` are the flow pages'
  own glyph variants.
- **`OnboardingFlow`** (`ui_kits/onboarding-webview/`) — a click-through shell that sequences the
  real extracted registration screens. Adds step tabs and a device frame, no design of its own.
- **`StoreDetail`** (`ui_kits/store-detail/`) — the host-app entry screen recomposed from the
  `Entry point` frame's exact values so the webview has somewhere to be opened from.

- **`TacVuCuaHang`** — intentional addition to the naming, not the design: ASCII transliteration of the
  source component `Tác vụ cửa hàng`. Same component, same values, ASCII-safe export name.
- **`DangKyHDDTChonGoi`** — intentional addition to the naming: transliteration of `[Đăng ký HDDT]_Chọn gói`.
- **`DangKyToKhaiTuChoi`** — intentional addition to the naming: transliteration of `[Đăng ký]_Tờ khai_Từ chối`.
- **`GiaHanToKhaiThayDoiThongTin`** — intentional addition to the naming: transliteration of
  `[Gia hạn]_Tờ khai thay đổi thông tin`.
- **`ICThuHoTaiChinh`** — intentional addition to the naming: transliteration of `IC/thu hộ tài chính`.

Full transliteration list under **Name mapping** below.

---

## Index

| Path | What |
| --- | --- |
| `styles.css` | Global CSS entry point — `@import`s only. Link this one file. |
| `Flow Canvas.html` | The whole Figma page rebuilt 1:1 on a pannable canvas — every screen of both flows plus the status legends. |
| `tokens/fig-tokens.css` | All 706 Figma Variables + every theme mode (`:root[data-theme="dark"]`, `[data-mode="pos"]`, `mobile`, `compact`, `brand-1…3`, IC light/dark/elevated, App QL / App SM2). |
| `tokens/fonts.css` | Font stacks and the Google Fonts import. |
| `tokens/semantic.css` | `--fbo-*` aliases used by the cards and kits, plus default link colours. |
| `components/` | 190 components — the full extracted inventory (`.jsx` + `.d.ts`, `.prompt.md` on the 42 you'll reach for most). `components.card.html` is the Design System tab thumbnail. |
| `assets/icons/` | `icon-data.js` (71 glyphs), `FboIcon.jsx`, and the icon-set card. |
| `assets/images/` | The four bitmaps the design actually uses. |
| `guidelines/` | 16 foundation specimen cards (Colors, Type, Spacing, Brand). |
| `ui_kits/onboarding-webview/` | Ten-screen registration click-through. |
| `ui_kits/store-detail/` | Host-app entry screen that opens the webview. |
| `SKILL.md` | Agent-Skills front matter for use outside this project. |

### Component groups

- **Actions** — `AtomButton` (the product button, 120 variants), `ButtonBasic` (AntD, 1913),
  `Button`, `ButtonDock`, `ButtonText`, `ButtonSymbol`, `Button3`.
- **Text entry** — `Input`, `InputPassword`, `InputTextarea`, `InputNumberBasic`,
  `InputInputCaption`, `InputInputShowCount`, `InputInputPrePostTab`, `InputPrePostTab`,
  `InputOTP`, `OTPBasic`, `TextField`, `TextField2`, `SearchField`, `Prefix`, `TraCUMST`.
- **Selection** — `Checkbox`, `Checkbox2`, `Radio`, `Radio2`, `Radio4`, `RadioButton`,
  `RadioRadioButton`, `RadioGroup`, `SwitchBasic`, `Select`, `SelectSelectInput`, `SelectMenu`,
  `SelectMenuSelectMenuItem`, `SelectMultipleSelectionItem`, `ControlsTrailing`.
- **Pickers** — `DatePicker`, `DatePickerDatePickerInputOutlined`, `DatePickerMenu`,
  `DatePickerDatePickerMenuItem`, `DatePickerDatePickerPreset`, `TimePicker`,
  `TimePickerTimePickerInput`, `TimePickerMenu`, `TimePickerTimePickerMenuCell`, `Date`,
  `CalendarDate`, `Calendar`, `MiniCalendar`.
- **Range & rating** — `SliderBasic`, `SliderSliderRail`, `SliderSliderTrack`,
  `SliderSliderHandle`, `SliderSliderMark`, `Rate`, `RateRateStar`.
- **Forms** — `FormFormItemVertical`, `FormFormItemInline`, `FormFormLabelVertical`,
  `FormFormFormLabelHorizontal`, `FormLogin`.
- **Feedback** — `Alert`, `Tooltip`, `Tooltips`, `Status`, `StatusCKS`, `NgKCKSStatus`,
  `NgKDvStatus`, `Badge`, `Chip`, `ChipChiTrSau`, `Step`, `StepNumber`, `Process`, `Lightening`,
  `UploadListFile`, `UploadFileListItem`.
- **Chrome** — `Header`, `Header3`, `HeaderBG`, `HeaderSection`, `NavigationBar`,
  `StatusBarIPhone`, `StatusBarIPhone2`, `HomeIndicator`, `App`, `AppIcon`,
  `ComponentImageAppIcon`, `MaterialsModeOptions`, `BG1`–`BG4`, `Image`, `Placeholder`.
- **Product blocks** — `CardNgKCKS`, `NgKCKSList`, `DangKyHDDTChonGoi`, `TacVuCuaHang`, `DkHddtCks`,
  `ThanhToN`, `KThanhToN`, `HS`, `XacNhanGiaoDich`, `HoaHNg`, `IconThuHTI`, `IC4G`, `ICGame`,
  `ICTaiKhoanGame`, `ICTheCao`, `ICThuHoTaiChinh`, `ICTopUp1`, `ICTraSau`, `Demo`, `Prompt`, `LU2`.
- **Screens** — `NgKNhPTh`, `NgKThanhToN`, `NgKChuyNKho`, `NgKTKhai01`, `DangKyToKhaiTuChoi`,
  `NgKChDuyT`, `NgKThNhC`, `GiaHanToKhaiThayDoiThongTin`.
- **Icon symbols** — the `Icon*`, `Arrow*`, `Vuesax*`, `Check*`, `Close*`, `Filter`, `Remove`,
  `Xmark`, `SettingsGear`, `CartFull`, `DocumentCopy`, `Eye1`, `PaperClip`, `DataDownload`,
  `DeleteOutlined`, `Smile`, `MagnifyingGlass`, `BlankLine`, `Suitcase`, `IconWrapper` files.
  Prefer `FboIcon` for new work.

## Caveats

- Component names are the Figma layer names, transliterated: `NgKTKhai01` is
  `[Đăng ký]_Tờ khai 01`, `TacVuCuaHang` is `Tác vụ cửa hàng`, `KThanhToN` is `Kỳ thanh toán`.
  Read `.d.ts`/`.prompt.md` before guessing.
- The source contains several same-named component sets (four different `Button` sets, three
  `filter`, three `Remove`, four `Radio`). Only one of each name survives on the bundle namespace;
  the numeric suffixes (`Radio2`, `Radio4`, `Checkbox2`, `TextField2`, `Button3`) are the others.
- High-variant AntD sets (`Button / Basic`, `Select / Select Input`, `DatePicker Input`) have
  overlapping variant keys in the source, so a few extreme state combinations are unreachable.
- Some vector geometry (see Iconography) and a few `NOISE`/gradient effects did not decode from
  the binary and render as empty boxes.
- The file defines **no text styles and no effect styles** (0 of each), so there is no
  `fig-typography.css`; the type system is documented above and in the Type cards instead.

## Name mapping (transliterated Figma names)

These exports look invented but are 1:1 extractions — the Vietnamese layer names transliterate
to ASCII. Confirmed intentional, nothing renamed:

| Export | Figma component |
| --- | --- |
| `TacVuCuaHang` | `Tác vụ cửa hàng` |
| `DangKyHDDTChonGoi` | `[Đăng ký HDDT]_Chọn gói` |
| `DangKyToKhaiTuChoi` | `[Đăng ký]_Tờ khai_Từ chối` |
| `GiaHanToKhaiThayDoiThongTin` | `[Gia hạn]_Tờ khai thay đổi thông tin` |
| `ICThuHoTaiChinh` | `IC/thu hộ tài chính` |
| `NgKNhPTh` | `[Đăng ký]_Nhập thông tin` |
| `NgKThanhToN` | `[Đăng ký]_Thanh toán` |
| `NgKChuyNKho` | `[Đăng ký]_Chuyển khoản` |
| `NgKChDuyT` | `[Đăng ký]_Chờ duyệt` |
| `NgKThNhC` | `[Đăng ký]_Thành công` |
| `NgKCKSList` | `[Đăng ký CKS]_List` |
| `NgKCKSStatus` | `[Đăng ký CKS]_Status` |
| `NgKDvStatus` | `[Đăng ký dv]_Status` |
| `CardNgKCKS` | `Card đăng ký CKS` |
| `KThanhToN` | `Kỳ thanh toán` |
| `ThanhToN` | `Thanh toán` |
| `HS` | `Hồ sơ` |
| `HoaHNg` | `Hoa hồng` |
| `TraCUMST` | `Tra cứu MST` |
| `XacNhanGiaoDich` | `xac nhan giao dich` |
| `IconThuHTI` | `icon thu hộ tài chính` |
| `DkHddtCks` | `dk hddt cks` |

`OnboardingFlow` and `StoreDetail` are the two click-through shells listed under
**Intentional additions** above.

## Full component index (209)

Every exported component, alphabetically. Read each `.d.ts` for props.

`Alert` · `App` · `AppIcon` · `ArrowDown` · `ArrowLeft` · `ArrowRight` · `ArrowSmDown` · `ArrowSmLeft` · `ArrowSmRight` · `ArrowSmRight2` · `ArrowSmUp` · `ArrowSmUp2` · `AtomButton` · `BG1` · `BG2` · `BG3` · `BG4` · `Badge` · `BlankLine` · `Button` · `Button3` · `ButtonBasic` · `ButtonDock` · `ButtonSymbol` · `ButtonText` · `CInfo` · `CWarning` · `Calendar` · `CalendarDate` · `CardNgKCKS` · `CartFull` · `Check` · `CheckCircle` · `Checkbox` · `Checkbox2` · `Chip` · `ChipChiTrSau` · `Close` · `CloseCircle` · `ComponentImageAppIcon` · `ControlsTrailing` · `DCheck` · `DataDownload` · `Date` · `DatePicker` · `DatePickerDatePickerInputOutlined` · `DatePickerDatePickerMenuItem` · `DatePickerDatePickerPreset` · `DatePickerMenu` · `DeleteOutlined` · `Demo` · `DkHddtCks` · `DocumentCopy` · `ExclamationCircle` · `Eye1` · `FboIcon` · `Filter` · `FormFormFormLabelHorizontal` · `FormFormItemInline` · `FormFormItemVertical` · `FormFormLabelVertical` · `FormLogin` · `GiaHanToKhaiThayDoiThongTin` · `HS` · `Header` · `Header3` · `HeaderBG` · `HeaderSection` · `HoaHNg` · `HomeIndicator` · `IC4G` · `ICGame` · `ICTaiKhoanGame` · `ICTheCao` · `ICThuHoTaiChinh` · `ICTopUp1` · `ICTraSau` · `IDeleteLine` · `Icon` · `Icon2` · `IconCalendarOutlined` · `IconCheckCircleFilled` · `IconCheckOutlined` · `IconClockCircleOutlined` · `IconCloseCircleFilled` · `IconCloseOutlined` · `IconDoubleLeftOutlined` · `IconDoubleRightOutlined` · `IconDownOutlined` · `IconExclamationCircleFilled` · `IconEyeInvisibleOutlined` · `IconEyeOutlined` · `IconInfoCircleFilled` · `IconInfoCircleOutlined` · `IconLeftOutlined` · `IconLoadingOutlined` · `IconQuestionCircleOutlined` · `IconRightOutlined` · `IconSearchOutlined` · `IconSettingOutlined` · `IconStarFilled` · `IconSwapRightOutlined` · `IconThuHTI` · `IconUpOutlined` · `IconUserOutlined` · `IconWrapper` · `Image` · `Input` · `InputInputCaption` · `InputInputPrePostTab` · `InputInputShowCount` · `InputNumberBasic` · `InputOTP` · `InputPassword` · `InputPrePostTab` · `InputTextarea` · `KThanhToN` · `LU2` · `Lightening` · `MagnifyingGlass` · `MaterialsModeOptions` · `MiniCalendar` · `NavigationBar` · `NgKCKSList` · `NgKCKSStatus` · `NgKChDuyT` · `NgKChuyNKho` · `NgKDvStatus` · `DangKyHDDTChonGoi` · `NgKNhPTh` · `NgKTKhai01` · `DangKyToKhaiTuChoi` · `NgKThNhC` · `NgKThanhToN` · `OTPBasic` · `OnboardingFlow` · `PaperClip` · `PaymentMethodIcon` · `Placeholder` · `Prefix` · `Process` · `Prompt` · `Radio` · `Radio2` · `Radio4` · `RadioButton` · `RadioGroup` · `RadioRadioButton` · `Rate` · `RateRateStar` · `Remove` · `SearchField` · `Select` · `SelectMenu` · `SelectMenuSelectMenuItem` · `SelectMultipleSelectionItem` · `SelectSelectInput` · `SettingsGear` · `SliderBasic` · `SliderSliderHandle` · `SliderSliderMark` · `SliderSliderRail` · `SliderSliderTrack` · `Smile` · `Status` · `StatusBarIPhone` · `StatusBarIPhone2` · `StatusCKS` · `Step` · `StepNumber` · `StoreDetail` · `Suitcase` · `SwitchBasic` · `TacVuCuaHang` · `Text` · `Text2` · `TextField` · `TextField2` · `ThanhToN` · `TimePicker` · `TimePickerMenu` · `TimePickerTimePickerInput` · `TimePickerTimePickerMenuCell` · `Tooltip` · `Tooltips` · `TraCUMST` · `UploadDragAndDrop` · `UploadFileListItem` · `UploadListFile` · `VuesaxBoldCloseCircle` · `VuesaxBoldConvertCard` · `VuesaxBoldTag2` · `VuesaxBulkDocumentText` · `VuesaxLinearClipboardTick` · `VuesaxLinearDocumentText` · `VuesaxLinearSearchNormal` · `XacNhanGiaoDich` · `Xmark` · `ArrowSmDown2` · `ArrowSmLeft2` · `EntryPoint` · `ListMCNgKCKS` · `LuNgGiaHN` · `LuNgNgKM` · `Remove2` · `StatusCKSMerchantOLD` · `StatusCKSSMNEW` · `VuesaxBulkCloseCircle` · `VuesaxLinearAddCircle`
