/* Loader chung: đọc cấu hình màn từ <body data-screen>, render vào #root.
 * Kinds: win (crop composite LuNgNgKM) · comp (mount 1 component React)
 *        filter-on-list · filter-result · filter-result-qldh · spec-panel · components-lib
 * Expose window.__ODScreen.capture() trả PNG dataURL (dùng cho nút ⬇ PNG trên board). */
(function () {
  const cfg = JSON.parse(document.body.dataset.screen);
  const root = document.getElementById('root');
  root.style.width = cfg.w + 'px';
  root.style.height = cfg.h + 'px';
  const NS = window.OnboardingCKSHTDesignSystem_fe2992 || {};
  const W = window.ODWidgets || {};
  const SEC_W = 13471, SEC_H = 3747;

  function mountComp(name) {
    const inner = document.createElement('div');
    inner.className = 'inner';
    inner.style.cssText = 'left:0;top:0;width:' + cfg.w + 'px;height:' + cfg.h + 'px';
    root.appendChild(inner);
    if (NS[name] && window.React && window.ReactDOM) {
      ReactDOM.createRoot(inner).render(React.createElement(NS[name]));
    } else {
      inner.textContent = 'Thiếu component ' + name;
    }
  }

  function mountWin(rect) {
    const staging = document.createElement('div');
    staging.style.cssText = 'position:absolute;left:-99999px;top:0;width:' + SEC_W + 'px;height:' + SEC_H + 'px;overflow:hidden';
    document.body.appendChild(staging);
    if (NS.LuNgNgKM && window.React && window.ReactDOM) {
      ReactDOM.createRoot(staging).render(React.createElement(NS.LuNgNgKM));
    }
    let tries = 0;
    (function fill() {
      if (!staging.firstElementChild) {
        if (++tries > 120) { root.textContent = 'LuNgNgKM không render được.'; return; }
        return setTimeout(fill, 80);
      }
      const clone = staging.firstElementChild.cloneNode(true);
      const inner = document.createElement('div');
      inner.className = 'inner';
      inner.style.cssText = 'left:' + (-rect.x) + 'px;top:' + (-rect.y) + 'px;width:' + SEC_W + 'px;height:' + SEC_H + 'px';
      inner.appendChild(clone);
      root.appendChild(inner);
      staging.remove();

      // Màn Chọn gói: Thêm nút Quay lại + Tiếp tục fix bottom chuẩn design system
      if (cfg.id === 'chon-goi-a' || cfg.id === 'chon-goi-to-chuc') {
        const dock = document.createElement('div');
        dock.className = 'fbo-bottom-dock-2btn';
        dock.style.cssText = 'position:absolute;left:0;right:0;bottom:0;height:98px;background:#ffffff;border-top:1px solid #d3d9e0;display:flex;flex-direction:column;z-index:99;box-sizing:border-box;font-family:"Helvetica Neue",Inter,-apple-system,sans-serif;';
        dock.innerHTML =
          '<div style="display:flex;gap:8px;padding:12px 16px 0;align-items:center;box-sizing:border-box;">' +
            '<button class="fbo-dock-btn-back" style="flex:1;height:40px;border-radius:8px;border:1px solid #d1d5d9;background:#ffffff;color:#1f2937;font-size:14px;font-weight:500;cursor:pointer;font-family:inherit;transition:all 0.15s;outline:none;" onmouseover="this.style.borderColor=\'#1677ff\';this.style.color=\'#1677ff\'" onmouseout="this.style.borderColor=\'#d1d5d9\';this.style.color=\'#1f2937\'" onclick="if(window.parent&&window.parent.__ODBoard&&window.parent.__ODBoard.selectAndFocus){window.parent.__ODBoard.selectAndFocus(\'qldh\')}else{history.back()}">Quay lại</button>' +
            '<button class="fbo-dock-btn-next" style="flex:1;height:40px;border-radius:8px;border:1px solid #1677ff;background:#1677ff;color:#ffffff;font-size:14px;font-weight:500;cursor:pointer;font-family:inherit;transition:all 0.15s;outline:none;" onmouseover="this.style.background=\'#4096ff\'" onmouseout="this.style.background=\'#1677ff\'" onclick="if(window.parent&&window.parent.__ODBoard&&window.parent.__ODBoard.selectAndFocus){window.parent.__ODBoard.selectAndFocus(\'chon-goi-b\')}else{location.href=\'chon-goi-b.html\'}">Tiếp tục</button>' +
          '</div>' +
          '<div style="height:34px;display:flex;align-items:center;justify-content:center;">' +
            '<div style="width:134px;height:5px;border-radius:100px;background:rgb(38,38,37);margin:14px auto 0;"></div>' +
          '</div>';
        root.appendChild(dock);
      }
    })();
  }

  switch (cfg.kind) {
    case 'comp': mountComp(cfg.comp); break;
    case 'win': mountWin(cfg.rect); break;
    case 'filter-on-list':
      W.renderFilterOnList(root, cfg.comp, W.buildFilterSheet(W[cfg.groups + '_GROUPS'], 2));
      break;
    case 'filter-result': W.renderResultDSYC(root); break;
    case 'filter-result-qldh': W.renderResultQLDH(root); break;
    case 'spec-panel': W.renderSpecPanel(root); break;
    case 'components-lib': W.renderComponentsLib(root); break;
    case 'order-detail': W.renderOrderDetail(root, cfg.order); break;
    case 'entry-hub': W.renderEntryHub(root, cfg.hub); break;
    case 'goi-dang-dung': W.renderGoiDangDung(root, cfg.packages); break;
    case 'goi-dang-dung-empty': W.renderGoiDangDungEmpty(root); break;
    default: root.textContent = 'Kind không hỗ trợ: ' + cfg.kind;
  }

  // Sửa wording nhanh: double-click chữ để chỉnh, tự lưu theo màn (localStorage).
  const WKEY = 'od_screen_wording_' + (cfg.id || location.pathname);
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(WKEY) || '{}'); } catch (e) {}
  function domPath(el) {
    const parts = [];
    let cur = el;
    while (cur && cur !== root && parts.length < 12) {
      const p = cur.parentElement;
      if (!p) break;
      parts.unshift(cur.tagName + ':' + Array.prototype.indexOf.call(p.children, cur));
      cur = p;
    }
    return parts.join('/');
  }
  setTimeout(() => {
    Object.keys(saved).forEach((path) => {
      let cur = root;
      for (const seg of path.split('/')) {
        const idx = Number(seg.split(':')[1]);
        cur = cur && cur.children[idx];
      }
      if (cur && saved[path]) cur.textContent = saved[path];
    });
  }, 900);
  document.addEventListener('dblclick', (e) => {
    const t = e.target;
    if (!t || !root.contains(t) || t.tagName === 'IMG' || t.tagName === 'svg' || t.tagName === 'path') return;
    e.preventDefault();
    t.contentEditable = 'true';
    t.focus();
    const done = () => {
      t.contentEditable = 'false';
      saved[domPath(t)] = t.textContent;
      try { localStorage.setItem(WKEY, JSON.stringify(saved)); } catch (err) {}
    };
    t.onblur = done;
    t.onkeydown = (evt) => { if (evt.key === 'Enter' && !evt.shiftKey) { evt.preventDefault(); t.blur(); } if (evt.key === 'Escape') t.blur(); };
  });

  // Hỗ trợ click vào thẻ đơn hàng trên màn QLDH để xem chi tiết đơn hàng
  if (cfg.id === 'qldh' || cfg.comp === 'QuanLyDonHang') {
    setTimeout(() => {
      root.addEventListener('click', (e) => {
        if (e.target.isContentEditable) return;
        const isCard = e.target.closest('.fm-card') || e.target.closest('[style*="border-radius: 12px"]') || e.target.closest('[style*="borderRadius: 12"]');
        const hasText = e.target.textContent && (e.target.textContent.includes('Hùng Huế') || e.target.textContent.includes('SM1006260010') || e.target.textContent.includes('Đang xử lý') || e.target.textContent.includes('3,000đ') || e.target.textContent.includes('3,234,000đ'));
        if (isCard || hasText) {
          if (window.parent && window.parent.__ODBoard && window.parent.__ODBoard.selectAndFocus) {
            window.parent.__ODBoard.selectAndFocus('chi-tiet-don-hang');
          } else {
            window.location.href = 'chi-tiet-don-hang.html';
          }
        }
      });
    }, 600);
  }

  window.__ODScreen = {
    cfg,
    capture: async function () {
      const ratio = Math.min(2, 3200 / Math.max(cfg.w, cfg.h));
      // Màn 'win' chứa nguyên bản sao composite bị clip — bỏ node ngoài khung
      // nhìn để serialize nhanh (giây thay vì chục giây).
      const filter = (node) => {
        if (node === root || !node.getBoundingClientRect) return true;
        const r = node.getBoundingClientRect();
        return !(r.right < -4 || r.left > cfg.w + 4 || r.bottom < -4 || r.top > cfg.h + 4);
      };
      const svgUrl = await htmlToImage.toSvg(root, { width: cfg.w, height: cfg.h, skipFonts: true, filter });
      let raw = decodeURIComponent(svgUrl.replace('data:image/svg+xml;charset=utf-8,', ''));
      const si = raw.indexOf('style="');
      const sj = raw.indexOf('"', si + 7);
      raw = raw.slice(0, sj) + ';margin:0;left:0px;top:0px;inset:0px auto auto 0px;box-shadow:none' + raw.slice(sj);
      return await new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(cfg.w * ratio);
          canvas.height = Math.round(cfg.h * ratio);
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.scale(ratio, ratio);
          ctx.drawImage(img, 0, 0);
          resolve(canvas.toDataURL('image/png'));
        };
        img.onerror = () => reject(new Error('Không render được ảnh SVG'));
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(raw);
      });
    }
  };
})();
