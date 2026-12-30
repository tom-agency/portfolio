// Mobile: note on Figma project previews that may not load
(function () {
  var mq = window.matchMedia('(max-width: 767px)');
  var TEXT = 'Can’t view this project? Please open it on a desktop computer, or update your browser to the latest version.';
  function sync() {
    document.querySelectorAll('.figma-note').forEach(function (n) {
      var f = n.nextElementSibling;
      if (!mq.matches || !f || f.tagName !== 'IFRAME' || !/figma\.com|axshare\.com/.test(f.src)) n.remove();
    });
    if (!mq.matches) return;
    document.querySelectorAll('iframe[src*="figma.com"], iframe[src*="axshare.com"]').forEach(function (f) {
      if (f.closest('[role="dialog"][aria-label="Testimonial"]')) return;
      var p = f.previousElementSibling;
      if (p && p.className === 'figma-note') return;
      var n = document.createElement('p');
      n.className = 'figma-note';
      n.textContent = f.src.indexOf('axshare.com') > -1 ? 'Please view this project on a desktop computer.' : TEXT;
      n.style.cssText = 'margin:0 0 8px;padding:12px 68px;border-radius:8px;background:#fff4e5;color:#5c3b00;font:14px/1.4 Lato,sans-serif;text-align:center;';
      f.parentNode.insertBefore(n, f);
    });
  }
  new MutationObserver(sync).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
  mq.addEventListener && mq.addEventListener('change', sync);
})();
