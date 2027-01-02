/*
  NGÔN NGỮ – trang portfolio
  Mỗi dòng: ['Tiếng Anh trên trang', 'Tiếng Việt'],
  - Sửa bản dịch: chỉ sửa phần bên phải.
  - Dấu ~ ở cuối phần tiếng Anh: chỉ cần khớp đoạn đầu câu.
  - Phần tiếng Anh phải giống hệt trên trang (kể cả dấu ’ và chữ hoa).
*/
(() => {
const TEXT = [
  // ===== 1. MENU =====
  ['Services', 'Dịch vụ'],
  ['Work', 'Dự án'],
  ['About us', 'Về chúng tôi'],   // menu + nút trong mục video
  ['Testimonials', 'Đánh giá'],
  ['Contact', 'Liên hệ'],

  // ===== 2. ĐẦU TRANG =====
  ['HELLO,', 'XIN CHÀO,'],
  ['I’m Hung Le Duc, Journey~', 'Tôi là Lê Đức Hưng, Journey Designer'],
  ['I’m Hung Le Duc', 'Tôi là Lê Đức Hưng'],
  ['10+ years designing end~', '10+ năm kinh nghiệm thiết kế hành trình khách hàng end-to-end. Thiết kế lại luồng chuyển khoản Napas của LPBank từ 5 xuống còn 3 bước; xây dựng design system tại FPT, giảm 30% công sức discovery và 50% thời gian delivery; thúc đẩy tăng trưởng 22,9% khách hàng KiotViet FnB với CSAT đạt 80%.'],
  ['Get started', 'Bắt đầu'],

  // ===== 3. DỊCH VỤ =====
  ['SERVICES', 'DỊCH VỤ'],
  ['Product', 'Sản phẩm'],
  ['I build customer journeys~', 'Tôi xây dựng các hành trình khách hàng giúp tạo ra doanh thu'],
  ['Order now', 'Đặt ngay'],
  ['Motion', 'Video động'],
  ['I’m going to create video~', 'Tôi sản xuất video sống động, thu hút'],
  ['Branding', 'Thương hiệu'],
  ['Do you want a professional~', 'Bạn muốn xây dựng thương hiệu chuyên nghiệp? Bạn đã đến đúng nơi'],

  // ===== 4. DỰ ÁN =====
  ['WORK', 'DỰ ÁN'],
  ['Please click on the image~', 'Nhấn vào ảnh bên dưới để xem chi tiết dự án'],
  ['Portfolios', 'Dự án tiêu biểu'],
  ['CV', 'CV'],
  ['Cover Letter', 'Cover Letter'],

  // ===== 5. VIDEO =====
  ['TOM AGENCY', 'TOM AGENCY'],
  ['We believe that quality~', 'Chúng tôi tin rằng thiết kế chất lượng, sự chăm chỉ và giao tiếp là chìa khóa giải quyết nhu cầu kinh doanh của bạn. Hãy tìm hiểu qua video.'],
  ['Watch on YouTube ↗', 'Xem trên YouTube ↗'],

  // ===== 6. ĐÁNH GIÁ =====
  ['TESTIMONIALS', 'ĐÁNH GIÁ'],
  ['Khoi Nguyen Van', 'Nguyễn Văn Khởi'],
  ['Deputy Director of~', 'Phó Giám đốc Trung tâm Giải pháp Thông minh - FPT'],
  ['Mr. Hung developed~', 'Anh Hưng xây dựng Design System cho dự án, giảm chi phí rework và nâng cao chất lượng sản phẩm. Nhờ đó, team giảm 30% thời gian khảo sát/phân tích và 50% thời gian production so với quy trình cũ.'],
  ['Giao Thoa Tech', 'Giao Thoa Tech'],
  ['Singapore mobile app project', 'Dự án ứng dụng di động tại Singapore'],
  ['It was truly wonderful~', 'Thật tuyệt vời khi được hợp tác cùng Tom Agency. Chúng tôi xin gửi lời cảm ơn chân thành đến anh Hưng vì sự tận tâm, tinh thần đồng hành và sự hỗ trợ xuất sắc, góp phần quan trọng vào thành công của các dự án.'],
  ['4English', '4English'],
  ['4English communications project app', 'Dự án truyền thông cho ứng dụng 4English'],
  ['Mr. Hung’s journey design~', 'Thiết kế hành trình người dùng của anh Hưng rất xuất sắc. Anh ấy đã biến các tính năng như tạo hơn 1 triệu video, tích hợp nguồn tin tức tùy chỉnh và đồng bộ hóa với Quizlet trở nên đơn giản, rõ ràng và vô cùng dễ sử dụng.'],
  ['Read more', 'Xem thêm'],

  // ===== 7. CHÂN TRANG =====
  ['Hung Le Duc', 'Lê Đức Hưng'],
  ['+84 97 22 14 901', '+84 97 22 14 901'],
  ['tomhunter166@gmail.com', 'tomhunter166@gmail.com'],
  ['Hanoi city, Vietnam', 'Hà Nội, Việt Nam'],
  ['Sitemap', 'Sơ đồ trang'],
  ['Portfolio', 'Portfolio'],
  ['Why Tom Agency', 'Vì sao chọn Tom Agency'],
  ['Chat with an expert', 'Trò chuyện với chuyên gia'],
  ['Start a project', 'Bắt đầu dự án'],
  ['© 2018 Tom Agency. All rights reserved.', '© 2018 Tom Agency. Đã đăng ký bản quyền.'],

  // ===== 8. THÔNG BÁO COOKIE =====
  ['We use Google Analytics~', 'Chúng tôi dùng cookie Google Analytics để hiểu cách khách truy cập sử dụng trang. Bạn đồng ý chứ?'],
  ['Reject', 'Từ chối'],
  ['Accept', 'Đồng ý'],
];

/* ---------- Phần xử lý, không cần sửa khi cập nhật nội dung ---------- */

const svg = s => 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 40">' + s + '</svg>');
const FLAG_VN = svg('<path fill="#da251d" d="M0 0h60v40H0z"/><path fill="#ff0" d="M30 8l2.7 8.3h8.7l-7 5.1 2.7 8.3-7.1-5.1-7.1 5.1 2.7-8.3-7-5.1h8.7z"/>');
const FLAG_UK = svg('<path fill="#012169" d="M0 0h60v40H0z"/><path stroke="#fff" stroke-width="8" d="M0 0l60 40M60 0L0 40"/><path stroke="#c8102e" stroke-width="3" d="M0 0l60 40M60 0L0 40"/><path stroke="#fff" stroke-width="13" d="M30 0v40M0 20h60"/><path stroke="#c8102e" stroke-width="8" d="M30 0v40M0 20h60"/>');

/* Chọn ngôn ngữ: người dùng đã bấm cờ thì theo lựa chọn đó;
   chưa bấm thì ở Việt Nam = tiếng Việt, ngoài Việt Nam = tiếng Anh. */
const KEY = 'lang-choice';
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const save = l => { try { localStorage.setItem(KEY, l); } catch {} };
const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
const guess = ['Asia/Ho_Chi_Minh', 'Asia/Saigon'].includes(zone) ? 'vi' : 'en';
let lang = read() || guess;

const original = new WeakMap();
const find = s => TEXT.find(([en]) => en.endsWith('~') ? s.startsWith(en.slice(0, -1)) : s === en);

const translate = () => {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement.closest('script, style, .lg')) continue;
    let o = original.get(node);
    if (o && node.data !== o[0] && node.data !== o[1]) o = null;
    const source = o ? o[0] : node.data;
    const hit = find(source.replace(/\s+/g, ' ').trim());
    if (!hit) continue;
    o = [source, source.match(/^\s*/)[0] + hit[1] + source.match(/\s*$/)[0]];
    original.set(node, o);
    if (hit[0].startsWith('©')) node.parentElement.classList.add('lg-copy');
    const value = o[lang === 'vi' ? 1 : 0];
    if (node.data !== value) node.data = value;
  }
};

