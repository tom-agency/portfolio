// Back của trình duyệt đóng khung xem (giống nút X) thay vì rời trang
(function () {
  function btn() { return document.querySelector('.doc button[aria-label="Close"]'); }
  function pushed() { return history.state && history.state.viewer; }
  new MutationObserver(function () {
    var b = btn();
    if (b && !b.dataset.focused) { b.dataset.focused = '1'; b.focus({ preventScroll: true }); }
    if (btn() && !pushed()) history.pushState({ viewer: 1 }, '');
    else if (!btn() && pushed()) history.back();
  }).observe(document.body, { childList: true, subtree: true });
  addEventListener('popstate', function () {
    var b = btn();
    if (b && !pushed()) {
      b.click();
      // đang xem PDF: nút đóng chỉ quay về danh sách, nên ghi lại một bước cho lần Back kế tiếp
      setTimeout(function () { if (btn() && !pushed()) history.pushState({ viewer: 1 }, ''); }, 100);
    }
  });
})();
