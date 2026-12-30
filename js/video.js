new MutationObserver(() => {
  document.querySelectorAll('.vplayer iframe').forEach(f => {
    if (!f.dataset.fixed) {
      f.dataset.fixed = '1';
      const url = new URL(f.src);
      url.searchParams.set('autoplay', '1');
      url.searchParams.set('mute', '1');
      url.searchParams.set('muted', '1');
      url.searchParams.set('playsinline', '1');
      f.src = url.toString();
    }
  });
}).observe(document.body, { childList: true, subtree: true });
