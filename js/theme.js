/* فكرة: الوضع الفاتح/الداكن (يتحفظ) + زرار اللغة + قائمة منتجاتنا + قائمة الموبايل */
(function () {
  var body = document.body;
  var KEY = 'siteColor';
  var LINKS = [
    ['index.html', 'fa-home', 'الرئيسية'],
    ['corporate-gifts.html', 'fa-gift', 'هدايا الشركات'],
    ['offset-printing.html', 'fa-print', 'الأوفست والديجيتال'],
    ['signage-cladding.html', 'fa-city', 'الكلادينج واللافتات'],
    ['gallery.html', 'fa-camera', 'أعمالنا']
  ];
  var PRODUCT_PAGES = [
    ['car-sunshade-printing.html', 'fa-car', 'شماسي السيارات الدعائية'],
    ['branded-mugs.html', 'fa-mug-hot', 'المجات الحرارية'],
    ['promotional-caps.html', 'fa-hat-cowboy', 'الكابات المطرزة'],
    ['notebooks-diaries.html', 'fa-book', 'نتائج المكتب والأجندات'],
    ['roll-up-banner.html', 'fa-flag', 'رول أب وستاندات'],
    ['business-cards.html', 'fa-id-card', 'الكروت الشخصية'],
    ['tote-bags.html', 'fa-bag-shopping', 'الشنط القماش والدعائية']
  ];

  // ---------- الوضع الفاتح / الداكن ----------
  function savedLight() { try { return localStorage.getItem(KEY) === 'white'; } catch (e) { return false; } }
  var seg = null;
  function paintTheme() {
    var light = body.classList.contains('white-mode');
    if (seg) [].forEach.call(seg.querySelectorAll('button'), function (b) { b.classList.toggle('on', (b.dataset.t === 'light') === light); b.setAttribute('aria-pressed', String((b.dataset.t === 'light') === light)); });
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', light ? '#f8fafc' : '#0f172a');
  }
  function setTheme(light) {
    body.classList.toggle('white-mode', light);
    try { localStorage.setItem(KEY, light ? 'white' : 'dark'); } catch (e) {}
    paintTheme();
  }
  var qp = new URLSearchParams(location.search).get('theme');
  if (qp === 'light' || qp === 'dark') { try { localStorage.setItem(KEY, qp === 'light' ? 'white' : 'dark'); } catch (e) {} }
  body.classList.toggle('white-mode', savedLight());
  window.toggleColor = function () { setTheme(!body.classList.contains('white-mode')); };

  // ---------- الهيدر ----------
  var header = document.querySelector('header.header') || document.querySelector('.header');
  if (!header) return;
  var nav = header.querySelector('.nav-group');
  if (!nav) { nav = document.createElement('nav'); nav.className = 'nav-group'; header.appendChild(nav); }

  // شيل أي زرار لون قديم
  [].forEach.call(header.querySelectorAll('[onclick*="toggleColor"]'), function (el) { el.remove(); });

  // لينكات أساسية ناقصة + تواصل معنا (للصفحات اللي فيها قائمة حقيقية)
  var existing = nav.querySelectorAll('a.nav-link').length;
  var dd = nav.querySelector('.nav-dd');
  if (existing >= 3 && dd) {
    var have = function (h) { return !!nav.querySelector('a[href^="' + h + '"]'); };
    LINKS.forEach(function (l) {
      if (!have(l[0])) {
        var a = document.createElement('a');
        a.href = l[0]; a.className = 'nav-link';
        a.innerHTML = '<i class="fas ' + l[1] + '"></i><span>' + l[2] + '</span>';
        nav.insertBefore(a, dd);
      }
    });
    if (!nav.querySelector('a[href*="contact-section"]')) {
      var c = document.createElement('a');
      c.href = 'index.html#contact-section'; c.className = 'nav-link';
      c.innerHTML = '<i class="fas fa-address-book"></i><span>تواصل معنا</span>';
      nav.appendChild(c);
    }
  }

  // الأدوات: سلة + لغة + لون + قائمة
  var tools = document.createElement('div');
  tools.className = 'fk-tools';
  var cart = nav.querySelector('[onclick*="toggleCart"]');
  if (cart) tools.appendChild(cart);

  var langSeg = document.createElement('div');
  langSeg.className = 'fk-seg'; langSeg.setAttribute('role', 'group'); langSeg.setAttribute('aria-label', 'اللغة');
  langSeg.innerHTML = '<button type="button" data-l="ar">عربي</button><button type="button" data-l="en">EN</button>';
  tools.appendChild(langSeg);

  seg = document.createElement('div');
  seg.className = 'fk-seg'; seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', 'اللون');
  seg.innerHTML = '<button type="button" data-t="light" title="الوضع الفاتح"><i class="fas fa-sun"></i><span>فاتح</span></button><button type="button" data-t="dark" title="الوضع الداكن"><i class="fas fa-moon"></i><span>داكن</span></button>';
  tools.appendChild(seg);

  var burger = null;
  if (nav.children.length) {
    burger = document.createElement('button');
    burger.type = 'button'; burger.className = 'fk-burger'; burger.setAttribute('aria-label', 'القائمة'); burger.setAttribute('aria-expanded', 'false');
    burger.innerHTML = '<i class="fas fa-bars"></i>';
    tools.appendChild(burger);
  } else { nav.style.display = 'none'; }
  header.appendChild(tools);

  function paintLang() {
    var l = window.I18N ? I18N.lang : 'ar';
    [].forEach.call(langSeg.querySelectorAll('button'), function (b) { b.classList.toggle('on', b.dataset.l === l); b.setAttribute('aria-pressed', String(b.dataset.l === l)); });
  }
  langSeg.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || !window.I18N) return;
    I18N.set(b.dataset.l); paintLang();
  });
  seg.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    setTheme(b.dataset.t === 'light');
  });
  paintLang(); paintTheme();
  document.addEventListener('fekrah:lang', paintLang);

  if (burger) burger.addEventListener('click', function () {
    var open = header.classList.toggle('fk-open');
    burger.setAttribute('aria-expanded', String(open));
    burger.firstChild.className = open ? 'fas fa-times' : 'fas fa-bars';
  });

  // قائمة منتجاتنا
  [].forEach.call(document.querySelectorAll('.nav-dd'), function (box) {
    var btn = box.querySelector('.nav-dd-btn');
    btn.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); box.classList.toggle('open'); btn.setAttribute('aria-expanded', String(box.classList.contains('open'))); });
  });
  document.addEventListener('click', function (e) {
    [].forEach.call(document.querySelectorAll('.nav-dd.open'), function (b) { if (!b.contains(e.target)) b.classList.remove('open'); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      [].forEach.call(document.querySelectorAll('.nav-dd.open'), function (b) { b.classList.remove('open'); });
      if (header.classList.contains('fk-open') && burger) burger.click();
    }
  });
})();
