window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
// Chưa đồng ý thì GA không lưu cookie
gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
try { if (localStorage.getItem('tom_consent') === 'granted') gtag('consent', 'update', { analytics_storage: 'granted' }); } catch (e) {}
gtag('js', new Date());
gtag('config', 'G-BDZ5F0Z1Z4');
document.addEventListener('click', function (e) {
  var a = e.target.closest('a[href*="order-now"]');
  if (a) gtag('event', 'order_click', { link_url: a.href, from_page: location.pathname });
}, true);
