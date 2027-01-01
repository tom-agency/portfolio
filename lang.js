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
  ['I design customer journeys that~', 'Tôi thiết kế hành trình khách hàng biến những cú click thành khách hàng trung thành'],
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

const ICON_NEXT_TO = '.m-burger, .fh-burger';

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

const button = document.createElement('button');
button.type = 'button';
button.className = 'lg';
button.innerHTML = '<img alt="">';

document.head.insertAdjacentHTML('beforeend', '<style>' +
  '.lg{display:inline-flex;align-items:center;align-self:center;margin-right:14px;padding:0;border:0;background:none;cursor:pointer;pointer-events:auto;vertical-align:middle;z-index:50}' +
  '.lg img{width:28px;height:19px;object-fit:cover;border-radius:3px;display:block;box-shadow:0 0 0 1px #0002}' +
  '.m-top .lg{margin-left:auto}' +
  'html[lang=vi] body *{font-family:Arial,Helvetica,sans-serif!important}' +
  'html[lang=vi] h1{font-size:clamp(22px,6.4vw,34px)!important}' +
  '.lg-copy{white-space:nowrap!important}' +
  '.m-foot-body .lg-copy{font-size:clamp(12px,4.2vw,17px)!important}' +
  '</style>');

/* Đặt cờ ngay trước icon bên phải */
const mount = () => {
  const icon = [...document.querySelectorAll(ICON_NEXT_TO)].find(e => e.offsetWidth);
  if (!icon || button.nextSibling === icon) return;
  icon.before(button);
  const position = getComputedStyle(icon).position;
  if (position === 'absolute' || position === 'fixed') {
    button.style.position = position;
    button.style.top = icon.offsetTop + 'px';
    button.style.right = (icon.offsetParent ? icon.offsetParent.clientWidth - icon.offsetLeft : innerWidth - icon.getBoundingClientRect().left) + 'px';
  }
};

/* Căn giữa cờ theo NÉT VẼ của icon (3 gạch / Messenger), không theo khung nút */
const center = () => {
  const icon = button.nextElementSibling;
  if (!icon || !icon.offsetWidth) return;
  // Menu đang mở (nút thành dấu X): giữ nguyên vị trí cờ, không tính lại
  if (icon.getAttribute('aria-expanded') === 'true' && button.style.transform) return;
  button.style.transform = '';
  const scale = icon.getBoundingClientRect().width / icon.offsetWidth || 1;
  button.style.transformOrigin = '100% 50%';
  button.style.transform = `scale(${1 / scale})`;
  const parts = [...icon.querySelectorAll('i, path')];
  const boxes = (parts.length ? parts : [icon]).map(e => e.getBoundingClientRect());
  const left = Math.min(...boxes.map(b => b.left));
  const middle = (Math.min(...boxes.map(b => b.top)) + Math.max(...boxes.map(b => b.bottom))) / 2;
  const flag = button.firstChild.getBoundingClientRect();
  const dx = (left - 28 - flag.right) / scale;
  const dy = (middle - flag.top - flag.height / 2) / scale;
  button.style.transform = `translate(${dx}px, ${dy}px) scale(${1 / scale})`;
};

const show = l => {
  lang = l;
  document.documentElement.lang = l;
  button.firstChild.src = l === 'en' ? FLAG_VN : FLAG_UK;
  button.setAttribute('aria-label', l === 'en' ? 'Chuyển sang tiếng Việt' : 'Switch to English');
  translate();
  if (button.isConnected) center();
};

button.onclick = e => {
  e.stopPropagation();
  const next = lang === 'en' ? 'vi' : 'en';
  save(next);
  show(next);
};

addEventListener('resize', () => { mount(); center(); });
addEventListener('load', center);
addEventListener('scroll', center, { passive: true });
setInterval(center, 500);

let timer;
new MutationObserver(() => {
  clearTimeout(timer);
  timer = setTimeout(() => { mount(); translate(); center(); }, 60);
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
