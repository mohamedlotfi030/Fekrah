/* فكرة: الوضع الفاتح/الداكن (يتحفظ) + زرار اللغة + قائمة منتجاتنا + قائمة الموبايل */
(function () {
  var body = document.body;
  var KEY = 'siteColor';
  // ===== القائمة الجديدة: عنصران ظاهران + قائمة منسدلة =====
  var NAV_VARIANT = 'B';
  var NAV_PRIMARY = ['/index.html', 'fa-home', 'الرئيسية', 'Home'];
  var NAV_SERVICES = [
    ['/corporate-gifts.html', 'fa-gift', 'هدايا الشركات', 'Corporate Gifts'],
    ['/offset-printing.html', 'fa-print', 'الأوفست والديجيتال', 'Offset & Digital'],
    ['/digital-printing.html', 'fa-bolt', 'الطباعة الديجيتال', 'Digital Printing'],
    ['/signage-cladding.html', 'fa-city', 'الكلادينج واللافتات', 'Cladding & Signage'],
    ['/gallery.html', 'fa-camera', 'أعمالنا', 'Our Work'],
    ['/blog/index.html', 'fa-pen-nib', 'المدونة', 'Blog'],
    ['/about.html', 'fa-building', 'من نحن', 'About Us'],
    ['/reviews.html', 'txt:★', 'قيّمنا', 'Reviews'],
    ['/index.html#contact-section', 'fa-envelope', 'تواصل معنا', 'Contact Us']
  ];
  var NAV_PRODUCTS = [
    ['/car-sunshade-printing.html', 'fa-car', 'شماسي السيارات الدعائية', 'Car Sunshades'],
    ['/branded-mugs.html', 'fa-mug-hot', 'المجات الحرارية', 'Thermal Mugs'],
    ['/promotional-caps.html', 'fa-hat-cowboy', 'الكابات المطرزة', 'Embroidered Caps'],
    ['/notebooks-diaries.html', 'fa-book', 'نتائج المكتب والأجندات', 'Notebooks & Diaries'],
    ['/roll-up-banner.html', 'fa-flag', 'رول أب وستاندات', 'Roll-up Banners'],
    ['/business-cards.html', 'fa-id-card', 'الكروت الشخصية', 'Business Cards'],
    ['/tote-bags.html', 'fa-bag-shopping', 'الشنط القماش والدعائية', 'Tote & Promo Bags'],
    ['/index.html#productsGrid', 'fa-store', 'كل المنتجات والطلب المباشر', 'All Products & Order']
  ];

  function fkNavBuild(nav, cart) {
    var en = !!(window.I18N && I18N.lang === 'en');
    function txt(ar, e) { return en ? e : ar; }
    [].forEach.call(nav.querySelectorAll('a.nav-link, .nav-dd'), function (el) { if (el.parentNode) el.parentNode.removeChild(el); });

    function ico(code) {
      if (code.indexOf('txt:') === 0) return '<span class="dd-ico">' + code.slice(4) + '</span>';
      return '<i class="fas ' + code + '"></i>';
    }
    function item(it) {
      var a = document.createElement('a');
      a.href = it[0];
      a.className = 'nav-link';
      a.innerHTML = ico(it[1]) + '<span>' + txt(it[2], it[3]) + '</span>';
      return a;
    }
    function plain(it) {
      var a = document.createElement('a');
      a.href = it[0];
      if (it[4]) a.className = it[4];
      a.innerHTML = ico(it[1]) + '<span>' + txt(it[2], it[3]) + '</span>';
      return a;
    }
    function ddBox(icon, labelAr, labelEn, cols) {
      var box = document.createElement('div');
      box.className = 'nav-dd';
      var btn = document.createElement('a');
      btn.href = '#';
      btn.className = 'nav-link nav-dd-btn';
      btn.setAttribute('role', 'button');
      btn.setAttribute('aria-haspopup', 'true');
      btn.setAttribute('aria-expanded', 'false');
      btn.innerHTML = '<i class="fas ' + icon + '"></i><span>' + txt(labelAr, labelEn) + '<i class="fas fa-chevron-down"></i></span>';
      var menu = document.createElement('div');
      menu.className = 'nav-dd-menu' + (cols.length > 1 ? ' nav-dd-wide' : '');
      cols.forEach(function (col) {
        var c = document.createElement('div');
        c.className = 'dd-col';
        if (col.head) {
          var h = document.createElement('div');
          h.className = 'dd-head';
          h.textContent = txt(col.head[0], col.head[1]);
          c.appendChild(h);
        }
        col.items.forEach(function (it) { c.appendChild(plain(it)); });
        menu.appendChild(c);
      });
      box.appendChild(btn);
      box.appendChild(menu);
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        [].forEach.call(nav.querySelectorAll('.nav-dd.open'), function (o) {
          if (o !== box) {
            o.classList.remove('open');
            var ob = o.querySelector('.nav-dd-btn');
            if (ob) ob.setAttribute('aria-expanded', 'false');
          }
        });
        box.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(box.classList.contains('open')));
      });
      btn.addEventListener('keydown', function (e) {
        if (e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); btn.click(); }
      });
      return box;
    }

    var out = [item(NAV_PRIMARY)];
    if (NAV_VARIANT === 'A') {
      out.push(ddBox('fa-bars', 'القائمة', 'Menu', [
        { head: ['الخدمات والصفحات', 'Services & Pages'], items: NAV_SERVICES },
        { head: ['منتجاتنا', 'Our Products'], items: NAV_PRODUCTS }
      ]));
    } else {
      out.push(ddBox('fa-gift', 'خدماتنا', 'Services', [{ items: NAV_SERVICES }]));
      out.push(ddBox('fa-box-open', 'منتجاتنا', 'Products', [{ items: NAV_PRODUCTS }]));
    }
    out.forEach(function (el) { nav.insertBefore(el, cart || null); });
  }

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
  fkNavBuild(nav, nav.querySelector('[onclick*="toggleCart"]'));

  // الأدوات: سلة + لغة + لون + قائمة
  var tools = document.createElement('div');
  tools.className = 'fk-tools';
  var cart = nav.querySelector('[onclick*="toggleCart"]');
  if (cart) tools.appendChild(cart);

  var langSeg = document.createElement('div');
  langSeg.className = 'fk-seg fk-lang'; langSeg.setAttribute('role', 'group'); langSeg.setAttribute('aria-label', 'اللغة');
  langSeg.innerHTML = '<button type="button" data-l="ar">عربي</button><button type="button" data-l="en">EN</button>';
  // المؤشر اللي بيزحلق بين العربي والإنجليزي بدل ما يثبت على التاب
  var langInd = document.createElement('i');
  langInd.className = 'fk-seg-ind';
  langInd.setAttribute('aria-hidden', 'true');
  langSeg.appendChild(langInd);
  tools.appendChild(langSeg);

  seg = document.createElement('div');
  seg.className = 'fk-seg fk-theme'; seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', 'اللون');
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
    var act = null;
    [].forEach.call(langSeg.querySelectorAll('button'), function (b) {
      var on = b.dataset.l === l;
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on));
      if (on) act = b;
    });
    if (act) {
      var first = !langInd.style.width;
      if (first) langInd.style.transition = 'none';   // أول مرة: من غير حركة
      langInd.style.width = act.offsetWidth + 'px';
      langInd.style.transform = 'translateX(' + act.offsetLeft + 'px)';
      if (first) requestAnimationFrame(function () { requestAnimationFrame(function () { langInd.style.transition = ''; }); });
    }
  }
  window.addEventListener('resize', function () { paintLang(); });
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
  document.addEventListener('fekrah:lang', function () { fkNavBuild(nav, nav.querySelector('[onclick*="toggleCart"]')); });

  if (burger) burger.addEventListener('click', function () {
    var open = header.classList.toggle('fk-open');
    burger.setAttribute('aria-expanded', String(open));
    burger.firstChild.className = open ? 'fas fa-times' : 'fas fa-bars';
  });

  // قائمة الموقع: الفتح والقفل متظبطين جوه fkNavBuild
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

/* ===== زرار "اطلب الآن": بيتحول لشريط تقدم لحظة الضغط، والانتقال للصفحة بيكمل زي ما هو ===== */
(function () {
  function rm() { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a.fk-go') : null;
    if (!a || rm()) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (e.button && e.button !== 0)) return;
    a.classList.add('fk-going');
  }, true);
  window.addEventListener('pageshow', function () {
    [].forEach.call(document.querySelectorAll('a.fk-go.fk-going'), function (a) { a.classList.remove('fk-going'); });
  });
})();
