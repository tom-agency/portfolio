// Gắn tên dịch vụ vào link Order now ở mục Services
(function () {
  function tag(e) {
    var a = e.target.closest && e.target.closest('a.outline, a.btn-outline');
    if (!a || !a.parentElement || a.href.indexOf('/order-now') < 0) return;
    var m = a.parentElement.innerText.match(/^\s*(Product|Motion|Branding)\b/i);
    if (!m) return;
    var u = new URL(a.href);
    u.searchParams.set('service', m[1].toLowerCase());
    a.href = u.href;
  }
  ['pointerdown', 'click'].forEach(function (t) { document.addEventListener(t, tag, true); });
})();
