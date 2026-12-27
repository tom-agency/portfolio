// Hộp đồng ý cookie (dùng chung lựa chọn cho cả ba trang)
(function () {
  var saved = null;
  try { saved = localStorage.getItem('tom_consent'); } catch (e) {}
  if (saved) return;
  var box = document.createElement('div');
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', 'Cookie consent');
  box.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;max-width:560px;margin:0 auto;z-index:2147483647;background:#fff;color:#222;border-radius:12px;box-shadow:0 6px 30px rgba(0,0,0,.18);padding:16px;font:14px/1.5 Lato,sans-serif;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:flex-end';
  var text = document.createElement('p');
  text.textContent = 'We use Google Analytics cookies to understand how visitors use this site. Do you accept them?';
  text.style.cssText = 'margin:0;flex:1 1 100%';
  box.appendChild(text);
  ['Reject', 'Accept'].forEach(function (label) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.style.cssText = 'min-width:112px;padding:10px 16px;border-radius:999px;border:1px solid #2176ff;cursor:pointer;font:inherit;background:' + (label === 'Accept' ? '#2176ff;color:#fff' : '#fff;color:#2176ff');
    b.onclick = function () {
      var v = label === 'Accept' ? 'granted' : 'denied';
      try { localStorage.setItem('tom_consent', v); } catch (e) {}
      gtag('consent', 'update', { analytics_storage: v });
      box.remove();
    };
    box.appendChild(b);
  });
  document.body.appendChild(box);
})();
