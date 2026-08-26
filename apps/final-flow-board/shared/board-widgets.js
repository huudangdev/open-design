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
W.openOrderDetail = function (orderId) {
  if (window.parent && window.parent.__ODBoard && window.parent.__ODBoard.selectAndFocus) {
    window.parent.__ODBoard.selectAndFocus('chi-tiet-don-hang');
  } else {
    window.location.href = 'chi-tiet-don-hang.html';
  }
};

W.backToList = function () {
  if (window.parent && window.parent.__ODBoard && window.parent.__ODBoard.selectAndFocus) {
    window.parent.__ODBoard.selectAndFocus('qldh');
  } else {
    window.location.href = 'qldh.html';
  }
};

W.renderResultQLDH = function (root) {
  const host = root;
  const FUNNEL = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><path d="M4 5h16l-6.2 7.2V19l-3.6-1.8v-5L4 5z" stroke="#212121" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  const DOC = '<div style="position:relative;width:24px;height:24px">' +
    '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" style="position:absolute;left:2px;top:2px;color:#1677ff"><path d="M 20 8 L 20 13 C 20 18 18 20 13 20 L 7 20 C 2 20 0 18 0 13 L 0 7 C 0 2 2 0 7 0 L 12 0 Z" fill="currentColor" fill-rule="evenodd"/></svg>' +
    '<svg width="8" height="8" viewBox="0 0 8 8" fill="none" style="position:absolute;left:14px;top:2px;color:#1677ff"><path d="M 8 8 L 4 8 C 1 8 0 7 0 4 L 0 0 L 8 8 Z" fill="currentColor" fill-rule="evenodd"/></svg>' +
    '<div style="position:absolute;left:7px;top:13px;width:6px;height:1.5px;border-radius:1px;background:#fff"></div>' +
    '<div style="position:absolute;left:7px;top:17px;width:4px;height:1.5px;border-radius:1px;background:#fff"></div></div>';
  const CHEVRON = '<svg width="12" height="7" viewBox="0 0 12 7" fill="none" style="flex-shrink:0"><path d="M1 1l5 5 5-5" stroke="#1677ff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const qcard = () =>
    '<div class="fm-card" style="cursor:pointer;" onclick="window.ODWidgets && window.ODWidgets.openOrderDetail ? window.ODWidgets.openOrderDetail(\'SM1006260010\') : (location.href=\'chi-tiet-don-hang.html\')" title="Bấm để xem chi tiết đơn hàng">' +
      '<div class="hd"><div class="fm-ic">' + DOC + '</div>' +
      '<div class="nm"><b>Hùng Huế</b><span>CN0637535</span></div>' +
      '<span class="fm-stt" style="color:rgb(13,136,203)">Đang xử lý</span></div>' +
      '<div class="fm-row"><span class="k">Địa chỉ</span><span class="v">Xóm Trung Xuân, xã Nghĩa Trung, huyện Nghĩa Đàn, tỉnh Nghệ An</span></div>' +
      '<div class="fm-row"><span class="k">Email</span><span class="v">hunghue@gmail.com</span></div>' +
      '<div class="fm-row"><span class="k">Số điện thoại</span><span class="v">0320009559</span></div>' +
      '<div class="fm-row"><span class="k">Mã đơn hàng</span><span class="v">SM1006260010</span></div>' +
      '<div class="fm-row"><span class="k">Nguồn tạo</span><span class="v">SALESMAN</span></div>' +
      '<div class="fm-row"><span class="k">Người tạo</span><span class="v">0909090909</span></div>' +
      '<div class="fm-row"><span class="k">Ngày cập nhật</span><span class="v">10:54 - 10/06/2026</span></div>' +
      '<div class="fm-row"><span class="k">Trạng thái thanh toán</span><span class="v" style="color:#16A34A">Đã thanh toán</span></div>' +
      '<div style="height:1px;background:#eef0f2;margin:6px 12px 2px"></div>' +
      '<div class="fm-row" style="padding-bottom:6px"><span class="k">Giá trị đơn hàng</span><span class="v" style="font-weight:700;font-size:16px;color:#1677ff">3,234,000đ</span></div>' +
      '<div class="fm-foot" style="color:#1677ff;font-weight:500;padding:8px 12px;"><span>Xem chi tiết sản phẩm đã mua</span>' + CHEVRON + '</div>' +
    '</div>';
  const wrap = document.createElement('div');
  wrap.className = 'fm';
  wrap.setAttribute('data-od-id', 'qldh-filter-result-screen');
  wrap.innerHTML =
    '<div class="fm-status"><span>9:41</span><span>▮▮ ᯤ ▉</span></div>' +
    '<div class="fm-head"><span style="font-size:20px;color:#212121;cursor:pointer;" onclick="history.back()">‹</span>' +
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

/* ═══ 4c · Order Detail View (Xem chi tiết đơn hàng) ═════════════════ */
W.renderOrderDetail = function (root, customOrder) {
  const host = root;
  const o = customOrder || {
    orderCode: 'MC2608260002',
    orderStatus: 'Đã hoàn thành',
    orderTime: '12:01 26/08/2026',
    source: 'Merchant',
    totalPayment: '300,000đ',
    paymentMethod: 'Quét mã QR',
    txRefCode: '7720526597338681',
    paymentStatus: 'Đã thanh toán',
    productTitle: '[OVU] HĐĐT - CKS - 24-07',
    subItems: [
      '1 x [OVU] CKS 24-07',
      '1 x [OVU] HĐĐT 100-10'
    ],
    qty: '1x',
    productPrice: '300,000đ',
    taxCode: '0111618169',
    invoiceRecipientType: 'Hộ kinh doanh',
    businessName: 'Test6uu',
    invoiceTaxCode: '0111618169',
    idCard: '011161816900',
    businessAddress: '456',
    invoiceEmail: '0111618169@fg.com'
  };

  const COPY_ICON =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0070ce" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="cursor:pointer;vertical-align:middle;margin-left:4px;">' +
      '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>' +
      '<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>' +
    '</svg>';

  const CHEVRON_UP =
    '<svg width="12" height="7" viewBox="0 0 12 7" fill="none" stroke="#6b7280" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M1 6l5-5 5 5"/>' +
    '</svg>';

  const HEADPHONE_ICON =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1f2937" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/>' +
      '<path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>' +
    '</svg>';

  const PKG_ICON =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>' +
      '<polyline points="3.27 6.96 12 12.01 20.73 6.96"/>' +
      '<line x1="12" y1="22.08" x2="12" y2="12"/>' +
    '</svg>';

  const wrap = document.createElement('div');
  wrap.className = 'od-detail-wrap';
  wrap.setAttribute('data-od-id', 'order-detail-screen');

  wrap.innerHTML =
    // Header bar
    '<div class="od-top-bar-clean">' +
      '<div class="od-status-row-clean"><span>9:41</span><span>▮▮ ᯤ ▉</span></div>' +
      '<div class="od-nav-row-clean">' +
        '<button class="od-back-btn-clean" onclick="if(window.parent&&window.parent.__ODBoard&&window.parent.__ODBoard.selectAndFocus){window.parent.__ODBoard.selectAndFocus(\'qldh\')}else{location.href=\'qldh.html\'}">‹</button>' +
        '<h3 class="od-nav-title-clean">Chi tiết đơn hàng</h3>' +
        '<div class="od-nav-right-icon">' + HEADPHONE_ICON + '</div>' +
      '</div>' +
    '</div>' +
    '<div class="od-scroll-body-clean">' +
      // Section 1: Thông tin đơn hàng
      '<div class="od-sec-card">' +
        '<div class="od-sec-header">' +
          '<span class="od-sec-name">Thông tin đơn hàng</span>' +
          '<span class="od-sec-chevron">' + CHEVRON_UP + '</span>' +
        '</div>' +
        '<div class="od-sec-body">' +
          '<div class="od-field-row">' +
            '<span class="od-field-label">Mã đơn hàng</span>' +
            '<span class="od-field-value blue" onclick="navigator.clipboard&&navigator.clipboard.writeText(\'' + o.orderCode + '\')">' + o.orderCode + ' ' + COPY_ICON + '</span>' +
          '</div>' +
          '<div class="od-field-row">' +
            '<span class="od-field-label">Trạng thái đơn hàng</span>' +
            '<span class="od-status-tag-green">' + o.orderStatus + '</span>' +
          '</div>' +
          '<div class="od-field-row">' +
            '<span class="od-field-label">Thời gian tạo đơn</span>' +
            '<span class="od-field-value">' + o.orderTime + '</span>' +
          '</div>' +
          '<div class="od-field-row">' +
            '<span class="od-field-label">Nguồn tạo</span>' +
            '<span class="od-field-value">' + o.source + '</span>' +
          '</div>' +
        '</div>' +
      '</div>' +

      // Section 2: Thông tin thanh toán
      '<div class="od-sec-card">' +
        '<div class="od-sec-header">' +
          '<span class="od-sec-name">Thông tin thanh toán</span>' +
          '<span class="od-sec-chevron">' + CHEVRON_UP + '</span>' +
        '</div>' +
        '<div class="od-sec-body">' +
          '<div class="od-field-row">' +
            '<span class="od-field-label">Tổng thanh toán</span>' +
            '<span class="od-field-value bold">' + o.totalPayment + '</span>' +
          '</div>' +
          '<div class="od-field-row">' +
            '<span class="od-field-label">Phương thức thanh toán</span>' +
            '<span class="od-field-value">' + o.paymentMethod + '</span>' +
          '</div>' +
          '<div class="od-field-row">' +
            '<span class="od-field-label">Mã giao dịch tham chiếu</span>' +
            '<span class="od-field-value" onclick="navigator.clipboard&&navigator.clipboard.writeText(\'' + o.txRefCode + '\')">' + o.txRefCode + ' ' + COPY_ICON + '</span>' +
          '</div>' +
          '<div class="od-field-row">' +
            '<span class="od-field-label">Trạng thái thanh toán</span>' +
            '<span class="od-status-tag-green">' + o.paymentStatus + '</span>' +
          '</div>' +
        '</div>' +
      '</div>' +

      // Section 3: Thông tin sản phẩm
      '<div class="od-sec-card">' +
        '<div class="od-sec-header">' +
          '<span class="od-sec-name">Thông tin sản phẩm</span>' +
          '<span class="od-sec-chevron">' + CHEVRON_UP + '</span>' +
        '</div>' +
        '<div class="od-sec-body">' +
          '<div class="od-prod-header-row">' +
            '<div class="od-prod-orange-ic">' + PKG_ICON + '</div>' +
            '<span class="od-prod-main-title">' + o.productTitle + '</span>' +
          '</div>' +
          '<div class="od-pkg-disclosure">' +
            '<div class="od-pkg-disc-hd">' +
              '<span>Chi tiết Gói</span>' +
              '<span style="font-size:11px;">' + CHEVRON_UP + '</span>' +
            '</div>' +
            '<div class="od-pkg-cream-box">' +
              o.subItems.map(it => '<div class="od-pkg-sub-line">' + it + '</div>').join('') +
            '</div>' +
          '</div>' +
          '<div class="od-prod-bottom-row">' +
            '<span class="od-prod-qty">' + o.qty + '</span>' +
            '<span class="od-prod-price-bold">' + o.productPrice + '</span>' +
          '</div>' +
        '</div>' +
      '</div>' +

      // Section 4: Thông tin đăng ký CKS/HĐĐT
      '<div class="od-sec-card">' +
        '<div class="od-sec-header">' +
          '<span class="od-sec-name">Thông tin đăng ký CKS/HĐĐT</span>' +
          '<span class="od-sec-chevron">' + CHEVRON_UP + '</span>' +
        '</div>' +
        '<div class="od-sec-body">' +
          '<div class="od-field-row">' +
            '<span class="od-field-label">Mã số thuế</span>' +
            '<span class="od-field-value mono">' + o.taxCode + '</span>' +
          '</div>' +
        '</div>' +
      '</div>' +

      // Section 5: Thông tin xuất hoá đơn
      '<div class="od-sec-card">' +
        '<div class="od-sec-header">' +
          '<span class="od-sec-name">Thông tin xuất hoá đơn</span>' +
          '<span class="od-sec-chevron">' + CHEVRON_UP + '</span>' +
        '</div>' +
        '<div class="od-sec-body">' +
          '<div class="od-field-row">' +
            '<span class="od-field-label">Đối tượng yêu cầu hoá đơn</span>' +
            '<span class="od-field-value">' + o.invoiceRecipientType + '</span>' +
          '</div>' +
          '<div class="od-field-row">' +
            '<span class="od-field-label">Tên Hộ kinh doanh</span>' +
            '<span class="od-field-value">' + o.businessName + '</span>' +
          '</div>' +
          '<div class="od-field-row">' +
            '<span class="od-field-label">Mã số thuế</span>' +
            '<span class="od-field-value mono">' + o.invoiceTaxCode + '</span>' +
          '</div>' +
          '<div class="od-field-row">' +
            '<span class="od-field-label">Căn cước công dân chủ Hộ kinh doanh</span>' +
            '<span class="od-field-value mono">' + o.idCard + '</span>' +
          '</div>' +
          '<div class="od-field-row">' +
            '<span class="od-field-label">Địa chỉ Hộ kinh doanh</span>' +
            '<span class="od-field-value">' + o.businessAddress + '</span>' +
          '</div>' +
          '<div class="od-field-row">' +
            '<span class="od-field-label">Email nhận hoá đơn</span>' +
            '<span class="od-field-value">' + o.invoiceEmail + '</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';

  host.appendChild(wrap);
};

/* ═══ 4c2 · Entry Hub Navigation (Trang chủ điều hướng HDDT & CKS) ═══ */
W.renderEntryHub = function (root, customConfig) {
  const host = root;
  const cfg = customConfig || {
    storeCode: 'CN0002105',
    phone: '0347772719'
  };

  const DOC_ICON =
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1677ff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>' +
      '<polyline points="14 2 14 8 20 8"/>' +
      '<line x1="16" y1="13" x2="8" y2="13"/>' +
      '<line x1="16" y1="17" x2="8" y2="17"/>' +
      '<polyline points="10 9 9 9 8 9"/>' +
    '</svg>';

  const FOLDER_ICON =
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#9333ea" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>' +
      '<line x1="9" y1="14" x2="15" y2="14"/>' +
    '</svg>';
  const PACKAGE_ICON =
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>' +
      '<path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>' +
    '</svg>';

  const CHEVRON_RIGHT =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6b7280" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">' +
      '<polyline points="9 18 15 12 9 6"/>' +
    '</svg>';

  const wrap = document.createElement('div');
  wrap.className = 'eh-wrap';
  wrap.setAttribute('data-od-id', 'entry-hub-screen');

  wrap.innerHTML =
    '<div class="eh-header-card">' +
      '<div class="eh-header-top">' +
        '<div class="eh-main-ic">' + DOC_ICON + '</div>' +
        '<div class="eh-header-text">' +
          '<h1 class="eh-title">HDDT &amp; CKS</h1>' +
          '<p class="eh-subtitle">Chọn trang bạn muốn sử dụng</p>' +
        '</div>' +
      '</div>' +
      '<div class="eh-chips-row">' +
        '<span class="eh-chip-code">' + cfg.storeCode + '</span>' +
        '<span class="eh-chip-phone">' + cfg.phone + '</span>' +
      '</div>' +
    '</div>' +
    '<div class="eh-body">' +
      '<div class="eh-card" id="eh-card-orders" onclick="if(window.parent&&window.parent.__ODBoard&&window.parent.__ODBoard.selectAndFocus){window.parent.__ODBoard.selectAndFocus(\'qldh\')}else{location.href=\'qldh.html\'}" title="Bấm để mở Quản lý đơn hàng">' +
        '<div class="eh-card-ic blue">' + DOC_ICON + '</div>' +
        '<div class="eh-card-content">' +
          '<h3 class="eh-card-title">Danh sách đơn hàng</h3>' +
          '<p class="eh-card-desc">Xem và quản lý các đơn hàng của cửa hàng</p>' +
        '</div>' +
        '<div class="eh-card-arrow">' + CHEVRON_RIGHT + '</div>' +
      '</div>' +
      '<div class="eh-card" id="eh-card-requests" onclick="if(window.parent&&window.parent.__ODBoard&&window.parent.__ODBoard.selectAndFocus){window.parent.__ODBoard.selectAndFocus(\'ds-yeu-cau\')}else{location.href=\'ds-yeu-cau.html\'}" title="Bấm để mở Danh sách phiếu đăng ký">' +
        '<div class="eh-card-ic purple">' + FOLDER_ICON + '</div>' +
        '<div class="eh-card-content">' +
          '<h3 class="eh-card-title">Danh sách phiếu</h3>' +
          '<p class="eh-card-desc">Xem và quản lý phiếu đăng kí CKS &amp; HDDT</p>' +
        '</div>' +
        '<div class="eh-card-arrow">' + CHEVRON_RIGHT + '</div>' +
      '</div>' +
      '<div class="eh-card" id="eh-card-packages" onclick="if(window.parent&&window.parent.__ODBoard&&window.parent.__ODBoard.selectAndFocus){window.parent.__ODBoard.selectAndFocus(\'goi-dang-dung\')}else{location.href=\'goi-dang-dung.html\'}" title="Bấm để tra cứu các gói cước đang sử dụng">' +
        '<div class="eh-card-ic green">' + PACKAGE_ICON + '</div>' +
        '<div class="eh-card-content">' +
          '<h3 class="eh-card-title">Danh sách gói đang dùng</h3>' +
          '<p class="eh-card-desc">Tra cứu và theo dõi các gói CKS &amp; HĐĐT đang hoạt động</p>' +
        '</div>' +
        '<div class="eh-card-arrow">' + CHEVRON_RIGHT + '</div>' +
      '</div>' +
    '</div>';
  host.appendChild(wrap);
};

/* ═══ 4c3 · Active Packages View (Danh sách gói đang dùng) ═══════════ */
W.renderGoiDangDung = function (root, customData) {
  const host = root;
  const d = customData || {
    storeName: 'Hộ kinh doanh Hùng Huế',
    storeCode: 'CN0002105',
    cksExpiry: '26/08/2028',
    hddtBought: '100 hoá đơn',
    hddtUsed: '0 hoá đơn'
  };

  const CKS_ICON =
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>' +
      '<path d="M14 2v6h6"/>' +
      '<path d="M8 13c1.5-1 3-1 4 1s3 1 4 0"/>' +
      '<path d="M8 17c1.5-1 3-1 4 1s3 1 4 0"/>' +
    '</svg>';

  const HDDT_ICON =
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<rect x="3" y="3" width="18" height="18" rx="3" ry="3"/>' +
      '<path d="M12 7v10"/>' +
      '<path d="M15 9.5a2.5 2.5 0 0 0-5 0c0 2 5 2 5 4a2.5 2.5 0 0 1-5 0"/>' +
    '</svg>';

  const wrap = document.createElement('div');
  wrap.className = 'gdd-wrap';
  wrap.setAttribute('data-od-id', 'goi-dang-dung-screen');

  wrap.innerHTML =
    '<div class="gdd-top-bar">' +
      '<div class="gdd-status-row"><span>9:41</span><span>▮▮ ᯤ ▉</span></div>' +
      '<div class="gdd-nav-row">' +
        '<button class="gdd-back-btn" onclick="if(window.parent&&window.parent.__ODBoard&&window.parent.__ODBoard.selectAndFocus){window.parent.__ODBoard.selectAndFocus(\'trang-chu-dieu-huong\')}else{location.href=\'trang-chu-dieu-huong.html\'}">‹</button>' +
        '<h3 class="gdd-nav-title">Gói dịch vụ đang dùng</h3>' +
        '<div style="width:28px"></div>' +
      '</div>' +
    '</div>' +
    '<div class="gdd-scroll-body">' +
      // Card 1: Chữ ký số
      '<div class="gdd-card">' +
        '<div class="gdd-card-hd">' +
          '<div class="gdd-hd-left">' +
            '<div class="gdd-ic-box blue">' + CKS_ICON + '</div>' +
            '<span class="gdd-pkg-title">Chữ ký số</span>' +
          '</div>' +
          '<span class="gdd-badge">Còn hiệu lực</span>' +
        '</div>' +
        '<div class="gdd-divider"></div>' +
        '<div class="gdd-row">' +
          '<span class="gdd-k">Ngày hết hạn</span>' +
          '<span class="gdd-v mono">' + d.cksExpiry + '</span>' +
        '</div>' +
        '<div class="gdd-divider"></div>' +
        '<div class="gdd-card-ft">' +
          '<span class="gdd-link" onclick="if(window.parent&&window.parent.__ODBoard&&window.parent.__ODBoard.selectAndFocus){window.parent.__ODBoard.selectAndFocus(\'chon-goi-b\')}else{location.href=\'chon-goi-b.html\'}">Lịch sử đăng ký</span>' +
          '<button class="gdd-btn" onclick="if(window.parent&&window.parent.__ODBoard&&window.parent.__ODBoard.selectAndFocus){window.parent.__ODBoard.selectAndFocus(\'chon-goi-a\')}else{location.href=\'chon-goi-a.html\'}">Gia hạn</button>' +
        '</div>' +
      '</div>' +

      // Card 2: Hoá đơn điện tử
      '<div class="gdd-card">' +
        '<div class="gdd-card-hd">' +
          '<div class="gdd-hd-left">' +
            '<div class="gdd-ic-box cyan">' + HDDT_ICON + '</div>' +
            '<span class="gdd-pkg-title">Hoá đơn điện tử</span>' +
          '</div>' +
          '<span class="gdd-badge">Đã đăng ký</span>' +
        '</div>' +
        '<div class="gdd-divider"></div>' +
        '<div class="gdd-row">' +
          '<span class="gdd-k">Số lượng đã mua</span>' +
          '<span class="gdd-v">' + d.hddtBought + '</span>' +
        '</div>' +
        '<div class="gdd-row">' +
          '<span class="gdd-k">Số lượng đã dùng</span>' +
          '<span class="gdd-v">' + d.hddtUsed + '</span>' +
        '</div>' +
        '<div class="gdd-divider"></div>' +
        '<div class="gdd-card-ft">' +
          '<span class="gdd-link" onclick="if(window.parent&&window.parent.__ODBoard&&window.parent.__ODBoard.selectAndFocus){window.parent.__ODBoard.selectAndFocus(\'chon-goi-b\')}else{location.href=\'chon-goi-b.html\'}">Lịch sử đăng ký</span>' +
          '<button class="gdd-btn" onclick="if(window.parent&&window.parent.__ODBoard&&window.parent.__ODBoard.selectAndFocus){window.parent.__ODBoard.selectAndFocus(\'chon-goi-b\')}else{location.href=\'chon-goi-b.html\'}">Mua thêm</button>' +
        '</div>' +
      '</div>' +
    '</div>';

  host.appendChild(wrap);
};

/* ═══ 4c4 · Active Packages Empty State ══════════════════════════════ */
W.renderGoiDangDungEmpty = function (root) {
  const host = root;
  const wrap = document.createElement('div');
  wrap.className = 'gdd-wrap';
  wrap.setAttribute('data-od-id', 'goi-dang-dung-empty-screen');

  wrap.innerHTML =
    '<div class="gdd-top-bar">' +
      '<div class="gdd-status-row"><span>9:41</span><span>▮▮ ᯤ ▉</span></div>' +
      '<div class="gdd-nav-row">' +
        '<button class="gdd-back-btn" onclick="if(window.parent&&window.parent.__ODBoard&&window.parent.__ODBoard.selectAndFocus){window.parent.__ODBoard.selectAndFocus(\'trang-chu-dieu-huong\')}else{location.href=\'trang-chu-dieu-huong.html\'}">‹</button>' +
        '<h3 class="gdd-nav-title">Gói dịch vụ đang dùng</h3>' +
        '<div style="width:28px"></div>' +
      '</div>' +
    '</div>' +
    '<div class="gdd-empty-body">' +
      '<div class="gdd-empty-circle">' +
        '<svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#1677ff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
          '<rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>' +
          '<path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>' +
        '</svg>' +
      '</div>' +
      '<h4 class="gdd-empty-title">Chưa có gói dịch vụ nào đang sử dụng</h4>' +
      '<p class="gdd-empty-desc">Điểm bán của bạn chưa đăng ký gói Chữ ký số hoặc Hóa đơn điện tử nào. Hãy đăng ký ngay để bắt đầu xuất hóa đơn.</p>' +
      '<button class="gdd-empty-cta" onclick="if(window.parent&&window.parent.__ODBoard&&window.parent.__ODBoard.selectAndFocus){window.parent.__ODBoard.selectAndFocus(\'chon-goi-a\')}else{location.href=\'chon-goi-a.html\'}">Đăng ký gói dịch vụ mới</button>' +
    '</div>';

  host.appendChild(wrap);
};
/* ═══ 4d · Screen Code Inspector Modal ═════════════════════════════ */
/* ═══ 4d · Advanced Developer Code & Spec Inspector Engine ══════════════ */
let screenCodeDrawer = null;
let currentCodeScreen = null;
let currentCodeTab = 'react';

/* Kho đặc tả React TSX, API Contract, DTOs & Validation cho toàn bộ 18 màn hình */
const SCREEN_DEV_SPECS = {
  'chon-goi-a': {
    componentName: 'ChonGoiCaNhanScreen',
    title: 'Bước 1 · Chọn gói — Cá nhân',
    description: 'Màn hình lựa chọn gói dịch vụ Chữ ký số và Hóa đơn điện tử cho Cá nhân.',
    reactCode: `import React, { useState } from 'react';
import { 
  Step, 
  Lightening as PackageCard, 
  ButtonDock, 
  AtomButton 
} from '@/components/design-system';

export interface PackageOption {
  id: string;
  name: string;
  duration: string;
  originalPrice: number;
  discountPrice: number;
  isPopular?: boolean;
  type: 'combo' | 'single_cks' | 'single_hddt';
}

export const ChonGoiCaNhanScreen: React.FC<{ onContinue: (pkgId: string) => void }> = ({ onContinue }) => {
  const [targetType, setTargetType] = useState<'individual' | 'organization'>('individual');
  const [selectedPkgId, setSelectedPkgId] = useState<string>('combo_2y');

  const packages: PackageOption[] = [
    { id: 'combo_1y', name: 'Combo CKS + HĐĐT 1 Năm', duration: '12 Tháng', originalPrice: 1650000, discountPrice: 1068000 },
    { id: 'combo_2y', name: 'Combo CKS + HĐĐT 2 Năm', duration: '24 Tháng', originalPrice: 2850000, discountPrice: 1980000, isPopular: true },
    { id: 'combo_3y', name: 'Combo CKS + HĐĐT 3 Năm', duration: '36 Tháng', originalPrice: 3950000, discountPrice: 2850000 },
    { id: 'single_cks_1y', name: 'Chữ ký số SmartCA 1 Năm', duration: '12 Tháng', originalPrice: 990000, discountPrice: 750000 },
  ];

  const selectedPkg = packages.find(p => p.id === selectedPkgId);

  return (
    <div className="flex flex-col min-h-screen bg-[#F4F5F6] w-[390px] mx-auto relative pb-[90px]">
      {/* Header Bar */}
      <header className="bg-gradient-to-r from-[#0070ce] to-[#1677ff] text-white pt-11 pb-3 px-4 flex items-center gap-3 shadow-sm">
        <button className="text-white text-lg p-1" aria-label="Quay lại">‹</button>
        <h1 className="text-[17px] font-bold tracking-tight">Đăng ký dịch vụ</h1>
      </header>

      {/* Stepper Header */}
      <div className="bg-white px-4 py-3 border-b border-[#E8EAEC]">
        <Step currentStep={1} totalSteps={2} title="Chọn gói dịch vụ" />
      </div>

      {/* Target Segment Tabs */}
      <div className="p-4">
        <div className="flex bg-[#E8EAEC] p-1 rounded-lg">
          <button 
            onClick={() => setTargetType('individual')}
            className={\`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all \${targetType === 'individual' ? 'bg-white text-[#1677ff] shadow-sm' : 'text-[#6B7280]'}\`}
          >
            Cá nhân
          </button>
          <button 
            onClick={() => setTargetType('organization')}
            className={\`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all \${targetType === 'organization' ? 'bg-white text-[#1677ff] shadow-sm' : 'text-[#6B7280]'}\`}
          >
            Tổ chức / Hộ KD
          </button>
        </div>

        {/* Package Card List */}
        <div className="mt-4 space-y-3">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              onClick={() => setSelectedPkgId(pkg.id)}
              className={\`p-4 rounded-xl border transition-all cursor-pointer bg-white relative \${selectedPkgId === pkg.id ? 'border-[#1677FF] bg-[#E6F4FF]/30 ring-1 ring-[#1677FF]' : 'border-[#E8EAEC] hover:border-gray-300'}\`}
            >
              {pkg.isPopular && (
                <span className="absolute top-0 right-3 -translate-y-1/2 bg-[#FF4D4F] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Phổ biến nhất
                </span>
              )}
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-[#1F2937] text-[15px]">{pkg.name}</h3>
                  <p className="text-xs text-[#6B7280] mt-0.5">Thời hạn: {pkg.duration}</p>
                </div>
                <input type="radio" checked={selectedPkgId === pkg.id} onChange={() => {}} className="accent-[#1677FF] mt-1" />
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-[#1677FF] font-bold text-lg">{pkg.discountPrice.toLocaleString('vi-VN')}đ</span>
                <span className="text-[#9CA3AF] text-xs line-through">{pkg.originalPrice.toLocaleString('vi-VN')}đ</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fixed Bottom Dock */}
      <ButtonDock
        totalAmount={selectedPkg?.discountPrice || 0}
        buttonLabel="Tiếp tục sang thanh toán"
        onAction={() => selectedPkgId && onContinue(selectedPkgId)}
      />
    </div>
  );
};`,
    apiSpec: `// ═══ API & Data Schema Contract ═══

/**
 * 1. Lấy danh sách gói cước khả dụng
 * GET /api/v1/packages?targetType=individual&category=all
 */
export interface PackageListResponse {
  code: 200;
  message: 'Success';
  data: {
    targetType: 'individual' | 'organization';
    packages: Array<{
      id: string;
      code: string;
      name: string;
      durationMonths: number;
      originalPrice: number;
      discountPrice: number;
      vatPercent: number;
      isPopular: boolean;
      features: string[];
    }>;
  };
}

/**
 * 2. Khởi tạo Draft Order khi chọn gói
 * POST /api/v1/orders/draft
 */
export interface CreateDraftOrderPayload {
  storeCode: string;          // Mã điểm bán (VD: 'CN0002105')
  packageId: string;          // ID gói cước chọn
  targetType: 'individual' | 'organization';
}

export interface DraftOrderResponse {
  orderId: string;            // 'SM1006260010'
  totalAmount: number;        // 1068000
  status: 'draft_pending_invoice';
  expiresAt: string;          // ISO Timestamp
}`,
    tokens: `/* Design Tokens — Screen: Chon Goi Ca Nhan */
:root {
  --screen-width: 390px;
  --screen-height: 844px;
  --color-primary: #1677FF;
  --color-header-blue: #0070CE;
  --color-surface-app: #F4F5F6;
  --color-card-active: #E6F4FF;
  --color-badge-popular: #FF4D4F;
  --font-family: "Helvetica Neue", Inter, -apple-system, sans-serif;
  --radius-card: 12px;
  --radius-dock: 16px;
}`
  },

  'xuat-hoa-don': {
    componentName: 'XuatHoaDonScreen',
    title: 'Thông tin xuất hóa đơn',
    description: 'Biểu mẫu nhập thông tin xuất hóa đơn GTGT, tích hợp tra cứu Mã Số Thuế tự động.',
    reactCode: `import React, { useState } from 'react';
import { TextField, AtomButton, Alert } from '@/components/design-system';

export interface InvoiceFormData {
  taxCode: string;            // Mã số thuế (10 hoặc 13 chữ số)
  companyName: string;         // Tên công ty / Hộ KD
  companyAddress: string;      // Địa chỉ đăng ký kinh doanh
  buyerName: string;           // Người mua hàng / Đại diện
  receiverEmail: string;       // Email nhận HĐĐT (bắt buộc)
  notes?: string;
}

export const XuatHoaDonScreen: React.FC<{
  orderId: string;
  onSuccess: (data: InvoiceFormData) => void;
}> = ({ orderId, onSuccess }) => {
  const [form, setForm] = useState<InvoiceFormData>({
    taxCode: '0316482910',
    companyName: 'HỘ KINH DOANH HÙNG HUẾ',
    companyAddress: '124 Nguyễn Đình Chiểu, Phường 6, Quận 3, TP. Hồ Chí Minh',
    buyerName: 'Nguyễn Văn Hùng',
    receiverEmail: 'hunghue.store@gmail.com',
    notes: ''
  });
  const [loadingLookup, setLoadingLookup] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const handleTaxLookup = async () => {
    if (!form.taxCode || form.taxCode.length < 10) {
      setErrorMsg('Vui lòng nhập Mã số thuế hợp lệ (10-13 chữ số)');
      return;
    }
    setLoadingLookup(true);
    setErrorMsg('');
    try {
      // Mock API tra cứu MST từ Tổng Cục Thuế
      const res = await fetch(\`/api/v1/tax/lookup?mst=\${form.taxCode}\`);
      const data = await res.json();
      if (data.companyName) {
        setForm(prev => ({
          ...prev,
          companyName: data.companyName,
          companyAddress: data.address
        }));
      }
    } catch (e) {
      setErrorMsg('Không tìm thấy thông tin cho MST này, vui lòng điền thủ công.');
    } finally {
      setLoadingLookup(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.companyName || !form.receiverEmail) {
      setErrorMsg('Vui lòng điền đầy đủ tên doanh nghiệp và email nhận hóa đơn.');
      return;
    }
    onSuccess(form);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#F4F5F6] w-[390px] mx-auto pb-10">
      <header className="bg-gradient-to-r from-[#0070ce] to-[#1677ff] text-white pt-11 pb-3 px-4 flex items-center gap-3">
        <button className="text-white text-lg p-1">‹</button>
        <h1 className="text-[17px] font-bold">Thông tin xuất hóa đơn</h1>
      </header>

      <form onSubmit={handleSubmit} className="p-4 space-y-4">
        <Alert type="info" message="Hóa đơn điện tử sẽ được tự động gửi về email của bạn ngay sau khi thanh toán thành công." />

        <div className="bg-white p-4 rounded-xl border border-[#E8EAEC] space-y-3">
          {/* MST Lookup Input */}
          <label className="block text-xs font-semibold text-[#374151]">Mã số thuế *</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={form.taxCode}
              onChange={e => setForm({ ...form, taxCode: e.target.value })}
              placeholder="Nhập MST (10 hoặc 13 số)"
              className="flex-1 px-3 py-2 border border-[#D1D5D9] rounded-lg text-sm focus:outline-none focus:border-[#1677FF]"
            />
            <button
              type="button"
              onClick={handleTaxLookup}
              disabled={loadingLookup}
              className="px-3 py-2 bg-[#E6F4FF] text-[#1677FF] text-xs font-semibold rounded-lg hover:bg-[#bae0ff]"
            >
              {loadingLookup ? 'Đang tìm…' : 'Tra cứu'}
            </button>
          </div>

          {/* Company Name */}
          <div>
            <label className="block text-xs font-semibold text-[#374151] mb-1">Tên đơn vị / Doanh nghiệp *</label>
            <input
              type="text"
              value={form.companyName}
              onChange={e => setForm({ ...form, companyName: e.target.value })}
              className="w-full px-3 py-2 border border-[#D1D5D9] rounded-lg text-sm bg-gray-50 font-medium"
            />
          </div>

          {/* Address */}
          <div>
            <label className="block text-xs font-semibold text-[#374151] mb-1">Địa chỉ đăng ký kinh doanh *</label>
            <textarea
              rows={2}
              value={form.companyAddress}
              onChange={e => setForm({ ...form, companyAddress: e.target.value })}
              className="w-full px-3 py-2 border border-[#D1D5D9] rounded-lg text-sm text-[#374151]"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-[#374151] mb-1">Email nhận HĐĐT *</label>
            <input
              type="email"
              value={form.receiverEmail}
              onChange={e => setForm({ ...form, receiverEmail: e.target.value })}
              placeholder="email@doanhnghiep.com"
              className="w-full px-3 py-2 border border-[#D1D5D9] rounded-lg text-sm"
            />
          </div>
        </div>

        {errorMsg && <p className="text-[#FF4D4F] text-xs">{errorMsg}</p>}

        <AtomButton type="primary" size="large" block htmlType="submit">
          Xác nhận thông tin hóa đơn
        </AtomButton>
      </form>
    </div>
  );
};`,
    apiSpec: `// ═══ API & Validation Schema ═══

/**
 * 1. Tra cứu thông tin MST tự động
 * GET /api/v1/tax/lookup?mst={taxCode}
 */
export interface TaxLookupResponse {
  mst: string;
  companyName: string;
  address: string;
  legalRepresentative: string;
  status: 'active' | 'suspended';
}

/**
 * 2. Lưu thông tin xuất HĐĐT gắn với đơn hàng
 * POST /api/v1/orders/{orderId}/invoice-info
 */
export interface SaveInvoiceInfoPayload {
  orderId: string;
  taxCode: string;            // Regex: ^[0-9]{10}(-[0-9]{3})?$
  companyName: string;         // Min 3 ký tự
  companyAddress: string;      // Bắt buộc
  buyerName: string;
  receiverEmail: string;       // Valid email regex
  notes?: string;
}

export interface SaveInvoiceInfoResponse {
  success: true;
  invoiceProfileId: string;
  isUnlockedForPayment: true; // Sau khi lưu, mở khóa nút thanh toán
}`,
    tokens: `/* Design Tokens — Screen: Xuat Hoa Don */
:root {
  --screen-width: 390px;
  --screen-height: 891px;
  --color-primary: #1677FF;
  --color-input-border: #D1D5D9;
  --color-lookup-btn: #E6F4FF;
  --color-alert-info-bg: #F0F8FF;
  --font-family: "Helvetica Neue", Inter, sans-serif;
  --radius-input: 8px;
}`
  },

  'thanh-toan': {
    componentName: 'ThanhToanScreen',
    title: 'Bước 2 · Thanh toán',
    description: 'Màn hình xác nhận đơn hàng, kiểm tra khóa xuất hóa đơn và chọn phương thức thanh toán.',
    reactCode: `import React, { useState } from 'react';
import { Step, AtomButton } from '@/components/design-system';

export const ThanhToanScreen: React.FC<{
  orderId: string;
  hasInvoiceInfo: boolean;
  onOpenInvoiceForm: () => void;
  onProceedQR: () => void;
}> = ({ orderId, hasInvoiceInfo, onOpenInvoiceForm, onProceedQR }) => {
  const [paymentMethod, setPaymentMethod] = useState<'vietqr' | 'bank_transfer'>('vietqr');

  return (
    <div className="flex flex-col min-h-screen bg-[#F4F5F6] w-[390px] mx-auto pb-24 relative">
      <header className="bg-gradient-to-r from-[#0070ce] to-[#1677ff] text-white pt-11 pb-3 px-4 flex items-center gap-3">
        <button className="text-white text-lg p-1">‹</button>
        <h1 className="text-[17px] font-bold">Thanh toán đơn hàng</h1>
      </header>

      <div className="bg-white px-4 py-3 border-b border-[#E8EAEC]">
        <Step currentStep={2} totalSteps={2} title="Thanh toán" />
      </div>

      <div className="p-4 space-y-4">
        {/* Order Summary Card */}
        <div className="bg-white p-4 rounded-xl border border-[#E8EAEC] space-y-2">
          <div className="flex justify-between text-xs text-[#6B7280]">
            <span>Mã đơn hàng</span>
            <span className="font-mono text-[#1F2937] font-semibold">{orderId || 'SM1006260010'}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[#374151]">Gói: Combo CKS + HĐĐT 2 Năm</span>
            <span className="font-bold text-[#1F2937]">1,980,000đ</span>
          </div>
          <div className="border-t border-dashed border-[#E8EAEC] pt-2 flex justify-between items-baseline">
            <span className="font-semibold text-[#1F2937] text-sm">Tổng thanh toán</span>
            <span className="text-xl font-bold text-[#1677FF]">1,980,000đ</span>
          </div>
        </div>

        {/* Lock / Invoice Banner */}
        {!hasInvoiceInfo ? (
          <div className="bg-[#FFFBE6] border border-[#FFE58F] p-3.5 rounded-xl flex items-start gap-3">
            <span className="text-[#D46B08] text-base mt-0.5">🔒</span>
            <div className="flex-1">
              <h4 className="text-xs font-bold text-[#D46B08]">Chưa có thông tin xuất hóa đơn</h4>
              <p className="text-[11.5px] text-[#8C4A00] mt-0.5">Bạn cần điền thông tin xuất hóa đơn GTGT trước khi thực hiện thanh toán.</p>
              <button 
                onClick={onOpenInvoiceForm}
                className="mt-2 text-xs font-bold text-[#1677FF] hover:underline"
              >
                Điền thông tin xuất hóa đơn ngay &gt;
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-[#F6FFED] border border-[#B7EB8F] p-3 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-[#389E0D] font-semibold">
              <span>✓</span>
              <span>Đã có thông tin xuất hóa đơn</span>
            </div>
            <button onClick={onOpenInvoiceForm} className="text-xs text-[#1677FF] underline">Sửa</button>
          </div>
        )}

        {/* Payment Methods */}
        <div className="bg-white p-4 rounded-xl border border-[#E8EAEC] space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">Phương thức thanh toán</h3>
          <label className="flex items-center justify-between p-3 border border-[#1677FF] bg-[#E6F4FF]/30 rounded-lg cursor-pointer">
            <div className="flex items-center gap-2.5">
              <span className="text-base">📱</span>
              <div>
                <p className="text-sm font-semibold text-[#1F2937]">Mã VietQR Chuyển khoản 24/7</p>
                <p className="text-[11px] text-[#6B7280]">Quét mã tức thì qua mọi app Ngân hàng</p>
              </div>
            </div>
            <input type="radio" name="pay" checked={paymentMethod === 'vietqr'} onChange={() => setPaymentMethod('vietqr')} className="accent-[#1677FF]" />
          </label>
        </div>
      </div>

      {/* Fixed CTA Dock */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[390px] mx-auto bg-white p-4 border-t border-[#E8EAEC] shadow-lg">
        <AtomButton
          type="primary"
          size="large"
          block
          disabled={!hasInvoiceInfo}
          onClick={onProceedQR}
        >
          Tạo mã QR thanh toán
        </AtomButton>
      </div>
    </div>
  );
};`,
    apiSpec: `// ═══ API Contract: Thanh Toán & Tạo QR ═══

/**
 * Tạo mã VietQR thanh toán cho đơn hàng
 * POST /api/v1/payments/vietqr/generate
 */
export interface GenerateQRRequest {
  orderId: string;            // 'SM1006260010'
  paymentMethod: 'vietqr';
}

export interface GenerateQRResponse {
  qrImageUrl: string;         // 'https://api.vietqr.io/image/...'
  bankName: 'MB Bank (Quân Đội)';
  accountNo: '0347772719';
  accountName: 'CONG TY CO PHAN FINVIET';
  amount: 1980000;
  transferContent: 'FINVIET SM1006260010';
  expiresInSeconds: 1800;     // 30 phút đếm ngược
}`,
    tokens: `/* Design Tokens — Screen: Thanh Toan */
:root {
  --screen-width: 390px;
  --screen-height: 844px;
  --color-primary: #1677FF;
  --color-lock-warning-bg: #FFFBE6;
  --color-lock-warning-border: #FFE58F;
  --color-lock-warning-text: #D46B08;
  --radius-card: 12px;
}`
  },

  'ma-qr': {
    componentName: 'MaQRThanhToanScreen',
    title: 'Bước 2 · Mã QR thanh toán',
    description: 'Màn hình hiển thị mã VietQR động, đếm ngược thời gian thanh toán và polling trạng thái kết quả.',
    reactCode: `import React, { useState, useEffect } from 'react';
import { AtomButton } from '@/components/design-system';

export const MaQRThanhToanScreen: React.FC<{
  orderId: string;
  amount: number;
  onPaymentSuccess: () => void;
  onPaymentFailed: () => void;
}> = ({ orderId, amount, onPaymentSuccess, onPaymentFailed }) => {
  const [secondsLeft, setSecondsLeft] = useState<number>(1799); // 29:59
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Countdown Timer
  useEffect(() => {
    if (secondsLeft <= 0) {
      onPaymentFailed();
      return;
    }
    const timer = setInterval(() => setSecondsLeft(s => s - 1), 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const formatTime = (totalSec: number) => {
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return \`\${m.toString().padStart(2, '0')}:\${s.toString().padStart(2, '0')}\`;
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#F4F5F6] w-[390px] mx-auto pb-10">
      <header className="bg-gradient-to-r from-[#0070ce] to-[#1677ff] text-white pt-11 pb-3 px-4 flex items-center gap-3">
        <button className="text-white text-lg p-1">‹</button>
        <h1 className="text-[17px] font-bold">Quét mã thanh toán</h1>
      </header>

      <div className="p-4 space-y-4">
        {/* Countdown Banner */}
        <div className="bg-[#FFF2F0] border border-[#FFCCC7] p-3 rounded-xl text-center">
          <p className="text-xs text-[#CF1322] font-medium">Mã QR có hiệu lực trong</p>
          <p className="text-xl font-bold text-[#CF1322] font-mono mt-0.5">{formatTime(secondsLeft)}</p>
        </div>

        {/* QR Code Container */}
        <div className="bg-white p-5 rounded-2xl border border-[#E8EAEC] shadow-sm flex flex-col items-center">
          <div className="w-52 h-52 bg-gray-100 rounded-xl p-2 border border-gray-200 flex items-center justify-center">
            {/* Real VietQR Image / Canvas */}
            <img 
              src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=FINVIET_PAYMENT" 
              alt="VietQR Payment Code" 
              className="w-full h-full object-contain"
            />
          </div>
          <p className="text-xs text-[#6B7280] mt-3">Mở app Ngân hàng để quét mã QR</p>
          <p className="text-lg font-bold text-[#1677FF] mt-1">{(amount || 1068000).toLocaleString('vi-VN')}đ</p>
        </div>

        {/* Account Info Details */}
        <div className="bg-white p-4 rounded-xl border border-[#E8EAEC] space-y-2.5 text-xs">
          <div className="flex justify-between items-center">
            <span className="text-[#6B7280]">Ngân hàng</span>
            <span className="font-semibold text-[#1F2937]">MB Bank (Quân Đội)</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[#6B7280]">Số tài khoản</span>
            <div className="flex items-center gap-1.5">
              <span className="font-mono font-bold text-[#1F2937]">0347772719</span>
              <button onClick={() => handleCopy('0347772719', 'stk')} className="text-[#1677FF] font-semibold">
                {copiedKey === 'stk' ? '✓ Đã chép' : 'Sao chép'}
              </button>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[#6B7280]">Nội dung chuyển khoản</span>
            <div className="flex items-center gap-1.5">
              <span className="font-mono font-bold text-[#1F2937]">{orderId || 'SM1006260010'}</span>
              <button onClick={() => handleCopy(orderId || 'SM1006260010', 'content')} className="text-[#1677FF] font-semibold">
                {copiedKey === 'content' ? '✓ Đã chép' : 'Sao chép'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};`,
    apiSpec: `// ═══ API Polling & Webhook Specs ═══

/**
 * Polling kiểm tra trạng thái thanh toán (3s/lần)
 * GET /api/v1/payments/status?orderId={orderId}
 */
export interface PaymentStatusResponse {
  orderId: string;
  status: 'PENDING' | 'SUCCESS' | 'FAILED' | 'EXPIRED';
  transactionId?: string;
  paidAt?: string;
  amount: number;
}

/**
 * Quy tắc điều hướng:
 * - status === 'SUCCESS' ➔ Chuyển màn "Danh sách yêu cầu đăng ký" (Zone 3: ds-yeu-cau)
 * - status === 'FAILED' / 'EXPIRED' ➔ Chuyển màn "Quản lý đơn hàng" (Zone 4: qldh)
 */`
  },

  'trang-chu-dieu-huong': {
    componentName: 'TrangChuDieuHuongScreen',
    title: 'Trang chủ điều hướng HĐĐT & CKS',
    description: 'Trung tâm điều hướng chính khởi đầu, bao gồm 3 phân hệ: Đơn hàng, Phiếu đăng ký và Gói dịch vụ đang dùng.',
    reactCode: `import React from 'react';

export interface HubCardProps {
  title: string;
  desc: string;
  icon: React.ReactNode;
  colorClass: 'blue' | 'purple' | 'green';
  onClick: () => void;
}

export const TrangChuDieuHuongScreen: React.FC<{
  storeCode?: string;
  storePhone?: string;
  onNavigate: (target: 'qldh' | 'ds-yeu-cau' | 'goi-dang-dung') => void;
}> = ({ storeCode = 'CN0002105', storePhone = '0347772719', onNavigate }) => {
  return (
    <div className="flex flex-col min-h-screen bg-[#F4F5F6] w-[390px] mx-auto p-4 space-y-4">
      {/* Header Info Card */}
      <div className="bg-white p-4 rounded-2xl border border-[#E8EAEC] shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#E6F4FF] flex items-center justify-center text-[#1677FF]">
            📄
          </div>
          <div>
            <h1 className="text-base font-bold text-[#1F2937]">HĐĐT &amp; CKS</h1>
            <p className="text-xs text-[#6B7280]">Chọn trang bạn muốn sử dụng</p>
          </div>
        </div>
        <div className="mt-3 flex gap-2 pt-2 border-t border-[#F3F4F6]">
          <span className="px-2 py-0.5 bg-gray-100 text-[#4B5563] text-[11px] font-mono rounded font-medium">{storeCode}</span>
          <span className="px-2 py-0.5 bg-gray-100 text-[#4B5563] text-[11px] font-mono rounded font-medium">{storePhone}</span>
        </div>
      </div>

      {/* 3 Main Action Cards */}
      <div className="space-y-3">
        {/* Card 1: Danh sách đơn hàng */}
        <div
          onClick={() => onNavigate('qldh')}
          className="bg-white p-4 rounded-xl border border-[#E8EAEC] flex items-center gap-3.5 cursor-pointer hover:border-[#1677FF] hover:shadow-sm transition-all"
        >
          <div className="w-10 h-10 rounded-xl bg-[#E6F4FF] text-[#1677FF] flex items-center justify-center text-lg">
            🛒
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-bold text-[#1F2937]">Danh sách đơn hàng</h3>
            <p className="text-xs text-[#6B7280] mt-0.5">Xem và quản lý các đơn hàng của cửa hàng</p>
          </div>
          <span className="text-gray-400 text-sm">›</span>
        </div>

        {/* Card 2: Danh sách phiếu */}
        <div
          onClick={() => onNavigate('ds-yeu-cau')}
          className="bg-white p-4 rounded-xl border border-[#E8EAEC] flex items-center gap-3.5 cursor-pointer hover:border-[#9333EA] hover:shadow-sm transition-all"
        >
          <div className="w-10 h-10 rounded-xl bg-[#F3E8FF] text-[#9333EA] flex items-center justify-center text-lg">
            📋
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-bold text-[#1F2937]">Danh sách phiếu</h3>
            <p className="text-xs text-[#6B7280] mt-0.5">Xem và quản lý phiếu đăng ký CKS &amp; HĐĐT</p>
          </div>
          <span className="text-gray-400 text-sm">›</span>
        </div>

        {/* Card 3: Danh sách gói đang dùng */}
        <div
          onClick={() => onNavigate('goi-dang-dung')}
          className="bg-white p-4 rounded-xl border border-[#E8EAEC] flex items-center gap-3.5 cursor-pointer hover:border-[#059669] hover:shadow-sm transition-all"
        >
          <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] text-[#059669] flex items-center justify-center text-lg">
            📦
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-bold text-[#1F2937]">Danh sách gói đang dùng</h3>
            <p className="text-xs text-[#6B7280] mt-0.5">Tra cứu và theo dõi các gói CKS &amp; HĐĐT đang hoạt động</p>
          </div>
          <span className="text-gray-400 text-sm">›</span>
        </div>
      </div>
    </div>
  );
};`,
    apiSpec: `// ═══ API Merchant Profile ═══
GET /api/v1/merchant/hub-summary

export interface MerchantHubSummaryDTO {
  storeCode: string;
  phone: string;
  activeOrdersCount: number;
  pendingRequestsCount: number;
  activePackagesCount: number;
}`
  },

  'goi-dang-dung': {
    componentName: 'GoiDangDungScreen',
    title: 'Danh sách gói đang dùng',
    description: 'Màn hình theo dõi các gói cước Chữ ký số và Hóa đơn điện tử đang hoạt động, tra cứu số lượng và hạn dùng.',
    reactCode: `import React from 'react';

export interface ActivePackageInfo {
  cks: {
    status: 'active' | 'expiring_soon' | 'expired';
    expiryDate: string; // '28/05/2027'
    provider: string;   // 'VNPT-CA'
  };
  hddt: {
    status: 'registered';
    boughtCount: number; // 500
    usedCount: number;   // 124
    remainingCount: number; // 376
  };
}

export const GoiDangDungScreen: React.FC<{
  data?: ActivePackageInfo;
  onRenewCKS: () => void;
  onBuyMoreHDDT: () => void;
  onViewHistory: () => void;
}> = ({ data, onRenewCKS, onBuyMoreHDDT, onViewHistory }) => {
  return (
    <div className="flex flex-col min-h-screen bg-[#F4F5F6] w-[390px] mx-auto pb-10">
      <header className="bg-gradient-to-r from-[#0070ce] to-[#1677ff] text-white pt-11 pb-3 px-4 flex items-center gap-3">
        <button className="text-white text-lg p-1">‹</button>
        <h1 className="text-[17px] font-bold">Gói dịch vụ đang dùng</h1>
      </header>

      <div className="p-4 space-y-4">
        {/* Card 1: Chữ ký số */}
        <div className="bg-white p-4 rounded-2xl border border-[#E8EAEC] shadow-sm space-y-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#E6F4FF] text-[#1677FF] flex items-center justify-center text-sm font-bold">
                ✍
              </div>
              <h3 className="text-sm font-bold text-[#1F2937]">Chữ ký số</h3>
            </div>
            <span className="px-2 py-0.5 bg-[#DCFCE7] text-[#16A34A] text-[11px] font-semibold rounded-full">
              Còn hiệu lực
            </span>
          </div>

          <div className="border-t border-[#F3F4F6] pt-2.5 flex justify-between text-xs">
            <span className="text-[#6B7280]">Ngày hết hạn</span>
            <span className="font-mono font-bold text-[#1F2937]">28/05/2027</span>
          </div>

          <div className="border-t border-[#F3F4F6] pt-3 flex items-center justify-between">
            <button onClick={onViewHistory} className="text-xs font-semibold text-[#1677FF] hover:underline">
              Lịch sử đăng ký
            </button>
            <button onClick={onRenewCKS} className="px-3 py-1.5 bg-[#1677FF] text-white text-xs font-semibold rounded-lg hover:bg-[#4096FF]">
              Gia hạn
            </button>
          </div>
        </div>

        {/* Card 2: Hóa đơn điện tử */}
        <div className="bg-white p-4 rounded-2xl border border-[#E8EAEC] shadow-sm space-y-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center text-sm font-bold">
                📑
              </div>
              <h3 className="text-sm font-bold text-[#1F2937]">Hóa đơn điện tử</h3>
            </div>
            <span className="px-2 py-0.5 bg-[#E6F4FF] text-[#1677FF] text-[11px] font-semibold rounded-full">
              Đã đăng ký
            </span>
          </div>

          <div className="border-t border-[#F3F4F6] pt-2.5 space-y-1.5 text-xs">
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Số lượng đã mua</span>
              <span className="font-bold text-[#1F2937]">500 hóa đơn</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Số lượng đã dùng</span>
              <span className="font-bold text-[#1F2937]">124 hóa đơn</span>
            </div>
            <div className="flex justify-between text-[#059669]">
              <span>Còn lại</span>
              <span className="font-bold">376 hóa đơn</span>
            </div>
          </div>

          <div className="border-t border-[#F3F4F6] pt-3 flex items-center justify-between">
            <button onClick={onViewHistory} className="text-xs font-semibold text-[#1677FF] hover:underline">
              Lịch sử đăng ký
            </button>
            <button onClick={onBuyMoreHDDT} className="px-3 py-1.5 bg-[#059669] text-white text-xs font-semibold rounded-lg hover:bg-[#10B981]">
              Mua thêm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};`,
    apiSpec: `// ═══ API Gói Dịch Vụ Đang Dùng ═══
GET /api/v1/packages/active-subscriptions

export interface ActivePackagesResponse {
  cks: {
    subscriptionId: string;
    status: 'ACTIVE' | 'EXPIRING' | 'EXPIRED';
    provider: 'VNPT-CA' | 'VIETTEL-CA';
    expiredAt: string;        // '2027-05-28'
    remainingDays: number;
  };
  hddt: {
    subscriptionId: string;
    status: 'ACTIVE';
    totalPurchased: number;   // 500
    totalUsed: number;        // 124
    remaining: number;        // 376
  };
}`
  },

  'chi-tiet-don-hang': {
    componentName: 'ChiTietDonHangScreen',
    title: 'Chi tiết đơn hàng',
    description: 'Màn hình hiển thị chi tiết hóa đơn thanh toán, danh sách sản phẩm và lịch sử xử lý đơn.',
    reactCode: `import React from 'react';

export interface OrderDetailDTO {
  id: string;
  storeName: string;
  createdAt: string;
  status: 'SUCCESS' | 'PENDING' | 'CANCELLED';
  items: Array<{ name: string; quantity: number; price: number }>;
  totalAmount: number;
  paymentMethod: string;
}

export const ChiTietDonHangScreen: React.FC<{ orderId: string }> = ({ orderId = 'SM1006260010' }) => {
  return (
    <div className="flex flex-col min-h-screen bg-[#F4F5F6] w-[390px] mx-auto pb-10">
      <header className="bg-gradient-to-r from-[#0070ce] to-[#1677ff] text-white pt-11 pb-3 px-4 flex items-center gap-3">
        <button className="text-white text-lg p-1">‹</button>
        <h1 className="text-[17px] font-bold">Chi tiết đơn hàng</h1>
      </header>

      <div className="p-4 space-y-3.5">
        {/* Top Status */}
        <div className="bg-white p-4 rounded-xl border border-[#E8EAEC]">
          <div className="flex justify-between items-center">
            <span className="font-mono text-xs text-[#6B7280]">#{orderId}</span>
            <span className="px-2 py-0.5 bg-[#DCFCE7] text-[#16A34A] text-xs font-semibold rounded-full">
              Thành công
            </span>
          </div>
          <h2 className="text-lg font-bold text-[#1F2937] mt-2">3,234,000đ</h2>
          <p className="text-xs text-[#6B7280]">Hộ kinh doanh Hùng Huế</p>
        </div>

        {/* Product Items */}
        <div className="bg-white p-4 rounded-xl border border-[#E8EAEC] space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">Sản phẩm đã mua</h3>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span>Combo CKS + HĐĐT 2 Năm</span>
              <span className="font-semibold">1,980,000đ</span>
            </div>
            <div className="flex justify-between">
              <span>Gói HĐĐT 1,000 số</span>
              <span className="font-semibold">1,254,000đ</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};`,
    apiSpec: `// ═══ API Chi Tiết Đơn Hàng ═══
GET /api/v1/orders/{orderId}

export interface OrderDetailResponse {
  orderId: string;
  storeCode: string;
  storeName: string;
  paymentStatus: 'PAID' | 'UNPAID';
  items: Array<{
    sku: string;
    name: string;
    price: number;
    qty: number;
  }>;
  grandTotal: number;
  paidAt: string;
}`
  },

  'chon-goi-to-chuc': {
    componentName: 'ChonGoiToChucScreen',
    title: 'Bước 1 · Chọn gói — Tổ chức (Doanh nghiệp & Hộ KD)',
    description: 'Màn hình lựa chọn gói CKS & HĐĐT cho đối tượng Tổ chức / Doanh nghiệp có khấu trừ VAT.',
    reactCode: `import React, { useState } from 'react';
import { Step, ButtonDock } from '@/components/design-system';

export const ChonGoiToChucScreen: React.FC<{ onContinue: (pkgId: string) => void }> = ({ onContinue }) => {
  const [selectedPkgId, setSelectedPkgId] = useState<string>('org_combo_2y');

  const orgPackages = [
    { id: 'org_combo_1y', name: 'Gói Tổ Chức 1 Năm (500 HĐ + CKS)', price: 1650000, origPrice: 2200000 },
    { id: 'org_combo_2y', name: 'Gói Tổ Chức 2 Năm (1,000 HĐ + CKS)', price: 2850000, origPrice: 3800000, isPopular: true },
    { id: 'org_combo_3y', name: 'Gói Tổ Chức 3 Năm (2,000 HĐ + CKS)', price: 3950000, origPrice: 5200000 },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#F4F5F6] w-[390px] mx-auto pb-24">
      <header className="bg-gradient-to-r from-[#0070ce] to-[#1677ff] text-white pt-11 pb-3 px-4 flex items-center gap-3">
        <button className="text-white text-lg p-1">‹</button>
        <h1 className="text-[17px] font-bold">Đăng ký dịch vụ Tổ chức</h1>
      </header>
      <div className="bg-white px-4 py-3 border-b border-[#E8EAEC]">
        <Step currentStep={1} totalSteps={2} title="Chọn gói Tổ chức / Doanh nghiệp" />
      </div>
      <div className="p-4 space-y-3">
        <div className="bg-[#EFF6FF] border border-[#BFDBFE] p-3 rounded-xl text-xs text-[#1E40AF]">
          💡 Dành riêng cho Doanh nghiệp, Tổ chức &amp; Hộ kinh doanh nộp thuế theo phương pháp Khấu trừ (hỗ trợ tách riêng VAT).
        </div>
        {orgPackages.map(pkg => (
          <div
            key={pkg.id}
            onClick={() => setSelectedPkgId(pkg.id)}
            className={\`p-4 rounded-xl border bg-white cursor-pointer transition-all relative \${selectedPkgId === pkg.id ? 'border-[#1677FF] ring-1 ring-[#1677FF] bg-[#E6F4FF]/30' : 'border-[#E8EAEC]'}\`}
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-[#1F2937] text-sm">{pkg.name}</h3>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-[#1677FF] font-bold text-lg">{pkg.price.toLocaleString('vi-VN')}đ</span>
                  <span className="text-[#9CA3AF] text-xs line-through">{pkg.origPrice.toLocaleString('vi-VN')}đ</span>
                </div>
              </div>
              <input type="radio" checked={selectedPkgId === pkg.id} onChange={() => {}} className="accent-[#1677FF] mt-1" />
            </div>
          </div>
        ))}
      </div>
      <ButtonDock
        totalAmount={orgPackages.find(p => p.id === selectedPkgId)?.price || 0}
        buttonLabel="Tiếp tục sang thanh toán"
        onAction={() => onContinue(selectedPkgId)}
      />
    </div>
  );
};`,
    apiSpec: `// ═══ API Gói Tổ Chức ═══
GET /api/v1/packages?type=organization

export interface OrgPackageDTO {
  id: string;
  name: string;
  durationMonths: number;
  invoiceQuota: number;
  price: number;
  vatDeductible: true;
}`
  },

  'chon-goi-b': {
    componentName: 'ChonGoiFullCatalogScreen',
    title: 'Bước 1 · Chọn gói — Danh mục đầy đủ',
    description: 'Bản mở rộng hiển thị toàn bộ danh sách gói cước kèm bảng so sánh tính năng chi tiết.',
    reactCode: `import React from 'react';

export const ChonGoiFullCatalogScreen: React.FC = () => {
  return (
    <div className="w-[390px] min-h-[1538px] bg-[#F4F5F6] mx-auto pb-10">
      <header className="bg-gradient-to-r from-[#0070ce] to-[#1677ff] text-white pt-11 pb-3 px-4 flex items-center gap-3">
        <button className="text-white text-lg p-1">‹</button>
        <h1 className="text-[17px] font-bold">Bảng giá gói cước đầy đủ</h1>
      </header>
      <div className="p-4 space-y-4">
        <h2 className="text-sm font-bold text-[#1F2937]">Danh sách gói Combo &amp; Gói lẻ</h2>
        {/* Full catalog rows */}
      </div>
    </div>
  );
};`,
    apiSpec: `GET /api/v1/packages/catalog?view=full`
  },

  'ds-yeu-cau': {
    componentName: 'DanhSachYeuCauScreen',
    title: 'Danh sách yêu cầu đăng ký',
    description: 'Màn hình quản lý danh sách phiếu đăng ký CKS & HĐĐT, kèm bộ lọc trạng thái và phân trang.',
    reactCode: `import React, { useState } from 'react';
import { StatusCKS } from '@/components/design-system';

export interface RequestTicket {
  id: string;
  ticketCode: string;
  storeName: string;
  taxCode: string;
  packageName: string;
  createdAt: string;
  ticketStatus: 'cho_xu_ly' | 'da_duyet_ho_so' | 'thanh_cong' | 'tu_choi';
  statusLabel: string;
}

export const DanhSachYeuCauScreen: React.FC<{ onOpenFilter: () => void }> = ({ onOpenFilter }) => {
  const [tickets] = useState<RequestTicket[]>([
    {
      id: '1',
      ticketCode: 'YCKT00234',
      storeName: 'Hộ kinh doanh Hùng Huế',
      taxCode: '0316482910',
      packageName: 'Combo CKS + HĐĐT 2 Năm',
      createdAt: '10/06/2026 14:30',
      ticketStatus: 'cho_xu_ly',
      statusLabel: 'Chờ xử lý'
    },
    {
      id: '2',
      ticketCode: 'YCKT00233',
      storeName: 'Công ty TNHH May Mặc An Phú',
      taxCode: '0315892104',
      packageName: 'Chữ ký số SmartCA 1 Năm',
      createdAt: '08/06/2026 09:15',
      ticketStatus: 'da_duyet_ho_so',
      statusLabel: 'Đã duyệt hồ sơ'
    }
  ]);

  return (
    <div className="flex flex-col min-h-screen bg-[#F4F5F6] w-[390px] mx-auto pb-10">
      <header className="bg-gradient-to-r from-[#0070ce] to-[#1677ff] text-white pt-11 pb-3 px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button className="text-white text-lg p-1">‹</button>
          <h1 className="text-[17px] font-bold">Danh sách yêu cầu</h1>
        </div>
        <button onClick={onOpenFilter} className="p-2 relative bg-white/10 rounded-lg hover:bg-white/20">
          <span>🔍</span>
          <span className="absolute -top-1 -right-1 bg-[#FF4D4F] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">2</span>
        </button>
      </header>

      <div className="p-4 space-y-3">
        {tickets.map(t => (
          <div key={t.id} className="bg-white p-4 rounded-xl border border-[#E8EAEC] shadow-sm space-y-2">
            <div className="flex justify-between items-start">
              <span className="font-mono text-xs font-bold text-[#1677FF]">#{t.ticketCode}</span>
              <StatusCKS status={t.ticketStatus} label={t.statusLabel} />
            </div>
            <h3 className="font-bold text-sm text-[#1F2937]">{t.packageName}</h3>
            <div className="text-xs text-[#6B7280] space-y-1 pt-1 border-t border-[#F3F4F6]">
              <p>Điểm bán: <span className="text-[#1F2937] font-medium">{t.storeName}</span></p>
              <p>MST: <span className="font-mono">{t.taxCode}</span></p>
              <p>Ngày tạo: <span>{t.createdAt}</span></p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};`,
    apiSpec: `// ═══ API Danh Sách Yêu Cầu ═══
GET /api/v1/registration-requests?page=1&limit=20&ticketStatus=cho_xu_ly,da_duyet_ho_so

export interface RegistrationTicketDTO {
  id: string;
  ticketCode: string;
  storeCode: string;
  storeName: string;
  taxCode: string;
  packageName: string;
  ticketStatus: 'cho_xu_ly' | 'da_duyet_ho_so' | 'thanh_cong' | 'tu_choi';
  docStatus: 'dieu_chinh_ho_so' | 'cho_kiem_tra_ho_so' | 'da_duyet_ho_so';
  createdAt: string;
}`
  },

  'bo-loc-ds-yeu-cau': {
    componentName: 'BoLocDSYeuCauSpec',
    title: 'Bộ lọc — DS yêu cầu đăng ký (Spec kỹ thuật)',
    description: 'Đặc tả chi tiết bộ lọc bottom-sheet đa trạng thái (15 enum keys, 3 nhóm AND/OR và khoảng thời gian).',
    reactCode: `import React, { useState } from 'react';

export interface FilterState {
  fromDate: string;
  toDate: string;
  ticketStatus: string[];
  docStatus: string[];
  declStatus: string[];
}

export const BoLocBottomSheet: React.FC<{
  initialFilter: FilterState;
  onApply: (filters: FilterState) => void;
  onClose: () => void;
}> = ({ initialFilter, onApply, onClose }) => {
  const [filter, setFilter] = useState<FilterState>(initialFilter);

  const toggleStatus = (group: keyof FilterState, value: string) => {
    const current = (filter[group] as string[]) || [];
    const next = current.includes(value) ? current.filter(v => v !== value) : [...current, value];
    setFilter({ ...filter, [group]: next });
  };

  const totalSelected = filter.ticketStatus.length + filter.docStatus.length + filter.declStatus.length;

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex flex-col justify-end">
      <div className="bg-white rounded-t-3xl max-h-[85vh] flex flex-col overflow-hidden shadow-2xl">
        <div className="w-11 h-1.5 bg-gray-300 rounded-full mx-auto my-2.5" />
        <div className="flex justify-between items-center px-4 py-2 border-b border-gray-100">
          <h3 className="font-bold text-base text-[#1F2937]">Bộ lọc</h3>
          <button onClick={onClose} className="w-7 h-7 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center">✕</button>
        </div>
        <div className="p-4 overflow-y-auto space-y-4 flex-1">
          {/* Date range & Chips groups */}
        </div>
        <div className="p-4 border-t border-gray-100 flex gap-3 bg-white">
          <button onClick={() => setFilter({ fromDate: '', toDate: '', ticketStatus: [], docStatus: [], declStatus: [] })} className="flex-1 py-3 border border-gray-300 font-semibold rounded-xl text-sm">
            Đặt lại
          </button>
          <button onClick={() => onApply(filter)} className="flex-[2] py-3 bg-[#1677FF] text-white font-semibold rounded-xl text-sm">
            Áp dụng {totalSelected > 0 ? \`(\${totalSelected})\` : ''}
          </button>
        </div>
      </div>
    </div>
  );
};`,
    apiSpec: `// ═══ Query Parameters Format ═══
GET /api/v1/registration-requests?ticketStatus=cho_xu_ly,tu_choi&docStatus=da_duyet_ho_so&from=2026-06-01&to=2026-06-10

/**
 * 15 Trạng thái Enum chuẩn:
 * ticketStatus: ['cho_xu_ly', 'cho_doi_tac_xu_ly', 'doi_tac_dieu_chinh_ho_so', 'doi_tac_da_duyet_ho_so', 'da_kich_hoat_cks', 'cho_cqt_xu_ly', 'thanh_cong', 'tu_choi']
 * docStatus: ['dieu_chinh_ho_so', 'cho_kiem_tra_ho_so', 'da_duyet_ho_so']
 * declStatus: ['cqt_dang_xu_ly', 'dieu_chinh', 'ho_so_hoan_tat', 'tu_choi']
 */`
  },

  'qldh': {
    componentName: 'QuanLyDonHangScreen',
    title: 'Quản lý đơn hàng',
    description: 'Màn hình danh sách đơn hàng đã mua, hỗ trợ xem trạng thái thanh toán và mở chi tiết đơn.',
    reactCode: `import React, { useState } from 'react';

export interface OrderItem {
  id: string;
  orderCode: string;
  storeName: string;
  totalAmount: number;
  paymentStatus: 'PAID' | 'UNPAID' | 'FAILED';
  createdAt: string;
}

export const QuanLyDonHangScreen: React.FC<{ onSelectOrder: (orderId: string) => void }> = ({ onSelectOrder }) => {
  return (
    <div className="flex flex-col min-h-screen bg-[#F4F5F6] w-[390px] mx-auto pb-10">
      <header className="bg-gradient-to-r from-[#0070ce] to-[#1677ff] text-white pt-11 pb-3 px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button className="text-white text-lg p-1">‹</button>
          <h1 className="text-[17px] font-bold">Quản lý đơn hàng</h1>
        </div>
      </header>
      <div className="p-4 space-y-3">
        <div
          onClick={() => onSelectOrder('SM1006260010')}
          className="bg-white p-4 rounded-xl border border-[#E8EAEC] cursor-pointer hover:border-[#1677FF] transition-all space-y-2"
        >
          <div className="flex justify-between items-center">
            <span className="font-mono text-xs font-bold text-[#1F2937]">#SM1006260010</span>
            <span className="px-2 py-0.5 bg-[#DCFCE7] text-[#16A34A] text-xs font-semibold rounded-full">Đã thanh toán</span>
          </div>
          <p className="font-bold text-sm text-[#1F2937]">3,234,000đ</p>
          <p className="text-xs text-[#6B7280]">Hộ kinh doanh Hùng Huế · 10/06/2026</p>
        </div>
      </div>
    </div>
  );
};`,
    apiSpec: `GET /api/v1/orders?page=1&limit=20`
  }
};

function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function highlightInlineCss(cssText) {
  if (!cssText) return '';
  const declarations = cssText.split(';');
  const highlightedDecls = declarations.map(decl => {
    if (!decl.trim()) return '';
    const colonIdx = decl.indexOf(':');
    if (colonIdx === -1) return decl;
    
    const prop = decl.slice(0, colonIdx);
    let val = decl.slice(colonIdx + 1);
    
    // 1. Color values: rgb(...), rgba(...), #hex, hsl(...)
    val = val.replace(/(rgba?\([^\)]+\)|#[0-9a-fA-F]{3,8}|hsla?\([^\)]+\))/g, '<span class="scd-color-val">$1</span>');
    // 2. Numbers and units: 128px, 21px, 100%, 0.5, 0, 10ms
    val = val.replace(/\b(-?\d+(?:\.\d+)?)(px|rem|em|%|vh|vw|s|ms|deg|fr)?\b/g, '<span class="scd-num">$1$2</span>');
    // 3. CSS keywords: absolute, relative, fixed, flex, none, block, center, etc.
    val = val.replace(/\b(absolute|relative|fixed|sticky|flex|grid|block|inline-block|inline|none|hidden|center|start|end|space-between|space-around|space-evenly|auto|pointer|default|row|column|wrap|nowrap|bold|normal|italic|border-box|content-box|solid|dashed|dotted|transparent|cover|contain|inherit|initial|unset|visible|hidden|scroll)\b/g, '<span class="scd-css-kw">$1</span>');
    
    return `<span class="scd-css-prop">${prop}</span><span class="scd-op">:</span>${val}`;
  });
  
  return highlightedDecls.filter(Boolean).join('<span class="scd-op">;</span> ') + (cssText.trim().endsWith(';') ? '<span class="scd-op">;</span>' : '');
}

function highlightSyntax(rawCode, lang) {
  if (!rawCode) return '';
  const lines = rawCode.split('\n');
  return lines.map((line, idx) => {
    let highlighted = escapeHtml(line);

    if (lang === 'html') {
      // Comments <!-- ... -->
      highlighted = highlighted.replace(/(&lt;!--[\s\S]*?--&gt;)/g, '<span class="scd-comm">$1</span>');
      
      // Attributes with values: attr="value" or attr='value'
      highlighted = highlighted.replace(/\b([a-zA-Z0-9_\-:@]+)(=)("([^"]*)"|'([^']*)')/g, (m, attrName, eq, fullVal, doubleVal, singleVal) => {
        const quote = fullVal.startsWith('"') ? '"' : "'";
        const val = doubleVal !== undefined ? doubleVal : singleVal;
        
        if (attrName.toLowerCase() === 'style') {
          return `<span class="scd-attr">${attrName}</span><span class="scd-op">${eq}</span><span class="scd-quote">${quote}</span>${highlightInlineCss(val)}<span class="scd-quote">${quote}</span>`;
        } else if (attrName.toLowerCase() === 'class' || attrName.toLowerCase() === 'classname') {
          return `<span class="scd-attr">${attrName}</span><span class="scd-op">${eq}</span><span class="scd-val-class">${quote}${val}${quote}</span>`;
        } else if (attrName.toLowerCase() === 'id') {
          return `<span class="scd-attr">${attrName}</span><span class="scd-op">${eq}</span><span class="scd-val-id">${quote}${val}${quote}</span>`;
        } else {
          return `<span class="scd-attr">${attrName}</span><span class="scd-op">${eq}</span><span class="scd-val">${quote}${val}${quote}</span>`;
        }
      });
      
      // Boolean attributes: checked, disabled, readonly
      highlighted = highlighted.replace(/\s(disabled|checked|readonly|required|autofocus|multiple)\b/g, ' <span class="scd-attr">$1</span>');
      
      // Closing tags </tag> or </Component>
      highlighted = highlighted.replace(/(&lt;\/)([a-zA-Z0-9_\-]+)(&gt;)/g, (m, p1, p2, p3) => {
        const isComp = /^[A-Z]/.test(p2);
        return `<span class="scd-bracket">${p1}</span><span class="${isComp ? 'scd-comp' : 'scd-tag'}">${p2}</span><span class="scd-bracket">${p3}</span>`;
      });
      
      // Opening tags <tag or <Tag
      highlighted = highlighted.replace(/(&lt;)([a-zA-Z0-9_\-]+)([\s&>])/g, (m, p1, p2, p3) => {
        const isComp = /^[A-Z]/.test(p2);
        return `<span class="scd-bracket">${p1}</span><span class="${isComp ? 'scd-comp' : 'scd-tag'}">${p2}</span>${p3}`;
      });
      
      // Tag closers /&gt; or &gt;
      highlighted = highlighted.replace(/(\/&gt;|&gt;)/g, '<span class="scd-bracket">$1</span>');
    } else if (lang === 'react' || lang === 'api') {
      // Single line comments
      if (highlighted.trim().startsWith('//') || highlighted.trim().startsWith('/*') || highlighted.trim().startsWith('*')) {
        highlighted = `<span class="scd-comm">${highlighted}</span>`;
      } else {
        // Strings "..." '...' `...`
        highlighted = highlighted.replace(/("[\s\S]*?"|'[\s\S]*?'|`[\s\S]*?`)/g, '<span class="scd-val">$1</span>');
        // Keywords
        const keywords = ['import', 'from', 'export', 'default', 'interface', 'type', 'const', 'let', 'var', 'function', 'return', 'async', 'await', 'if', 'else', 'try', 'catch', 'finally', 'switch', 'case', 'break', 'new', 'typeof', 'as', 'true', 'false', 'null', 'undefined'];
        keywords.forEach(kw => {
          const reg = new RegExp(`\\b(${kw})\\b`, 'g');
          highlighted = highlighted.replace(reg, '<span class="scd-kw">$1</span>');
        });
        // Types
        const types = ['React', 'FC', 'useState', 'useEffect', 'useMemo', 'useCallback', 'string', 'number', 'boolean', 'any', 'void', 'Array', 'Record', 'Promise', 'Date'];
        types.forEach(tp => {
          const reg = new RegExp(`\\b(${tp})\\b`, 'g');
          highlighted = highlighted.replace(reg, '<span class="scd-type">$1</span>');
        });
        // JSX Components <Component or </Component
        highlighted = highlighted.replace(/(&lt;\/?)([A-Z][a-zA-Z0-9_]*)/g, '<span class="scd-bracket">$1</span><span class="scd-comp">$2</span>');
        // Props name=
        highlighted = highlighted.replace(/\b([a-zA-Z0-9_]+)(=)({|"|')/g, '<span class="scd-attr">$1</span><span class="scd-op">$2</span>$3');
        // Numbers
        highlighted = highlighted.replace(/\b(\d+)\b/g, '<span class="scd-num">$1</span>');
      }
    } else if (lang === 'tokens') {
      // CSS comments
      if (highlighted.trim().startsWith('/*') || highlighted.trim().startsWith('*')) {
        highlighted = `<span class="scd-comm">${highlighted}</span>`;
      } else {
        // CSS variables --var-name:
        highlighted = highlighted.replace(/(--[a-zA-Z0-9_\-]+)(:)/g, '<span class="scd-attr">$1</span><span class="scd-op">$2</span>');
        // Hex colors #1677FF
        highlighted = highlighted.replace(/(#[0-9a-fA-F]{3,8})/g, '<span class="scd-color-val"><span class="scd-swatch" style="background:$1"></span>$1</span>');
        // px / rem units
        highlighted = highlighted.replace(/\b(\d+(?:\.\d+)?)(px|rem|em|%)?\b/g, '<span class="scd-num">$1$2</span>');
      }
    }

    return `<div class="scd-line" data-line="${idx + 1}"><span class="scd-ln">${idx + 1}</span><span class="scd-code-text">${highlighted}</span></div>`;
  }).join('');
}

function getCleanScreenHtml(s) {
  const doc = s.iframe && s.iframe.contentDocument;
  if (!doc) return '<!-- Màn hình chưa hoàn tất tải DOM -->';
  const rootEl = doc.getElementById('root') || doc.body;
  if (!rootEl) return formatHtmlSnippet(doc.documentElement.outerHTML);

  // Tạo bản clone sâu để loại bỏ các artifact kỹ thuật
  const clone = rootEl.cloneNode(true);
  
  // Loại bỏ các thẻ script nội bộ và helper popovers
  clone.querySelectorAll('script, .comp-popover, .screen-overlay, .dev-inspect-highlight, link').forEach(el => el.remove());
  
  // Làm sạch các thuộc tính nội bộ của board
  const cleanAttributes = (node) => {
    if (node.nodeType === 1) {
      node.removeAttribute('data-od-id');
      Array.from(node.children).forEach(cleanAttributes);
    }
  };
  cleanAttributes(clone);

  return formatHtmlSnippet(clone.innerHTML);
}

let currentRawCode = '';

function getOrInitCodeDrawer() {
  if (screenCodeDrawer) return screenCodeDrawer;
  const el = document.createElement('div');
  el.className = 'screen-code-drawer';
  el.id = 'screen-code-drawer';
  el.setAttribute('data-od-id', 'screen-code-inspector');
  el.innerHTML =
    '<div class="scd-head">' +
      '<div style="flex:1;min-width:0;">' +
        '<div class="scd-title"><span>&lt;/&gt;</span> <span id="scd-title-text">Mã Nguồn Màn Hình</span> <span class="scd-badge-ts">React 18 + TS</span></div>' +
        '<div class="scd-meta" id="scd-meta-text">screens/chon-goi-a.html · 390×844px</div>' +
      '</div>' +
      '<button class="scd-close" id="scd-close-btn" title="Đóng (Escape)">✕</button>' +
    '</div>' +
    '<div class="scd-tabs">' +
      '<button class="scd-tab-btn active" data-tab="react">⚛ React / TSX</button>' +
      '<button class="scd-tab-btn" data-tab="html">&lt;/&gt; Clean HTML</button>' +
      '<button class="scd-tab-btn" data-tab="api">⚡ API &amp; Data Schema</button>' +
      '<button class="scd-tab-btn" data-tab="tokens">🎨 Tokens &amp; Specs</button>' +
    '</div>' +
    '<div class="scd-toolbar">' +
      '<div class="scd-search-box">' +
        '<span class="scd-search-ic">🔍</span>' +
        '<input type="text" id="scd-search-input" placeholder="Tìm kiếm thẻ HTML, component, props, DTOs..." />' +
        '<span id="scd-search-count" class="scd-search-count"></span>' +
      '</div>' +
      '<div class="scd-toolbar-actions">' +
        '<button class="scd-tool-btn" id="scd-btn-wrap" title="Bật/Tắt tự động xuống dòng">↵ Tự xuống dòng</button>' +
      '</div>' +
    '</div>' +
    '<div class="scd-chips-bar" id="scd-chips-bar"></div>' +
    '<div class="scd-body">' +
      '<div class="scd-code-scroll" id="scd-code-content"></div>' +
    '</div>' +
    '<div class="scd-footer">' +
      '<div class="scd-actions">' +
        '<button class="scd-btn scd-btn-primary" id="scd-btn-copy">📋 Copy Code Tab Này</button>' +
        '<button class="scd-btn scd-btn-ghost" id="scd-btn-copy-dto">⚡ Copy DTOs</button>' +
        '<a class="scd-btn scd-btn-ghost" id="scd-btn-open" target="_blank" href="#">↗ Mở Tab</a>' +
        '<button class="scd-btn scd-btn-ghost" id="scd-btn-download">⬇ Tải File</button>' +
      '</div>' +
      '<div style="font-size:11.5px;color:#64748b;" id="scd-lines-count">0 dòng</div>' +
    '</div>';
  document.body.appendChild(el);
  screenCodeDrawer = el;

  el.addEventListener('click', (e) => {
    if (e.target === el) closeScreenCodeInspector();
  });
  el.querySelector('#scd-close-btn').addEventListener('click', closeScreenCodeInspector);
  
  const tabBtns = el.querySelectorAll('.scd-tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCodeTab = btn.dataset.tab;
      renderCurrentCodeTab();
    });
  });

  // Wrap Toggle
  const wrapBtn = el.querySelector('#scd-btn-wrap');
  const codeScroll = el.querySelector('#scd-code-content');
  wrapBtn.addEventListener('click', () => {
    codeScroll.classList.toggle('wrap-lines');
    wrapBtn.classList.toggle('active');
  });

  // Search & Filter
  const searchInput = el.querySelector('#scd-search-input');
  const searchCount = el.querySelector('#scd-search-count');
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    const lineEls = codeScroll.querySelectorAll('.scd-line');
    let matchCount = 0;
    lineEls.forEach(lineEl => {
      const text = lineEl.textContent.toLowerCase();
      if (q && text.includes(q)) {
        lineEl.classList.add('highlight-match');
        matchCount++;
        if (matchCount === 1) {
          lineEl.scrollIntoView({ block: 'center', behavior: 'smooth' });
        }
      } else {
        lineEl.classList.remove('highlight-match');
      }
    });
    searchCount.textContent = q ? (matchCount + ' kết quả') : '';
  });

  el.querySelector('#scd-btn-copy').addEventListener('click', () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(currentRawCode).then(() => {
        const btn = el.querySelector('#scd-btn-copy');
        const orig = btn.textContent;
        btn.textContent = '✓ Đã Copy Code!';
        setTimeout(() => btn.textContent = orig, 1400);
      });
    }
  });

  el.querySelector('#scd-btn-copy-dto').addEventListener('click', () => {
    if (!currentCodeScreen) return;
    const spec = SCREEN_DEV_SPECS[currentCodeScreen.id];
    const text = (spec && spec.apiSpec) || '// Không có DTO riêng cho màn hình này';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        const btn = el.querySelector('#scd-btn-copy-dto');
        const orig = btn.textContent;
        btn.textContent = '✓ Đã chép DTOs!';
        setTimeout(() => btn.textContent = orig, 1400);
      });
    }
  });

  el.querySelector('#scd-btn-download').addEventListener('click', () => {
    if (!currentCodeScreen) return;
    const s = currentCodeScreen;
    let content = currentRawCode;
    let filename = (s.id || 'screen');
    if (currentCodeTab === 'react') {
      filename += '.tsx';
    } else if (currentCodeTab === 'html') {
      filename += '.html';
    } else if (currentCodeTab === 'api') {
      filename += '.schema.ts';
    } else {
      filename += '.tokens.css';
    }
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.download = filename;
    a.href = URL.createObjectURL(blob);
    a.click();
  });

  window.addEventListener('keydown', e => {
    if (e.key === 'Escape' && screenCodeDrawer && screenCodeDrawer.classList.contains('open')) {
      closeScreenCodeInspector();
    }
  });

  return el;
}

