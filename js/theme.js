/* فكرة: الوضع الفاتح/الداكن (يتحفظ) + زرار اللغة + قائمة منتجاتنا + قائمة الموبايل */
(function () {
  var body = document.body;
  var KEY = 'siteColor';
  var LINKS = [
    ['/index.html', 'fa-home', 'الرئيسية'],
    ['/corporate-gifts.html', 'fa-gift', 'هدايا الشركات'],
    ['/offset-printing.html', 'fa-print', 'الأوفست والديجيتال'],
    ['/digital-printing.html', 'fa-bolt', 'الطباعة الديجيتال'],
    ['/signage-cladding.html', 'fa-city', 'الكلادينج واللافتات'],
    ['/gallery.html', 'fa-camera', 'أعمالنا'],
    ['/blog/index.html', 'fa-pen-nib', 'المدونة'],
    ['/about.html', 'fa-building', 'من نحن'],
    ['/index.html#contact-section', 'fa-envelope', 'تواصل معنا']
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
  function reduceMotion() { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
  var themeTimer = null;
  function setTheme(light) {
    // حركة ناعمة وقت التبديل بدل ما الألوان تتقلب مرة واحدة
    if (!reduceMotion()) {
      var h = document.documentElement;
      h.classList.add('fk-theme-anim');
      clearTimeout(themeTimer);
      themeTimer = setTimeout(function () { h.classList.remove('fk-theme-anim'); }, 500);
    }
    body.classList.toggle('white-mode', light);
    try { localStorage.setItem(KEY, light ? 'white' : 'dark'); } catch (e) {}
    paintTheme();
  }
  /* تبديل اللغة بحركة ناعمة (خروج بسيط ثم دخول) بدل ما الصفحة تتقلب فجأة */
  (function () {
    if (!window.I18N || I18N.__fkWrapped) return;
    var origSet = I18N.set;
    var langTimer = null;
    I18N.set = function (l) {
      var target = (l === 'en') ? 'en' : 'ar';
      if (reduceMotion() || I18N.lang === target) return origSet.call(I18N, target);
      var h = document.documentElement;
      clearTimeout(langTimer);
      h.classList.add('fk-lang-out');
      langTimer = setTimeout(function () {
        origSet.call(I18N, target);
        h.classList.remove('fk-lang-out');
        h.classList.add('fk-lang-in');
        langTimer = setTimeout(function () { h.classList.remove('fk-lang-in'); }, 340);
      }, 170);
    };
    I18N.__fkWrapped = true;
  })();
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

  // قائمة موحّدة: نفس اللينكات بنفس الترتيب في كل صفحات الموقع
  var dd = nav.querySelector('.nav-dd');
  (function normalizeNav() {
    [].forEach.call(nav.querySelectorAll('a.nav-link'), function (a) { a.parentNode.removeChild(a); });
    LINKS.forEach(function (l) {
      var a = document.createElement('a');
      a.href = l[0];
      a.className = 'nav-link';
      a.innerHTML = '<i class="fas ' + l[1] + '"></i><span>' + l[2] + '</span>';
      if (dd) { nav.insertBefore(a, dd); } else { nav.appendChild(a); }
    });
    if (dd && nav.lastElementChild !== dd) nav.appendChild(dd);
  })();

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
    if (!btn) { box.remove(); return; }   // مفيش زرار للقائمة → نشيل البلوك بدل ما يرمي إيرور في الكونسول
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

/* ===== شريط الإعلان: بيظهر في كل الصفحات اللي فيها الملف ده ===== */
(function () {
  var KEY = 'fk_settings_v1';
  var EP = 'https://script.google.com/macros/s/AKfycbxDGCUYlIeIFROBJLV9un3DcAj7jI6FEB_9wFBb4U_fF-Nni9zBIjUtyAC85a5fCcHd/exec';
  function cached() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function safe(u) {
    u = String(u || '').trim();
    if (!u) return '';
    if (/^https?:\/\//i.test(u) || u.charAt(0) === '/' || u.charAt(0) === '#') return u;
    if (/^[A-Za-z0-9_.\-]+\.html([?#].*)?$/.test(u)) return u;
    return '';
  }
  var bar = null;
  function ensure() {
    if (bar && document.body.contains(bar)) return bar;
    bar = document.getElementById('fkAnn');
    if (bar) return bar;
    bar = document.createElement('div');
    bar.id = 'fkAnn';
    bar.className = 'fk-ann';
    bar.style.display = 'none';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'إعلان');
    bar.innerHTML = '<i class="fas fa-bullhorn fk-ann-ic" aria-hidden="true"></i>' +
      '<div class="fk-ann-view"><div class="fk-ann-track" id="fkAnnTrack"></div></div>' +
      '<button type="button" class="fk-ann-x" id="fkAnnX" aria-label="إغلاق الإعلان">✕</button>';
    document.body.insertBefore(bar, document.body.firstChild);
    return bar;
  }
  function render() {
    var st = cached(), a = st && st.announcement;
    var text = a && a.text ? String(a.text).trim() : '';
    var b = ensure(), track = document.getElementById('fkAnnTrack');
    if (!track) return;
    if (!a || !a.active || !text) {
      b.style.display = 'none';
      document.documentElement.classList.remove('fk-ann-on');
      return;
    }
    var sig = 'fkAnnOff_' + (text + '|' + (a.title || '')).slice(0, 80).replace(/\s+/g, '_');
    try { if (localStorage.getItem(sig) === '1') { b.style.display = 'none'; document.documentElement.classList.remove('fk-ann-on'); return; } } catch (e) {}
    var line = (a.title ? '<b class="fk-ann-title">' + esc(a.title) + '</b> ' : '') + esc(text);
    var href = safe(a.link);
    if (href) line += ' <a class="fk-ann-link" href="' + esc(href) + '">' + esc(a.link_label || 'اعرف أكتر') + '</a>';
    track.innerHTML = '<span class="fk-ann-item">' + line + '</span><span class="fk-ann-item" aria-hidden="true">' + line + '</span>';
    track.style.animationDuration = Math.max(12, Math.min(45, Math.round(6 + text.length * 0.22))) + 's';
    b.style.display = 'flex';
    document.documentElement.classList.add('fk-ann-on');
    var x = document.getElementById('fkAnnX');
    if (x) x.onclick = function () {
      try { localStorage.setItem(sig, '1'); } catch (e) {}
      b.style.display = 'none';
      document.documentElement.classList.remove('fk-ann-on');
    };
    if (window.I18N) I18N.refresh();
  }
  function boot() {
    render();
    if (window.Store) { document.addEventListener('fekrah:settings', render); return; }
    // الصفحات اللي مفيهاش store.js: بنجيب الإعدادات مرة واحدة وبنحفظها
    var ctl = window.AbortController ? new AbortController() : null;
    var t = setTimeout(function () { if (ctl) ctl.abort(); }, 8000);
    fetch(EP + '?action=products&t=' + Date.now(), ctl ? { signal: ctl.signal } : {})
      .then(function (r) { return r.json(); })
      .then(function (j) { clearTimeout(t); if (j && j.ok && j.settings) { try { localStorage.setItem(KEY, JSON.stringify(j.settings)); } catch (e) {} render(); } })
      .catch(function () { clearTimeout(t); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
