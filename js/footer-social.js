// Footer: thứ tự icon Messenger, LinkedIn, Facebook, YouTube; cột link có thêm "Chat with us"
(function () {
  var CHAT = 'https://m.me/TOMCreativeAgency';
  var ORDER = ['Messenger', 'LinkedIn', 'Facebook', 'YouTube'];
  var EXTRA = {
    LinkedIn: ['https://www.linkedin.com/in/tomagency-vn', 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'],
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
