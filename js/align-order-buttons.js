// Desktop: giữ 3 nút Order now của mục dịch vụ thẳng hàng (kể cả khi trang được dịch)
(function () {
  var timer;
  function align() {
    var btns = [].slice.call(document.querySelectorAll('a.pill.outline[href*="order-now"]'), 0, 3);
    if (btns.length < 3) return;
    // Vị trí gốc của mỗi nút = vị trí hiện tại trừ phần đã dịch xuống
    var tops = btns.map(function (b) { return b.getBoundingClientRect().top - (parseFloat(b.style.top) || 0); });
    var max = Math.max.apply(null, tops);
    btns.forEach(function (b, i) {
      b.style.transition = 'background-color .2s, color .2s';
      b.style.position = 'relative';
      b.style.top = window.innerWidth < 768 ? '' : (max - tops[i]) + 'px';
    });
  }
  setInterval(align, 500);
  function later() { clearTimeout(timer); timer = setTimeout(align, 100); }
  new MutationObserver(later).observe(document.body, { childList: true, subtree: true, characterData: true });
  window.addEventListener('resize', later);
  window.addEventListener('load', later);
  if (document.fonts) document.fonts.ready.then(later);
  later();
})();
