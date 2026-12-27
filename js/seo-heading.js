// h1 có thêm tên và chức danh cho công cụ tìm kiếm / trình đọc màn hình (không đổi giao diện)
(function () {
  function fix() {
    var h = document.querySelector('h1');
    if (!h || h.querySelector('[data-seo]')) return;
    var s = document.createElement('span');
    s.setAttribute('data-seo', '');
    s.textContent = ' I\u2019m Hung Le Duc, Journey Designer';
    s.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap';
    h.appendChild(s);
  }
  new MutationObserver(fix).observe(document.getElementById('root'), { childList: true, subtree: true });
  fix();
})();

// Nhớ vị trí đang xem và khôi phục khi quay lại từ Order now / About us
(function () {
  var KEY = 'tom-scroll';
  addEventListener('pagehide', function () {
    try { sessionStorage.setItem(KEY, String(Math.round(scrollY))); } catch (e) {}
  });
  var nav = performance.getEntriesByType('navigation')[0];
  var back = (nav && nav.type === 'back_forward') || /\/(order-now|about-us)/.test(document.referrer);
  var y = 0;
  try { y = +sessionStorage.getItem(KEY) || 0; } catch (e) {}
  if (!back || !y) return;
  var tries = 0, stop = false;
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (t) {
    addEventListener(t, function () { stop = true; }, { once: true, passive: true });
  });
  (function go() {
    if (stop) return;
    if (document.documentElement.scrollHeight >= y + innerHeight) scrollTo({ top: y, behavior: 'instant' });
    if (++tries < 20) setTimeout(go, 100);
  })();
})();
