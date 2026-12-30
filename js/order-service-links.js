// Gắn loại dịch vụ vào 3 nút Order now (desktop và mobile) để đo theo dịch vụ
setInterval(function () {
  var names = ['product', 'motion', 'branding'];
  ['a.pill.outline[href*="order-now"]', '.m-svc a[href*="order-now"]'].forEach(function (sel) {
    var btns = document.querySelectorAll(sel);
    if (btns.length < 3) return;
    names.forEach(function (name, i) {
      var url = new URL(btns[i].href);
      if (url.searchParams.get('service') === name) return;
      url.searchParams.set('service', name);
      btns[i].href = url.href;
    });
  });
}, 500);
