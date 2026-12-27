// Scroll reveal - tự động gắn hiệu ứng khi cuộn tới
(function () {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;

  // Tự chọn các thành phần phổ biến, không cần sửa HTML
  const selector = [
    'section', 'article', 'h1', 'h2', 'h3',
    '.card', '.project', '.project-card', '.work-item',
    '.service', '.skill', '.testimonial', 'img', 'p', 'li'
  ].join(',');

  const items = [...document.querySelectorAll(selector)]
    .filter(el => !el.closest('header, nav, footer') && el.offsetParent !== null);

  items.forEach((el, i) => {
    if (el.classList.contains('reveal')) return;
    el.classList.add('reveal');
    // Xen kẽ hướng cho sinh động, ảnh/card thì zoom nhẹ
    if (el.matches('img, .card, .project-card')) el.dataset.reveal = 'zoom';
    else if (i % 3 === 1) el.dataset.reveal = 'left';
    else if (i % 3 === 2) el.dataset.reveal = 'right';
    // Stagger trong cùng một nhóm cha
    const siblings = [...el.parentElement.children].filter(c => c.matches(selector));
    el.style.setProperty('--reveal-delay', Math.min(siblings.indexOf(el), 6) * 90 + 'ms');
  });

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        io.unobserve(e.target); // hiện 1 lần, cuộn lại không nháy
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
})();
