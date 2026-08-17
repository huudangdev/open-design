/* Widget dùng chung cho các màn artifact — tách từ board (screens-as-artifacts). */
(function () {
const W = window.ODWidgets = {};
const NS = window.OnboardingCKSHTDesignSystem_fe2992 || {};


const FLT_CAL_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="16" rx="3" stroke="currentColor" stroke-width="1.8"/><path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
function buildFilterSheet(groups, presetCount) {
  let sheet = '<div class="flt-sheet" data-od-id="filter-sheet"><div class="flt-grab"></div>' +
    '<div class="flt-head"><h4>Bộ lọc</h4><button class="flt-close" title="Đóng">✕</button></div>' +
    '<div class="flt-body">' +
    '<div class="flt-group" data-group="dateRange"><h5>Khoảng thời gian <span style="color:#9ca3af">· theo Ngày cập nhật</span></h5>' +
      '<div class="flt-dates">' +
        '<div class="flt-date"><span>Từ ngày</span><div class="flt-date-box">' + FLT_CAL_SVG + '01/06/2026</div></div>' +
        '<div class="flt-date"><span>Đến ngày</span><div class="flt-date-box">' + FLT_CAL_SVG + '10/06/2026</div></div>' +
      '</div></div>';
  groups.forEach(g => {
    const onCount = g.states.filter(s => s.on).length;
    sheet += '<div class="flt-group" data-group="' + g.key + '"><h5>' + g.title + ' <span class="flt-cnt">' + (onCount ? '· ' + onCount + ' đã chọn' : '') + '</span></h5><div class="flt-chips">' +
      g.states.map(s => '<button class="flt-chip' + (s.on ? ' on' : '') + '" data-enum="' + s.enum + '">' + s.label + '</button>').join('') +
      '</div></div>';
  });
  sheet += '</div><div class="flt-foot">' +
    '<button class="flt-reset">Đặt lại</button>' +
    '<button class="flt-apply">Áp dụng (' + presetCount + ')</button>' +
    '</div></div>';
  return sheet;
}
function wireFilterSheet(root) {
  const applyBtn = root.querySelector('.flt-apply');
  const syncCount = () => {
    const n = root.querySelectorAll('.flt-chip.on').length;
    applyBtn.textContent = n ? 'Áp dụng (' + n + ')' : 'Áp dụng';
    root.querySelectorAll('.flt-group').forEach(grp => {
      const cnt = grp.querySelector('.flt-cnt');
      if (!cnt) return;
      const gn = grp.querySelectorAll('.flt-chip.on').length;
      cnt.textContent = gn ? '· ' + gn + ' đã chọn' : '';
    });
  };
  root.addEventListener('click', e => {
    const chip = e.target.closest('.flt-chip');
    if (chip) { chip.classList.toggle('on'); syncCount(); return; }
    if (e.target.closest('.flt-reset')) {
      root.querySelectorAll('.flt-chip.on').forEach(c => c.classList.remove('on'));
      syncCount();
    }
  });
}

W.buildFilterSheet = buildFilterSheet;
W.wireFilterSheet = wireFilterSheet;
  const AMBER  = { bg: '#FEF3C7', fg: '#B45309', name: 'Amber — chờ xử lý' };
  const ORANGE = { bg: '#FFEDD5', fg: '#C2410C', name: 'Cam — cần điều chỉnh' };
  const BLUE   = { bg: '#E6F4FF', fg: '#1677FF', name: 'Xanh dương — đang xử lý' };
  const GREEN  = { bg: '#DCFCE7', fg: '#16A34A', name: 'Xanh lá — hoàn tất' };
  const RED    = { bg: '#FEE2E2', fg: '#DC2626', name: 'Đỏ — từ chối' };

  const GROUPS = [
    { key: 'ticketStatus', title: 'Trạng thái phiếu đăng ký', states: [
      { label: 'Chờ xử lý',                enum: 'cho_xu_ly',                 c: AMBER, on: true },
      { label: 'Chờ đối tác xử lý',        enum: 'cho_doi_tac_xu_ly',         c: AMBER },
      { label: 'Đối tác điều chỉnh hồ sơ', enum: 'doi_tac_dieu_chinh_ho_so',  c: ORANGE },
      { label: 'Đối tác đã duyệt hồ sơ',   enum: 'doi_tac_da_duyet_ho_so',    c: BLUE },
      { label: 'Đã kích hoạt CKS',         enum: 'da_kich_hoat_cks',          c: BLUE },
      { label: 'Chờ CQT xử lý',            enum: 'cho_cqt_xu_ly',             c: AMBER },
      { label: 'Thành công',               enum: 'thanh_cong',                c: GREEN },
      { label: 'Từ chối',                  enum: 'tu_choi',                   c: RED }
    ] },
    { key: 'docStatus', title: 'Trạng thái hồ sơ', states: [
      { label: 'Điều chỉnh hồ sơ',   enum: 'dieu_chinh_ho_so',   c: ORANGE },
      { label: 'Chờ kiểm tra hồ sơ', enum: 'cho_kiem_tra_ho_so', c: AMBER },
      { label: 'Đã duyệt hồ sơ',     enum: 'da_duyet_ho_so',     c: GREEN, on: true }
    ] },
    { key: 'declStatus', title: 'Trạng thái tờ khai', states: [
      { label: 'CQT đang xử lý',  enum: 'cqt_dang_xu_ly',  c: BLUE },
      { label: 'Điều chỉnh',      enum: 'dieu_chinh',      c: ORANGE },
      { label: 'Hồ sơ hoàn tất',  enum: 'ho_so_hoan_tat',  c: GREEN },
      { label: 'Từ chối',         enum: 'tu_choi',         c: RED }
    ] }
  ];


W.DSYC_GROUPS = GROUPS;
const QLDH_GROUPS = [
  { key: 'orderStatus', title: 'Trạng thái đơn hàng', states: [
    { label: 'Đợi thanh toán',       enum: 'doi_thanh_toan' },
    { label: 'Đang xử lý',           enum: 'dang_xu_ly', on: true },
    { label: 'Hoàn thành một phần',  enum: 'hoan_thanh_mot_phan' },
    { label: 'Đợi hoàn tiền',        enum: 'doi_hoan_tien' }
  ] },
  { key: 'payStatus', title: 'Trạng thái thanh toán', states: [
    { label: 'Chưa thanh toán',           enum: 'chua_thanh_toan' },
    { label: 'Đã thanh toán',             enum: 'da_thanh_toan', on: true },
    { label: 'Đợi hoàn tiền',             enum: 'doi_hoan_tien' },
    { label: 'Đợi hoàn tiền một phần',    enum: 'doi_hoan_tien_mot_phan' },
    { label: 'Đã hoàn tiền',              enum: 'da_hoan_tien' },
    { label: 'Đã hoàn tiền một phần',     enum: 'da_hoan_tien_mot_phan' },
    { label: 'Thanh toán thất bại',       enum: 'thanh_toan_that_bai' }
  ] }
];
W.QLDH_GROUPS = QLDH_GROUPS;
W.renderSpecPanel = function (root) {
  const host = root;
  const wrap = document.createElement('div');
  wrap.className = 'fltspec';
  wrap.setAttribute('data-od-id', 'filter-spec');

  const sheet = buildFilterSheet(GROUPS, 2);
  

  const rows = GROUPS.map(g => g.states.map((s, si) =>
    '<tr>' +
    (si === 0 ? '<td rowspan="' + g.states.length + '" style="font-weight:600;color:#374151">' + g.title + '<br><code>' + g.key + '</code></td>' : '') +
    '<td>' + s.label + '</td>' +
    '<td><span class="flt-badge" style="background:' + s.c.bg + ';color:' + s.c.fg + '">' + s.label + '</span></td>' +
    '<td><code>' + s.enum + '</code></td>' +
    '<td style="white-space:nowrap;color:#6b7280">' + s.c.bg + ' / ' + s.c.fg + '</td>' +
    '</tr>').join('')).join('');

  const spec =
    '<div class="flt-spec">' +
      '<h3 data-od-id="filter-spec-title">Bộ lọc — Danh sách yêu cầu đăng ký · spec cho dev</h3>' +
      '<div class="sub">Bottom sheet mở từ icon phễu trên header màn <b>Danh sách yêu cầu đăng ký</b> (backdrop đen 40%, sheet cao tối đa 85%, cuộn dọc phần nhóm). Mock bên trái bấm thử được.</div>' +
      '<ul class="flt-rules">' +
        '<li><b>Multi-select:</b> trong một nhóm các trạng thái là <b>OR</b>; giữa 3 nhóm kết hợp <b>AND</b>.</li>' +
        '<li><b>Đặt lại</b> xóa toàn bộ lựa chọn (không đóng sheet); <b>Áp dụng (n)</b> đóng sheet và gọi API — n = tổng trạng thái đang chọn, n = 0 hiển thị "Áp dụng".</li>' +
        '<li>Sau khi áp dụng, icon phễu trên header hiển thị <b>badge n</b>; mở lại sheet giữ nguyên lựa chọn đã áp dụng.</li>' +
        '<li>Đóng sheet bằng ✕ / chạm backdrop / kéo grabber xuống — hủy thay đổi chưa áp dụng.</li>' +
        '<li>Kết quả rỗng → empty state "Không có yêu cầu phù hợp bộ lọc" + nút <b>Xóa bộ lọc</b>.</li>' +
        '<li><b>Khoảng thời gian:</b> lọc theo Ngày cập nhật, gồm Từ ngày / Đến ngày (dd/mm/yyyy, mở date picker), ràng buộc Từ ≤ Đến; mặc định 30 ngày gần nhất; <b>không</b> tính vào n của nút Áp dụng.</li>' +
        '<li>Query mẫu: <code>GET /api/ngk-cks?ticketStatus=cho_xu_ly,tu_choi&amp;docStatus=da_duyet_ho_so&amp;declStatus=&amp;from=2026-06-01&amp;to=2026-06-10</code></li>' +
      '</ul>' +
      '<table class="flt-table" data-od-id="filter-status-table">' +
        '<tr><th>Nhóm</th><th>Trạng thái</th><th>Chip hiển thị trong list</th><th>Enum key</th><th>Màu bg / chữ</th></tr>' +
        rows +
      '</table>' +
    '</div>';

  wrap.innerHTML = sheet + spec;
  host.appendChild(wrap);

  wireFilterSheet(wrap);
};
W.renderFilterOnList = function (root, compName, sheetHtml) {
  const host = root;
  const mount = document.createElement('div');
  mount.style.cssText = 'position:absolute;left:0;top:0;width:390px;height:1324px';
  host.appendChild(mount);
  if (NS[compName] && window.React && window.ReactDOM) {
    try { ReactDOM.createRoot(mount).render(React.createElement(NS[compName])); } catch (e) {}
  }
  const ov = document.createElement('div');
  ov.className = 'flt-overlay';
  host.appendChild(ov);
  const holder = document.createElement('div');
  holder.innerHTML = sheetHtml.replace('class="flt-sheet"', 'class="flt-sheet docked"');
  const sheetEl = holder.firstElementChild;
  host.appendChild(sheetEl);
  wireFilterSheet(sheetEl);
};
W.renderResultDSYC = function (root) {
  const host = root;
  const FUNNEL = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><path d="M4 5h16l-6.2 7.2V19l-3.6-1.8v-5L4 5z" stroke="#212121" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  const DOC =
    '<div style="position:relative;width:24px;height:24px">' +
      '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" style="position:absolute;left:2px;top:2px;color:#1677ff"><path d="M 20 8 L 20 13 C 20 18 18 20 13 20 L 7 20 C 2 20 0 18 0 13 L 0 7 C 0 2 2 0 7 0 L 12 0 Z" fill="currentColor" fill-rule="evenodd"/></svg>' +
      '<svg width="8" height="8" viewBox="0 0 8 8" fill="none" style="position:absolute;left:14px;top:2px;color:#1677ff"><path d="M 8 8 L 4 8 C 1 8 0 7 0 4 L 0 0 L 8 8 Z" fill="currentColor" fill-rule="evenodd"/></svg>' +
      '<div style="position:absolute;left:7px;top:13px;width:6px;height:1.5px;border-radius:1px;background:#fff"></div>' +
      '<div style="position:absolute;left:7px;top:17px;width:4px;height:1.5px;border-radius:1px;background:#fff"></div>' +
    '</div>';
  const CHEVRON = '<svg width="12" height="7" viewBox="0 0 12 7" fill="none" style="flex-shrink:0"><path d="M1 1l5 5 5-5" stroke="#212121" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const card = (loaiPhieu) =>
    '<div class="fm-card">' +
      '<div class="hd"><div class="fm-ic">' + DOC + '</div>' +
      '<div class="nm"><b>Cô Ba Lagi</b><span>CN0422239</span></div>' +
      '<span class="fm-stt">Chờ xử lý</span></div>' +
      '<div class="fm-row"><span class="k">Địa chỉ</span><span class="v">34 Hoàng Việt, P4, Tân Bình, HCM</span></div>' +
      '<div class="fm-row"><span class="k">Email</span><span class="v">cohoa@hotmail.com</span></div>' +
      '<div class="fm-row"><span class="k">Số điện thoại</span><span class="v">0214803264</span></div>' +
      '<div class="fm-row"><span class="k">Nguồn tạo</span><span class="v">DMS</span></div>' +
      '<div class="fm-row"><span class="k">Ngày cập nhật</span><span class="v">08/08/2025 - 13:33</span></div>' +
      '<div class="fm-row"><span class="k">Người cập nhật</span><span class="v">07563084826</span></div>' +
      '<div class="fm-row"><span class="k">Loại phiếu</span><span class="v">' + loaiPhieu + '</span></div>' +
      '<div class="fm-row"><span class="k">Trạng thái hồ sơ</span><span class="v" style="color:#16A34A">Đã duyệt hồ sơ</span></div>' +
      '<div class="fm-foot"><span>Chi tiết trạng thái yêu cầu</span>' + CHEVRON + '</div>' +
    '</div>';
  const wrap = document.createElement('div');
  wrap.className = 'fm';
  wrap.setAttribute('data-od-id', 'filter-result-screen');
  wrap.innerHTML =
    '<div class="fm-status"><span>9:41</span><span>▮▮ ᯤ ▉</span></div>' +
    '<div class="fm-head"><span style="font-size:20px;color:#212121">‹</span>' +
      '<span class="t">Đăng ký HĐĐT &amp; CKS</span>' +
      '<div class="fm-funnel">' + FUNNEL + '<span class="fbadge">2</span></div></div>' +
    '<div class="fm-search">⌕ Tìm kiếm theo mã, tên, số điện thoại cửa hàng</div>' +
    '<div class="fm-sec">Danh sách yêu cầu đăng ký</div>' +
    '<div class="fm-chipbar">' +
      '<span class="fm-fchip">Chờ xử lý <span class="x">✕</span></span>' +
      '<span class="fm-fchip">Đã duyệt hồ sơ <span class="x">✕</span></span>' +
      '<span class="fm-clear">Xóa tất cả</span></div>' +
    '<div class="fm-count">Tìm thấy <b>2</b> yêu cầu phù hợp bộ lọc</div>' +
    '<div class="fm-body">' + card('Gia hạn CKS') + card('Mua thêm HĐĐT') + '</div>';
  host.appendChild(wrap);
};
W.renderResultQLDH = function (root) {
  const host = root;
  const FUNNEL = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><path d="M4 5h16l-6.2 7.2V19l-3.6-1.8v-5L4 5z" stroke="#212121" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  const DOC = '<div style="position:relative;width:24px;height:24px">' +
    '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" style="position:absolute;left:2px;top:2px;color:#1677ff"><path d="M 20 8 L 20 13 C 20 18 18 20 13 20 L 7 20 C 2 20 0 18 0 13 L 0 7 C 0 2 2 0 7 0 L 12 0 Z" fill="currentColor" fill-rule="evenodd"/></svg>' +
    '<svg width="8" height="8" viewBox="0 0 8 8" fill="none" style="position:absolute;left:14px;top:2px;color:#1677ff"><path d="M 8 8 L 4 8 C 1 8 0 7 0 4 L 0 0 L 8 8 Z" fill="currentColor" fill-rule="evenodd"/></svg>' +
    '<div style="position:absolute;left:7px;top:13px;width:6px;height:1.5px;border-radius:1px;background:#fff"></div>' +
    '<div style="position:absolute;left:7px;top:17px;width:4px;height:1.5px;border-radius:1px;background:#fff"></div></div>';
  const qcard = () =>
    '<div class="fm-card">' +
      '<div class="hd"><div class="fm-ic">' + DOC + '</div>' +
      '<div class="nm"><b>Hùng Huế</b><span>CN0637535</span></div>' +
      '<span class="fm-stt" style="color:rgb(13,136,203)">Đang xử lý</span></div>' +
      '<div class="fm-row"><span class="k">Địa chỉ</span><span class="v">Xóm Trung Xuân, xã Nghĩa Trung, huyện Nghĩa Đàn, tỉnh Nghệ An</span></div>' +
      '<div class="fm-row"><span class="k">Email</span><span class="v"></span></div>' +
      '<div class="fm-row"><span class="k">Số điện thoại</span><span class="v">0320009559</span></div>' +
      '<div class="fm-row"><span class="k">Mã đơn hàng</span><span class="v">SM1006260010</span></div>' +
      '<div class="fm-row"><span class="k">Nguồn tạo</span><span class="v">SALESMAN</span></div>' +
      '<div class="fm-row"><span class="k">Người tạo</span><span class="v">0909090909</span></div>' +
      '<div class="fm-row"><span class="k">Ngày cập nhật</span><span class="v">10:54 - 10/06/2026</span></div>' +
      '<div class="fm-row"><span class="k">Trạng thái thanh toán</span><span class="v" style="color:#16A34A">Đã thanh toán</span></div>' +
      '<div style="height:1px;background:#eef0f2;margin:6px 12px 2px"></div>' +
      '<div class="fm-row" style="padding-bottom:10px"><span class="k">Giá trị đơn hàng</span><span class="v" style="font-weight:700;font-size:16px">3,000đ</span></div>' +
    '</div>';
  const wrap = document.createElement('div');
  wrap.className = 'fm';
  wrap.setAttribute('data-od-id', 'qldh-filter-result-screen');
  wrap.innerHTML =
    '<div class="fm-status"><span>9:41</span><span>▮▮ ᯤ ▉</span></div>' +
    '<div class="fm-head"><span style="font-size:20px;color:#212121">‹</span>' +
      '<span class="t">Quản lý đơn hàng</span>' +
      '<div class="fm-funnel">' + FUNNEL + '<span class="fbadge">2</span></div></div>' +
    '<div class="fm-search">⌕ Tìm kiếm theo mã, tên, số điện thoại cửa hàng</div>' +
    '<div class="fm-sec">Danh sách đơn hàng</div>' +
    '<div class="fm-chipbar">' +
      '<span class="fm-fchip">Đang xử lý <span class="x">✕</span></span>' +
      '<span class="fm-fchip">Đã thanh toán <span class="x">✕</span></span>' +
      '<span class="fm-clear">Xóa tất cả</span></div>' +
    '<div class="fm-count">Tìm thấy <b>2</b> đơn hàng phù hợp bộ lọc</div>' +
    '<div class="fm-body">' + qcard() + qcard() + '</div>' +
    '<div class="fm-cta"><div class="btn">Đăng ký mới</div></div>';
  host.appendChild(wrap);
};
/* ═══ 4d · Components Library Rendering ══════════════════════════════ */
const NS_NAME = 'OnboardingCKSHTDesignSystem_fe2992';
const COMPONENT_USAGE = [
  { sec: 'Component lõi — dùng xuyên suốt các luồng', note: 'Điều hướng bước, form, thẻ gói, thẻ ticket, trạng thái',
    comps: ['Step','StepNumber','Process','Lightening','CardNgKCKS','StatusCKS','Status','Alert','TextField','TextField2','AtomButton','Button','Checkbox','RadioButton','InputOTP','OTPBasic'], icons: [] },
  { sec: 'Entry point',
    comps: ['NgKCKSList','NgKCKSListEmpty','QuanLyDonHang','QuanLyDonHangEmpty','CardNgKCKS','NgKCKSStatus','NgKDvStatus','TacVuCuaHang','DkHddtCks','Demo','StatusBarIPhone2'],
    icons: ['ArrowLeft','ArrowSmDown','ArrowSmLeft','ArrowSmUp2','VuesaxBulkDocumentText','VuesaxLinearDocumentText'] },
  { sec: 'List MC đăng ký CKS & HDDT',
    comps: ['StatusCKS','AtomButton','StatusBarIPhone2'],
    icons: ['ArrowSmLeft','IconWrapper','VuesaxLinearDocumentText'] },
  { sec: '[Status CKS]_SM (NEW)',
    comps: ['Status'], icons: ['VuesaxLinearClipboardTick'] },
  { sec: '[Status CKS]_Merchant (OLD)',
    comps: [], icons: [], note: 'Markup tự chứa — không phụ thuộc component ngoài' },
  { sec: 'Luồng đăng ký mới',
    comps: ['Step','StepNumber','Process','Lightening','DangKyHDDTChonGoi','TextField','TextField2','AtomButton','Button','ButtonBasic','Checkbox','Radio2','Radio4','RadioButton','InputOTP','OTPBasic','Alert','CalendarDate','Image','DataDownload','HS','LU2','ThanhToN','TraCUMST'],
    icons: ['ArrowSmDown2','ArrowSmLeft','ArrowSmLeft2','ArrowSmRight','ArrowSmRight2','ArrowSmUp','CWarning','Check','CheckCircle','CloseCircle','DCheck','DeleteOutlined','DocumentCopy','ExclamationCircle','Eye1','IDeleteLine','Icon','IconCheckCircleFilled','IconCloseCircleFilled','IconCloseOutlined','IconExclamationCircleFilled','IconEyeInvisibleOutlined','IconInfoCircleFilled','IconSearchOutlined','IconWrapper','PaperClip','PaymentMethodIcon','Smile','VuesaxBoldConvertCard','VuesaxBulkCloseCircle','VuesaxLinearAddCircle'] },
  { sec: 'Luồng gia hạn',
    comps: ['Step','StepNumber','TextField','TextField2','AtomButton','Button','Checkbox','InputOTP','OTPBasic','CalendarDate','Image','DataDownload','HS'],
    icons: ['ArrowSmLeft','ArrowSmRight','ArrowSmRight2','ArrowSmUp','CheckCircle','CloseCircle','DCheck','DeleteOutlined','ExclamationCircle','Eye1','IDeleteLine','IconCheckCircleFilled','IconCloseCircleFilled','IconEyeInvisibleOutlined','IconInfoCircleFilled','IconWrapper','PaperClip','VuesaxBulkCloseCircle','VuesaxLinearAddCircle'] }
];

const SAMPLE_PROPS = {
  Step: { text1: '1', text2: 'Chọn gói', mode: 'active' },
  StepNumber: { text1: '3' },
  Process: {},
  Lightening: { name: true, text1: 'Combo HĐĐT & CKS - 1 năm', text2: '3,234,000đ', option: '3', stage: 'on' },
  CardNgKCKS: {}, StatusCKS: {}, Status: {}, Alert: {},
  TextField: {}, TextField2: {}, AtomButton: {}, Button: {},
  Checkbox: {}, RadioButton: {}, InputOTP: {}, OTPBasic: {}
};
const CORE_COMPONENTS = Object.keys(SAMPLE_PROPS);

function parseComponentSource(fn) {
  const src = fn.toString();
  const props = [...new Set([...src.matchAll(/props\.([A-Za-z_$][\w$]*)/g)].map(m => m[1]))].filter(p => p !== 'children');
  const defaults = {};
  [...src.matchAll(/props\.([\w$]+) \?\? ("(?:[^"\\]|\\.)*"|true|false|-?\d+(?:\.\d+)?)/g)]
    .forEach(m => { if (!(m[1] in defaults)) defaults[m[1]] = m[2]; });
  const variants = [...new Set([...src.matchAll(/"([\w]+=[^"]+)"/g)].map(m => m[1]))]
    .filter(v => props.includes(v.split('=')[0]));
  return { props, defaults, variants };
}

function htmlEsc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

function mountPreview(stageEl, name, boxW, boxH) {
  const C = NS[name];
  if (!C || !window.React || !window.ReactDOM) { stageEl.textContent = 'Không render được ' + name; return; }
  const mnt = document.createElement('div');
  mnt.className = 'mnt';
  stageEl.appendChild(mnt);
  try { ReactDOM.createRoot(mnt).render(React.createElement(C, SAMPLE_PROPS[name] || {})); } catch (e) {}
  setTimeout(() => {
    const w = Math.max(mnt.offsetWidth, 1), h = Math.max(mnt.offsetHeight, 1);
    mnt.style.transform = 'scale(' + Math.min(1, (boxW - 24) / w, (boxH - 24) / h) + ')';
  }, 80);
}

function usageSnippet(name) {
  const info = NS[name] ? parseComponentSource(NS[name]) : { defaults: {} };
  let obj = SAMPLE_PROPS[name] && Object.keys(SAMPLE_PROPS[name]).length ? SAMPLE_PROPS[name] : null;
  if (!obj) {
    obj = {};
    Object.entries(info.defaults).slice(0, 4).forEach(([k, v]) => { try { obj[k] = JSON.parse(v); } catch (e) { obj[k] = v; } });
  }
  return 'const NS = window.' + NS_NAME + ';\nReactDOM.createRoot(el).render(\n  React.createElement(NS.' + name + ', ' + JSON.stringify(obj, null, 2) + ')\n);';
}

const compPop = document.createElement('div');
compPop.className = 'comp-popover';
compPop.setAttribute('data-od-id', 'component-popover');
document.body.appendChild(compPop);
compPop.addEventListener('mousedown', e => e.stopPropagation());
compPop.addEventListener('click', e => e.stopPropagation());
let compPopOpen = false;

function openComponentPopover(name, x, y) {
  const C = NS[name];
  const info = C ? parseComponentSource(C) : null;
  let rows = '';
  if (info) info.props.forEach(p => {
    rows += '<tr><td>' + p + '</td><td>' + (p in info.defaults ? htmlEsc(info.defaults[p]) : '—') + '</td></tr>';
  });
  const snippet = usageSnippet(name);
  compPop.innerHTML =
    '<div class="pop-head"><div style="display:flex;align-items:center;gap:8px"><span class="ah-logo" style="padding:2px 6px;font-size:10px">FV</span><h4>' + name + '</h4></div><button class="pop-close" id="pop-close" title="Đóng (Esc)">✕</button></div>' +
    '<div class="pop-body">' +
      '<div class="pop-label">Preview</div><div class="pop-stage" id="pop-stage"></div>' +
      '<div class="pop-label">Thuộc tính — đọc trực tiếp từ mã nguồn component</div>' +
      (rows ? '<table><tr><th>Prop</th><th>Giá trị mặc định</th></tr>' + rows + '</table>'
            : '<div class="sub">Component không nhận prop (markup tĩnh).</div>') +
      (info && info.variants.length ? '<div class="pop-label">Variants</div><pre>' + htmlEsc(info.variants.join('\n')) + '</pre>' : '') +
      '<div class="pop-label">Code sử dụng</div><pre>' + htmlEsc(snippet) + '</pre>' +
      '<div class="pop-actions"><button class="pop-btn" id="pop-copy-code">Copy code</button>' +
      '<button class="pop-btn ghost" id="pop-copy-name">Copy ' + 'NS.' + name + '</button></div>' +
    '</div>';
  compPop.classList.add('open');
  compPopOpen = true;
  const vw = window.innerWidth, vh = window.innerHeight;
  compPop.style.left = Math.max(12, Math.min(x + 16, vw - 584)) + 'px';
  compPop.style.top = Math.max(56, Math.min(y - 40, vh - Math.min(vh * 0.8, 720) - 16)) + 'px';
  mountPreview(compPop.querySelector('#pop-stage'), name, 520, 190);
  compPop.querySelector('#pop-close').addEventListener('click', closeComponentPopover);
  const copyIt = (txt, btn) => {
    const done = () => { const o = btn.textContent; btn.textContent = 'Đã copy'; setTimeout(() => { btn.textContent = o; }, 900); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, done); else done();
  };
  compPop.querySelector('#pop-copy-code').addEventListener('click', e => copyIt(snippet, e.target));
  compPop.querySelector('#pop-copy-name').addEventListener('click', e => copyIt(NS_NAME + '.' + name, e.target));
}

function closeComponentPopover() { compPop.classList.remove('open'); compPopOpen = false; compPop.innerHTML = ''; }
window.addEventListener('mousedown', e => { if (compPopOpen && !compPop.contains(e.target)) closeComponentPopover(); });

W.renderComponentsLib = function (root) {
  const host = root;
  const wrap = document.createElement('div');
  wrap.className = 'complib';
  let html = '<div class="toprow"><div><h2 data-od-id="complib-title">Components đã sử dụng</h2>' +
    '<div class="sub">Preview render trực tiếp từ design system bundle. Bấm một component (tile hoặc chip) để mở popover thuộc tính + code trích xuất.</div></div>' +
    '<div class="devbox" data-od-id="complib-dev-note">File: _ds/onboarding-cks-h-t-design-system-fe299226-f0a2-4bae-920b-7595c15ca406/_ds_bundle.js\n' +
    'Namespace: window.' + NS_NAME + '  ·  React 18.3.1 UMD\n' +
    'const NS = window.' + NS_NAME + ';\n' +
    'ReactDOM.createRoot(el).render(React.createElement(NS.Step, { text1: "1", text2: "Chọn gói", mode: "active" }));</div></div>';
  html += '<div class="group" data-od-id="complib-core"><h3>Component lõi — preview trực tiếp <span class="cnt">· ' + CORE_COMPONENTS.length + ' component</span></h3>' +
    '<div class="comp-tiles">' + CORE_COMPONENTS.map(c =>
      '<div class="comp-tile" data-name="' + c + '" title="Xem thuộc tính & code"><div class="stage"></div><div class="tname">' + c + '</div></div>').join('') +
    '</div></div>';
  html += '<div class="sections">';
  COMPONENT_USAGE.forEach((g, gi) => {
    if (gi === 0) return;
    const total = g.comps.length + g.icons.length;
    html += '<div class="group" data-od-id="complib-group-' + gi + '"><h3>' + g.sec +
      (total ? ' <span class="cnt">· ' + total + ' component' + '</span>' : '') + '</h3>';
    if (g.note) html += '<div class="sub">' + g.note + '</div>';
    if (g.comps.length) html += '<div class="chips">' + g.comps.map(c =>
      '<button class="comp-chip" data-name="' + c + '" title="Xem thuộc tính & code">' + c + '</button>').join('') + '</div>';
    if (g.icons.length) html += '<div class="icons"><b>Icons:</b> ' + g.icons.join(' · ') + '</div>';
    html += '</div>';
  });
  html += '</div>';
  wrap.innerHTML = html;
  host.appendChild(wrap);

  wrap.querySelectorAll('.comp-tile').forEach(tile => {
    const stage = tile.querySelector('.stage');
    mountPreview(stage, tile.dataset.name, stage.clientWidth || 500, 120);
  });

  host.addEventListener('click', e => {
    const t = e.target.closest ? e.target.closest('.comp-chip, .comp-tile') : null;
    if (!t) return;
    e.stopPropagation();
    openComponentPopover(t.dataset.name, e.clientX, e.clientY);
  });
};

})();