function updateComponentChipsBar(s) {
  if (!screenCodeDrawer) return;
  const bar = screenCodeDrawer.querySelector('#scd-chips-bar');
  if (!bar) return;

  const tagsMap = {
    'chon-goi-a': ['Step', 'Lightening', 'ButtonDock', 'AtomButton', 'Radio', 'Tabs'],
    'chon-goi-to-chuc': ['Step', 'OrganizationCard', 'ButtonDock', 'Alert', 'VAT'],
    'chon-goi-b': ['FullCatalog', 'Step', 'CompareTable', 'ButtonDock'],
    'thanh-toan': ['Step', 'OrderSummary', 'LockBanner', 'VietQR', 'AtomButton'],
    'xuat-hoa-don': ['TraCUMST', 'TextField', 'Form', 'Alert', 'AtomButton', 'Validation'],
    'ma-qr': ['VietQRImage', 'CountdownTimer', 'CopyButton', 'BankInfo', 'PollingStatus'],
    'trang-chu-dieu-huong': ['EntryHub', 'OrdersCard', 'TicketsCard', 'PackagesCard', 'StoreCode'],
    'goi-dang-dung': ['CKSStatusCard', 'HDDTStatusCard', 'Badge', 'RenewButton', 'BuyMoreButton'],
    'ds-yeu-cau': ['RequestList', 'FilterTrigger', 'StatusCKS', 'CardNgKCKS', 'Badge'],
    'bo-loc-ds-yeu-cau': ['BottomSheet', 'MultiSelectChips', 'DateRange', 'ResetButton', 'ApplyButton'],
    'qldh': ['OrdersList', 'StatusBadge', 'OrderCard', 'DetailTrigger'],
    'chi-tiet-don-hang': ['OrderDetailHeader', 'ProductItems', 'PaymentInfo', 'TimelineTracking']
  };

  const tags = tagsMap[s.id] || ['ScreenRoot', 'Header', 'Container', 'Card', 'Button'];
  bar.innerHTML = '<span class="scd-chips-label">Thành phần chính:</span>' +
    tags.map(t => `<button class="scd-chip-tag" data-tag="${t}">&lt;${t} /&gt;</button>`).join('');

  bar.querySelectorAll('.scd-chip-tag').forEach(btn => {
    btn.addEventListener('click', () => {
      const tag = btn.dataset.tag;
      const searchInput = screenCodeDrawer.querySelector('#scd-search-input');
      if (searchInput) {
        searchInput.value = tag;
        searchInput.dispatchEvent(new Event('input'));
      }
    });
  });
}

