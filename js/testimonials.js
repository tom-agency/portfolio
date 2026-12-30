// Testimonials: bấm "Read more" -> xem trực tiếp trong popup
(function () {
  function embedUrl(href) {
    var u = new URL(href, location.href), h = u.hostname.replace(/^www\./, ''), m;
    if (h === 'figma.com') return 'https://www.figma.com/embed?embed_host=tomagency&url=' + encodeURIComponent(u.href);
    if (h === 'youtube.com' || h === 'youtu.be') {
      var id = h === 'youtu.be' ? u.pathname.slice(1) : u.searchParams.get('v');
      if (id) return 'https://www.youtube.com/embed/' + id + '?autoplay=1&rel=0';
    }
    if (h === 'facebook.com') return 'https://www.facebook.com/plugins/post.php?show_text=true&width=500&href=' + encodeURIComponent(u.href);
    if ((m = u.href.match(/drive\.google\.com\/file\/d\/([\w-]+)/))) return 'https://drive.google.com/file/d/' + m[1] + '/preview';
    if ((m = u.href.match(/docs\.google\.com\/(document|presentation|spreadsheets)\/d\/([\w-]+)/))) return 'https://docs.google.com/' + m[1] + '/d/' + m[2] + '/preview';
    return u.href;
  }

  function openPopup(href) {
    var narrow = /facebook\.com/.test(href);
    var back = document.createElement('div');
    back.setAttribute('role', 'dialog');
    back.setAttribute('aria-modal', 'true');
    back.setAttribute('aria-label', 'Testimonial');
    back.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:16px;';

    var box = document.createElement('div');
    box.style.cssText = 'position:relative;width:100%;max-width:' + (narrow ? '532px' : '1100px') + ';height:min(80vh,720px);background:#fff;border-radius:12px;padding:64px 16px 16px;box-sizing:border-box;';

    var close = document.createElement('button');
    close.type = 'button';
    close.textContent = '✕';
    close.setAttribute('aria-label', 'Close');
    close.style.cssText = 'position:absolute;top:11px;right:14px;width:42px;height:42px;border:0;border-radius:50%;background:#fff;color:#333;font-size:18px;cursor:pointer;box-shadow:0 2px 12px rgba(0,0,0,.22);';

    var frame;
    if (/\.(webp|jpe?g|png|gif)(\?.*)?$/i.test(href)) {
      // Ảnh: co giãn vừa khung popup, không bị cắt
      frame = document.createElement('img');
      frame.src = href;
      frame.alt = 'Testimonial';
      frame.style.cssText = 'display:block;width:auto;height:auto;max-width:calc(100vw - 32px);max-height:calc(100vh - 140px);border-radius:8px;';
      // Khung ôm sát ảnh, không còn viền trắng; nút ✕ nằm phía trên ảnh
      box.style.cssText = 'position:relative;';
      close.style.top = '-52px';
      close.style.right = '0';
    } else {
      frame = document.createElement('iframe');
      frame.src = embedUrl(href);
      frame.title = 'Testimonial';
      frame.allow = 'autoplay; fullscreen; encrypted-media; picture-in-picture';
      frame.allowFullscreen = true;
      frame.style.cssText = 'width:100%;height:100%;border:0;';
    }

    if (/youtube\.com\/embed\//.test(frame.src)) {
      // Video 16:9: khung ôm sát video, không còn viền trắng
      box.style.cssText = 'position:relative;width:min(1100px, calc(100vw - 32px), calc((100vh - 140px) * 16 / 9));aspect-ratio:16/9;';
      close.style.top = '-52px';
      close.style.right = '0';
      frame.style.cssText = 'display:block;width:100%;height:100%;border:0;border-radius:8px;background:#000;';
    }

    var oldOverflow = document.body.style.overflow;
    function done() {
      back.remove();
      document.body.style.overflow = oldOverflow;
      document.removeEventListener('keydown', onKey);
    }
    function onKey(e) { if (e.key === 'Escape') done(); }
    close.onclick = done;
    back.onclick = function (e) { if (e.target === back) done(); };
    document.addEventListener('keydown', onKey);

    box.appendChild(close);
    box.appendChild(frame);
    back.appendChild(box);
    document.body.appendChild(back);
    document.body.style.overflow = 'hidden';
    close.focus();
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.tlink');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button > 0) return;
    e.preventDefault();
    openPopup(a.href);
  }, true);
})();
