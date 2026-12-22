// Chuyển động hero theo video, cho desktop và mobile.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const out = 'cubic-bezier(.2,.8,.2,1)';
  const enter = (el, frames, delay, duration = 450) =>
    el && el.animate(frames, { delay, duration, easing: out, fill: 'backwards' });
  const float = (el, x, y, duration, delay = 0) =>
    el.animate([{ translate: '0 0' }, { translate: `${x}px ${y}px` }],
      { duration, delay, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });

  // k: độ dài quãng bay (desktop = 1, mobile nhỏ hơn)
  function text(root, k) {
    enter(root.querySelector('h1'), [{ opacity: 0, translate: `${-160 * k}px ${-140 * k}px`, rotate: '8deg' },
                                     { opacity: 1, translate: '0 0', rotate: '0deg' }], 1000);
    enter(root.querySelector('h2'), [{ opacity: 0, translate: '0 20px' },
                                     { opacity: 1, translate: '0 0' }], 1400, 350);
    enter(root.querySelector('p'), [{ opacity: 0, translate: `${-200 * k}px 0`, filter: 'blur(8px)' },
                                    { opacity: 1, translate: '0 0', filter: 'blur(0)' }], 1700);
    enter(root.querySelector('button'), [{ opacity: 0, scale: '0 0.2' },
                                         { opacity: 1, scale: '1 1' }], 2000, 400);
  }

  function runMobile() {
    const img = document.querySelector('.m-hero-art img');
    const intro = document.querySelector('.m-intro');
    if (!img || !intro || img.dataset.motion) return;
    img.dataset.motion = '1';
    document.querySelector('.m').style.overflowX = 'clip';   // tránh cuộn ngang
    text(intro, 0.5);
    img.decode().catch(() => {}).then(() => {
      img.animate([
        { scale: 0.2, translate: '-60px 40px', opacity: 0, offset: 0 },
        { scale: 1.15, translate: '8px -10px', opacity: 1, offset: 0.35 },
        { scale: 0.92, translate: '0 0', offset: 0.6 },
        { scale: 1.03, offset: 0.8 },
        { scale: 1, translate: '0 0', opacity: 1, offset: 1 }
      ], { duration: 900, easing: 'ease-out', fill: 'backwards' });
      float(img, -8, 0, 3000, 900);
    });
  }

  function run() {
    runMobile();
    const layer = document.querySelector('svg.bg > g');
    const title = document.querySelector('header .grp h1');
    if (!layer || !title || layer.dataset.motion) return;
    const kids = [...layer.children];
    const blob = kids[4];                       // nền màu đào sau nhân vật
    const box = blob && blob.getBoundingClientRect();
    if (!box || !box.width) return;
    layer.dataset.motion = '1';

    // Gom nền đào, nhân vật và logo trên áo vào 1 nhóm
    const art = kids.slice(4).filter(el => {
      const r = el.getBoundingClientRect();
      const x = r.x + r.width / 2, y = r.y + r.height / 2;
      return x >= box.left && x <= box.right && y >= box.top && y <= box.bottom;
    });
    const make = () => document.createElementNS('http://www.w3.org/2000/svg', 'g');
    const floating = make(), pop = make();
    layer.insertBefore(floating, blob);
    floating.appendChild(pop);
    art.forEach(el => pop.appendChild(el));
    pop.style.transformBox = 'fill-box';
    pop.style.transformOrigin = 'center';

    // 1. Nhân vật bật vào: nhỏ → phóng quá → co lại → ổn định
    pop.animate([
      { scale: 0.2, translate: '-220px 80px', opacity: 0, offset: 0 },
      { scale: 1.3, translate: '30px -40px', opacity: 1, offset: 0.35 },
      { scale: 0.9, translate: '0 0', offset: 0.6 },
      { scale: 1.04, offset: 0.8 },
      { scale: 1, translate: '0 0', opacity: 1, offset: 1 }
    ], { duration: 900, easing: 'ease-out', fill: 'backwards' });
    float(floating, -18, 0, 3000, 900);

    // 2. Chữ và nút xuất hiện lần lượt
    text(title.parentElement, 1);

    // 3. Các khối lập phương và chấm xanh trôi nhẹ
    layer.querySelectorAll(':scope > g:nth-child(4) > :is(rect, path:nth-child(6))')
      .forEach((el, i) => float(el, i % 2 ? 6 : -6, i % 3 ? -14 : 14, 2600 + (i % 4) * 500));
  }

  // Mobile: bấm ra ngoài menu thì đóng menu
  document.addEventListener('pointerdown', e => {
    const burger = document.querySelector('.m-burger[aria-expanded="true"]');
    if (burger && !e.target.closest('.m-menu, .m-burger')) burger.click();
  }, true);

  // Nút tròn "về đầu trang": nổi ở góc phải dưới, hiện khi người dùng cuộn xuống, ẩn khi về gần đầu trang
  const st = document.createElement('style');
  st.textContent = `
    .to-top{position:fixed;right:24px;bottom:24px;z-index:40;width:52px;height:52px;padding:0;
      display:grid;place-items:center;border:1px solid rgba(255,255,255,.3);border-radius:50%;background:#2176ff;cursor:pointer;
      box-shadow:0 6px 18px rgba(0,30,90,.28);opacity:0;visibility:hidden;pointer-events:none;translate:0 14px;
      transition:opacity .25s,translate .25s,visibility .25s,transform .2s,box-shadow .2s}
    .to-top.show{opacity:1;visibility:visible;pointer-events:auto;translate:0 0}
    .to-top:hover{transform:translateY(-4px);box-shadow:0 10px 24px rgba(0,30,90,.35)}
    .to-top:focus-visible{outline:3px solid #ff794d;outline-offset:3px}
    .to-top svg{width:22px;height:22px}
    @media (max-width:700px){.to-top{width:46px;height:46px;right:16px;bottom:max(20px,calc(env(safe-area-inset-bottom) + 12px))}}
    @media (prefers-reduced-motion:reduce){.to-top{transition:none}}`;
  document.head.appendChild(st);
  const SHOW_AFTER = 300;                       // px đã cuộn thì bắt đầu hiện nút
  function toggleTop() {
    const b = document.querySelector('.to-top');
    if (b) b.classList.toggle('show', scrollY > SHOW_AFTER);
  }
  function addTop() {
    if (document.querySelector('.to-top') || !document.body) return;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'to-top'; b.setAttribute('aria-label', 'Back to top');
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20V5M5 11.5l7-7 7 7"/></svg>';
    b.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
    document.body.appendChild(b);
    toggleTop();
  }
  addEventListener('scroll', toggleTop, { passive: true });

  new MutationObserver(() => { run(); addTop(); }).observe(document.documentElement, { childList: true, subtree: true });
  run(); addTop();
})();