/* Hai cờ 40x40 nằm cuối menu, cờ đang chọn có viền xanh và đổ bóng dưới */
const picker = document.createElement('div');
picker.className = 'lg';
picker.innerHTML = [['vi', FLAG_VN, 'Tiếng Việt'], ['en', FLAG_UK, 'English']].map(([l, src, name]) =>
  `<button type="button" data-lang="${l}" aria-label="${name}"><img src="${src}" alt=""></button>`).join('');

document.head.insertAdjacentHTML('beforeend', '<style>' +
  '.lg{display:flex;gap:26px;margin:8px -8px 0;padding:32px 24px 24px;border-top:1px solid #ddd}' +
  '.menu .lg{margin:8px -10px 0;padding:32px 26px 22px}' +
  '.lg button,.menu .lg button{flex:none;width:40px;height:40px;padding:0;border:0;border-radius:10px;background:none;cursor:pointer;overflow:hidden}' +
  '.lg img{width:40px;height:40px;object-fit:cover;display:block;border-radius:10px;box-sizing:border-box}' +
  '.lg button[aria-pressed=true]{box-shadow:0 4px 6px #0000004d}' +
  '.lg button[aria-pressed=true] img{border:2px solid #2176ff}' +
  /* Desktop bị thu phóng theo màn hình: nhân --k để cờ luôn đúng 40x40px thật */
  '.menu{min-width:calc(128px * var(--k,1))}' +
  '.menu .lg{gap:calc(26px * var(--k,1));padding-left:calc(16px * var(--k,1) + 10px);padding-right:0}' +
  '.menu .lg button,.menu .lg img{width:calc(40px * var(--k,1));height:calc(40px * var(--k,1));border-radius:calc(10px * var(--k,1))}' +
  '.lg button:focus-visible{outline:3px solid #ff794d;outline-offset:2px}' +
  /* iPad chạy giao diện desktop: chữ trong popup giữ cỡ thật */
  '.menu.full>button{font-size:calc(19px * var(--k,1));padding:calc(14px * var(--k,1)) calc(16px * var(--k,1));border-radius:calc(12px * var(--k,1))}' +
  '.menu.full{box-sizing:border-box;padding:calc(8px * var(--k,1));border-radius:calc(18px * var(--k,1))}' +
  '.menu.full .lg{margin:calc(8px * var(--k,1)) calc(-8px * var(--k,1)) 0;padding:calc(32px * var(--k,1)) calc(24px * var(--k,1)) calc(24px * var(--k,1))}' +
  'html[lang=vi] body *{font-family:Arial,Helvetica,sans-serif!important}' +
  'html[lang=vi] h1{font-size:clamp(22px,6.4vw,34px)!important}' +
  '.lg-copy{white-space:nowrap!important}' +
  '.m-foot-body .lg-copy{font-size:clamp(12px,4.2vw,17px)!important}' +
  '</style>');

