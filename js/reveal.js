// Hiện các thành phần khi người xem cuộn (hoặc kéo) tới. Muốn thêm/bớt thì sửa TARGETS.
(function () {
  if (!('IntersectionObserver' in window)) return;
  var TARGETS = [
    // Desktop
    '.page section .grp', '.page a.card', '.page footer .grp', '.page button.av',
    // Mobile
    '.m .m-title', '.m-svc', '.m-sub', '.m-tabs', '.m-cards > *', '.m-more',
    '.m-video > p', '.m-video > button', '.m-slides', '.m-foot-body > *'
  ].join(',');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-visible');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  var seen = new WeakSet();
  function scan() {
    document.querySelectorAll(TARGETS).forEach(function (el) {
      if (seen.has(el)) {
        // React có thể ghi đè class khi vẽ lại
        if (el.dataset.shown && !el.classList.contains('is-visible')) el.classList.add('reveal', 'is-visible');
        return;
      }
      seen.add(el);
      el.classList.add('reveal');
      el.addEventListener('transitionend', function () { el.dataset.shown = '1'; });
      io.observe(el);
    });
  }
  new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  scan();
})();
