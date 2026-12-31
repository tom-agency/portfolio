// Đo lượt xem dự án (TR-04)
document.addEventListener('click', function (e) {
  var card = e.target.closest('[aria-label^="Open project"]');
  if (!card) return;
  var n = card.getAttribute('aria-label').replace('Open project', '').trim();
  var names = ['LPBank', 'FPT', 'KiotViet', 'Frenz', 'Clevai', 'Tom Agency'];
  gtag('event', 'project_view', { project_name: names[n - 1] || n });
}, true);