function formatHtmlSnippet(html) {
  if (!html) return '';
  let formatted = '';
  let indent = 0;
  const pad = '  ';
  const tokens = html.split(/(<[^>]+>)/g).filter(Boolean);
  tokens.forEach(tok => {
    if (tok.startsWith('</')) {
      indent = Math.max(0, indent - 1);
      formatted += pad.repeat(indent) + tok + '\n';
    } else if (tok.startsWith('<') && !tok.startsWith('<!')) {
      formatted += pad.repeat(indent) + tok + '\n';
      if (!tok.endsWith('/>') && !tok.startsWith('<input') && !tok.startsWith('<img') && !tok.startsWith('<br') && !tok.startsWith('<hr') && !tok.startsWith('<meta') && !tok.startsWith('<link')) {
        indent++;
      }
    } else {
      const txt = tok.trim();
      if (txt) formatted += pad.repeat(indent) + txt + '\n';
    }
  });
  return formatted.trim();
}

function renderCurrentCodeTab() {
  if (!currentCodeScreen || !screenCodeDrawer) return;
  const s = currentCodeScreen;
  const codeScroll = screenCodeDrawer.querySelector('#scd-code-content');
  const linesCountEl = screenCodeDrawer.querySelector('#scd-lines-count');
  const spec = SCREEN_DEV_SPECS[s.id];

  let rawCode = '';
  let lang = currentCodeTab;

  if (currentCodeTab === 'react') {
    lang = 'react';
    if (spec && spec.reactCode) {
      rawCode = spec.reactCode;
    } else {
      rawCode = 'import React from "react";\n\n' +
        '/**\n * Màn hình: ' + s.name + '\n * Kích thước: ' + s.w + ' × ' + s.h + ' px\n */\n' +
        'export const ' + (s.id.replace(/(^|-)([a-z0-9])/g, (_, p1, p2) => p2.toUpperCase())) + '_Screen: React.FC = () => {\n' +
        '  return (\n' +
        '    <div className="w-[' + s.w + 'px] min-h-[' + s.h + 'px] bg-[#F4F5F6] mx-auto relative">\n' +
        '      {/* Component UI */}\n' +
        '    </div>\n' +
        '  );\n' +
        '};\n';
    }
  } else if (currentCodeTab === 'html') {
    lang = 'html';
    rawCode = getCleanScreenHtml(s);
  } else if (currentCodeTab === 'api') {
    lang = 'api';
    if (spec && spec.apiSpec) {
      rawCode = spec.apiSpec;
    } else {
      rawCode = '// ═══ Data Schema & API Contract ═══\n\n' +
        '/**\n * Màn hình: ' + s.name + '\n * ID: ' + s.id + '\n */\n' +
        'export interface ' + (s.id.replace(/(^|-)([a-z0-9])/g, (_, p1, p2) => p2.toUpperCase())) + 'DTO {\n' +
        '  id: string;\n' +
        '  status: string;\n' +
        '  createdAt: string;\n' +
        '}\n';
    }
  } else if (currentCodeTab === 'tokens') {
    lang = 'tokens';
    if (spec && spec.tokens) {
      rawCode = spec.tokens;
    } else {
      rawCode = '/* ═══ Design Tokens & Layout Specs ═══ */\n\n' +
        ':root {\n' +
        '  --screen-id: "' + s.id + '";\n' +
        '  --screen-width: ' + s.w + 'px;\n' +
        '  --screen-height: ' + s.h + 'px;\n' +
        '  --color-primary: #1677FF;\n' +
        '  --color-surface: #FFFFFF;\n' +
        '  --color-text-primary: #1F2937;\n' +
        '  --color-text-secondary: #6B7280;\n' +
        '  --radius-card: 12px;\n' +
        '  --font-family: "Helvetica Neue", Inter, sans-serif;\n' +
        '}\n';
    }
  }

  currentRawCode = rawCode;
  codeScroll.innerHTML = highlightSyntax(rawCode, lang);

  const lineCount = rawCode ? rawCode.split('\n').length : 0;
  if (linesCountEl) {
    linesCountEl.textContent = lineCount + ' dòng · ' + lang.toUpperCase();
  }

  // Reset search
  const searchInput = screenCodeDrawer.querySelector('#scd-search-input');
  const searchCount = screenCodeDrawer.querySelector('#scd-search-count');
  if (searchInput) searchInput.value = '';
  if (searchCount) searchCount.textContent = '';

  updateComponentChipsBar(s);
}

W.openScreenCodeInspector = function (s) {
  if (!s) return;
  currentCodeScreen = s;
  const drawer = getOrInitCodeDrawer();
  drawer.querySelector('#scd-title-text').textContent = 'Mã Nguồn: ' + s.name;
  drawer.querySelector('#scd-meta-text').textContent = (s.src || s.id) + ' · ' + s.w + '×' + s.h + 'px';
  const openBtn = drawer.querySelector('#scd-btn-open');
  if (openBtn) {
    openBtn.href = s.src || '#';
    if (!s.src) openBtn.style.display = 'none';
    else openBtn.style.display = 'inline-flex';
  }
  currentCodeTab = 'react';
  const tabBtns = drawer.querySelectorAll('.scd-tab-btn');
  tabBtns.forEach(b => {
    if (b.dataset.tab === 'react') b.classList.add('active');
    else b.classList.remove('active');
  });
  renderCurrentCodeTab();
  drawer.classList.add('open');
};

function closeScreenCodeInspector() {
  if (screenCodeDrawer) {
    screenCodeDrawer.classList.remove('open');
  }
}
W.closeScreenCodeInspector = closeScreenCodeInspector;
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