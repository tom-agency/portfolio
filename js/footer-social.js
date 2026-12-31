// Footer: thứ tự icon Messenger, Facebook, TikTok, YouTube; cột link có thêm "Chat with us"
(function () {
  var CHAT = 'https://m.me/TOMCreativeAgency';
  var ORDER = ['Messenger', 'Facebook', 'TikTok', 'YouTube'];
  var EXTRA = {
    TikTok: ['https://www.tiktok.com/@tomdezign', 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z'],
    Messenger: [CHAT, 'M12 0C5.24 0 0 4.952 0 11.64c0 3.499 1.434 6.521 3.769 8.61a.96.96 0 0 1 .323.683l.065 2.135a.96.96 0 0 0 1.347.85l2.381-1.053a.96.96 0 0 1 .641-.046A13 13 0 0 0 12 23.28c6.76 0 12-4.952 12-11.64S18.76 0 12 0m6.806 7.44c.522-.03.971.567.63 1.094l-4.178 6.457a.707.707 0 0 1-.977.208l-3.87-2.504a.44.44 0 0 0-.49.007l-4.363 3.01c-.637.438-1.415-.317-.995-.966l4.179-6.457a.706.706 0 0 1 .977-.21l3.87 2.505c.15.097.344.094.491-.007l4.362-3.008a.7.7 0 0 1 .364-.13']
  };

  function icons(row) {
    var yt = row.querySelector('a[aria-label="YouTube"]');
    if (!yt) return;
    var size = yt.querySelector('svg').getAttribute('width');
    Object.keys(EXTRA).forEach(function (name) {
      if (row.querySelector('a[aria-label="' + name + '"]')) return;
      var a = yt.cloneNode(false);
      a.href = EXTRA[name][0];
      a.setAttribute('aria-label', name);
      a.innerHTML = '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size + '" aria-hidden="true"><path d="' + EXTRA[name][1] + '"/></svg>';
      a.querySelector('path').style.fill = getComputedStyle(yt.querySelector('path')).fill;
      row.appendChild(a);
    });
    var now = [].map.call(row.children, function (a) { return a.getAttribute('aria-label'); });
    if (now.join() === ORDER.join()) return;
    ORDER.forEach(function (name) {
      var a = row.querySelector('a[aria-label="' + name + '"]');
      if (a) row.appendChild(a);
    });
  }

  // Sitemap, Why Tom Agency, Chat with us, Order now
  function links() {
    document.querySelectorAll('footer a[href*="about-us"]').forEach(function (about) {
      var item = about.closest('li') || about;
      var list = item.parentElement;
      if (list.querySelector('[data-chat]')) return;
      if (item.previousElementSibling) item.previousElementSibling.style.display = 'none'; // Portfolio
      var chat = item.cloneNode(true);
      var a = chat.tagName === 'A' ? chat : chat.querySelector('a');
      chat.setAttribute('data-chat', '');
      a.href = CHAT;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = 'Chat with an expert';
      item.after(chat);
    });
  }

  setInterval(function () {
    document.querySelectorAll('.social').forEach(icons);
    links();
  }, 500);
})();