const mark = () => picker.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));

/* Đưa cờ vào menu đang mở */
const mount = () => {
  const menu = document.querySelector('.m-menu, .menu');
  if (!menu || picker.parentElement === menu) return false;
  menu.append(picker);
  return true;
};

/* Mobile: popup rộng full trang, cách 2 bên 16px (CSS gốc của trang).
   iPad chạy giao diện desktop: cũng full trang, cách 2 bên 16px.
   Màn lớn: mép phải popup thẳng với mép phải dấu X. */
const TABLET = matchMedia('(max-width:1024px), (max-width:1366px) and (pointer:coarse)');
const align = () => {
  const menu = picker.parentElement;
  if (!menu || !menu.isConnected || !menu.matches('.menu') || !menu.offsetWidth) return;
  const scale = menu.getBoundingClientRect().width / menu.offsetWidth || 1;
  menu.style.setProperty('--k', 1 / scale);
  menu.classList.toggle('full', TABLET.matches);
  menu.style.width = TABLET.matches ? (document.documentElement.clientWidth - 32) / scale + 'px' : '';
  const x = document.querySelector('.fh-burger path')?.getBoundingClientRect().right;
  const box = menu.getBoundingClientRect();
  const diff = TABLET.matches ? 16 - box.left : x - box.right;
  if (x && Math.abs(diff) >= 0.5) menu.style.left = (parseFloat(getComputedStyle(menu).left) + diff / scale) + 'px';
};

const show = l => {
  lang = l;
  document.documentElement.lang = l;
  mark();
  translate();
};

picker.onclick = e => {
  e.stopPropagation();
  const b = e.target.closest('button');
  if (!b) return;
  save(b.dataset.lang);
  show(b.dataset.lang);
};

/* Đặt vị trí ngay khi menu xuất hiện (trước khi vẽ lên màn hình) nên không bị nhảy */
const place = () => { if (mount()) translate(); align(); };
addEventListener('resize', place);

let timer;
new MutationObserver(() => {
  place();
  clearTimeout(timer);
  timer = setTimeout(translate, 60);
}).observe(document.body, { childList: true, subtree: true, characterData: true });

mount();
show(lang);

/* Kiểm tra quốc gia theo IP (chỉ khi người dùng chưa tự chọn) */
if (!read()) {
  fetch('https://api.country.is/', { signal: AbortSignal.timeout?.(3000) })
    .then(r => r.json())
    .then(({ country }) => { if (country && !read()) show(country === 'VN' ? 'vi' : 'en'); })
    .catch(() => {});
}
})();
