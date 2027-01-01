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
    // زرار "اطلب عرض سعر": أول حاجة في قائمة الموبايل، وزرار ذهبي في آخر القائمة على الكمبيوتر
    var q = document.createElement('a');
    q.className = 'nav-link fk-quote';
    q.href = 'https://wa.me/201111049778?text=' + encodeURIComponent(txt('أهلاً فكرة، عايز عرض سعر لـ ', 'Hello Fekrah, I would like a quote for '));
    q.target = '_blank'; q.rel = 'noopener';
    q.innerHTML = '<i class="fas fa-file-invoice-dollar"></i><span>' + txt('اطلب عرض سعر', 'Get a Quote') + '</span>';
    q.addEventListener('click', function () { try { if (window.gtag) gtag('event', 'quote_click', { link_url: q.href }); } catch (e) {} });
    out.push(q);
    out.forEach(function (el) { nav.insertBefore(el, cart || null); });
  }

  // ---------- الوضع الفاتح / الداكن ----------
  // الوضع الفاتح هو الافتراضي للزائر الجديد؛ الاختيار المحفوظ (فاتح/داكن) بيغلب
  function savedLight() { try { var v = localStorage.getItem(KEY); return v === null ? true : v === 'white'; } catch (e) { return true; } }
  var seg = null;
  function paintTheme() {
    var light = body.classList.contains('white-mode');
    if (seg) [].forEach.call(seg.querySelectorAll('button'), function (b) { b.classList.toggle('on', (b.dataset.t === 'light') === light); b.setAttribute('aria-pressed', String((b.dataset.t === 'light') === light)); });
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', light ? '#f8fafc' : '#0f172a');
  }
  function reduceMotion() { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
  var themeTimer = null;
  /* الوضع الجديد بيظهر جوه دايرة بتطلع من زرار التبديل نفسه وتكبر لحد ما تغطي الشاشة (View Transitions) */
  function themeWipe(origin, apply) {
    if (reduceMotion()) return false;
    if (typeof document.startViewTransition !== 'function') return false;
    if (!origin || typeof origin.getBoundingClientRect !== 'function') return false;
    var rect = origin.getBoundingClientRect();
    if (!rect.width && !rect.height) return false;
    var cx = rect.left + rect.width / 2;
    var cy = rect.top + rect.height / 2;
    var w = window.innerWidth, h = window.innerHeight;
    // أطول مسافة من مركز الزرار لأي ركن في الشاشة، عشان الدايرة تغطي كل حاجة
    var radius = Math.ceil(Math.sqrt(Math.pow(Math.max(cx, w - cx), 2) + Math.pow(Math.max(cy, h - cy), 2)));
    var transition;
    try { transition = document.startViewTransition(apply); } catch (e) { return false; }
    transition.ready.then(function () {
      document.documentElement.animate(
        { clipPath: ['circle(0px at ' + cx + 'px ' + cy + 'px)', 'circle(' + radius + 'px at ' + cx + 'px ' + cy + 'px)'] },
        { duration: 850, easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)', pseudoElement: '::view-transition-new(root)' }
      );
    }).catch(function () {});
    return true;
  }
  function setTheme(light, origin) {
    function apply() {
      body.classList.toggle('white-mode', light);
      try { localStorage.setItem(KEY, light ? 'white' : 'dark'); } catch (e) {}
      paintTheme();
    }
    if (themeWipe(origin, apply)) return;
    // المتصفحات القديمة أو تقليل الحركة: نفس التبديل الناعم القديم
    if (!reduceMotion()) {
      var h = document.documentElement;
      h.classList.add('fk-theme-anim');
      clearTimeout(themeTimer);
      themeTimer = setTimeout(function () { h.classList.remove('fk-theme-anim'); }, 500);
    }
    apply();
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
    setTheme(b.dataset.t === 'light', b);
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
  /* مدة الإعلان: تاريخ بداية ونهاية (YYYY-MM-DD) — بتتحسب في المتصفح وقت فتح الصفحة */
  function annDay(v) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(v || '').trim());
    return m ? Number(m[1]) * 10000 + Number(m[2]) * 100 + Number(m[3]) : 0;
  }
  function annToday() { var d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); }
  /* التواريخ بتتخزن جوه نص الإعلان نفسه (السكربت مش بيحفظ حقول زيادة)، وبتتشال قبل العرض */
  function annSplit(text) {
    var raw = String(text || '');
    var m = /\[\[\s*fk-sched\s*:\s*([0-9]{4}-[0-9]{2}-[0-9]{2})?\s*\.\.\s*([0-9]{4}-[0-9]{2}-[0-9]{2})?\s*\]\]/i.exec(raw);
    if (!m) return { text: raw, start: '', end: '' };
    return { text: raw.replace(m[0], '').replace(/\s+$/, ''), start: m[1] || '', end: m[2] || '' };
  }
  function annInWindow(a, sch) {
    var t = annToday();
    var f = annDay(sch.start || (a && a.start)), u = annDay(sch.end || (a && a.end));
    if (f && t < f) return false;   // لسه ما بدأش
    if (u && t > u) return false;   // اليوم اللي بعد آخر يوم = خلص
    return true;
  }
  function render() {
    var st = cached(), a = st && st.announcement;
    var sch = annSplit(a && a.text);
    var text = sch.text ? String(sch.text).trim() : '';
    var b = ensure(), track = document.getElementById('fkAnnTrack');
    if (!track) return;
    if (!a || !a.active || !text || !annInWindow(a, sch)) {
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

/* ============================================================
   فكرة: اللينكات القانونية + موافقة الكوكيز + تحسينات الوصول
   (مضافة ٢١ ديسمبر ٢٠٢٦)
   ============================================================ */
(function () {
  'use strict';
  var KEY = 'fk_consent_v1';
  function isEn() { try { return !!(window.I18N && I18N.lang === 'en'); } catch (e) { return false; } }
  function t(ar, en) { return isEn() ? en : ar; }
  function read() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, JSON.stringify({ analytics: v, at: new Date().toISOString() })); } catch (e) {} }

  function injectCss() {
    if (document.getElementById('fkLegalCss')) return;
    var css = ''
      + 'a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,[tabindex]:focus-visible{outline:2px solid #d49b27 !important;outline-offset:2px !important;border-radius:4px}'
      + '.fk-legal-links{margin-top:14px;padding-top:10px;border-top:1px solid rgba(148,163,184,.14);font-size:.74rem;line-height:1.9;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 18px;text-align:center}'
      + '.fk-legal-links a{color:inherit;text-decoration:none;border-bottom:1px dotted currentColor;opacity:.55;white-space:nowrap}'
      + '.fk-legal-links a:hover,.fk-legal-links a:focus-visible{opacity:1;color:#d49b27}'
      + '@media(max-width:600px){.fk-legal-links{gap:2px 14px;font-size:.72rem;line-height:2.1;padding-inline:4px}}'
      + '.fk-cb{position:fixed;inset-inline:0;bottom:0;z-index:99998;background:#101826;border-top:2px solid #d49b27;color:#e2e8f0;padding:12px 16px;display:flex;gap:12px;align-items:center;justify-content:center;flex-wrap:wrap;font-family:inherit;font-size:.92rem;line-height:1.7;box-shadow:0 -8px 30px rgba(0,0,0,.35)}'
      + 'body.white-mode .fk-cb{background:#fff;color:#0f172a;border-top-color:#a67512;box-shadow:0 -8px 30px rgba(15,23,42,.15)}'
      + '.fk-cb p{margin:0;max-width:640px}'
      + '.fk-cb a{color:#d49b27;text-decoration:underline}'
      + 'body.white-mode .fk-cb a{color:#8a5f0a}'
      + '.fk-cb-btns{display:flex;gap:8px;flex-shrink:0}'
      + '.fk-cb button{font-family:inherit;font-size:.9rem;font-weight:700;border-radius:7px;padding:8px 18px;cursor:pointer;border:1px solid #d49b27}'
      + '.fk-cb .fk-cb-yes{background:#d49b27;color:#0b1220}'
      + '.fk-cb .fk-cb-no{background:transparent;color:#e2e8f0;border-color:#64748b}'
      + 'body.white-mode .fk-cb .fk-cb-no{color:#0f172a}'
      + '@media(max-width:600px){.fk-cb{padding:10px 12px;font-size:.86rem}.fk-cb p{max-width:100%}.fk-cb-btns{width:100%;justify-content:flex-end}}';
    var st = document.createElement('style');
    st.id = 'fkLegalCss';
    st.textContent = css;
    document.head.appendChild(st);
  }

  function addLegalLinks() {
    var footers = document.querySelectorAll('footer');
    if (!footers.length) return;
    var f = footers[footers.length - 1];
    if (f.querySelector('.fk-legal-links')) return;
    var d = document.createElement('div');
    d.className = 'fk-legal-links';
    d.innerHTML = '<a href="/privacy.html">' + t('سياسة الخصوصية', 'Privacy Policy') + '</a>'
      + '<a href="/terms.html">' + t('الشروط والأحكام', 'Terms') + '</a>'
      + '<a href="/cookies.html">' + t('سياسة الكوكيز', 'Cookie Policy') + '</a>'
      + '<a href="#" id="fkCookieSettings">' + t('إعدادات الكوكيز', 'Cookie settings') + '</a>';
    f.appendChild(d);
    var s = d.querySelector('#fkCookieSettings');
    if (s) s.addEventListener('click', function (e) { e.preventDefault(); showBanner(true); });
  }

  var banner = null;
  function showBanner(force) {
    if (banner) { banner.style.display = 'flex'; return; }
    banner = document.createElement('div');
    banner.className = 'fk-cb';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', t('موافقة الكوكيز', 'Cookie consent'));
    banner.innerHTML = '<p>' + t('بنستخدم كوكيز للتحليلات عشان نعرف إيه اللي بيفيد زوارنا. مفيش كوكيز إعلانية ولا تتبع ليك بره الموقع.',
      'We use analytics cookies to understand what helps our visitors. No advertising cookies, no tracking outside this site.')
      + ' <a href="/cookies.html">' + t('التفاصيل', 'Details') + '</a></p>'
      + '<div class="fk-cb-btns">'
      + '<button type="button" class="fk-cb-no">' + t('رفض', 'Decline') + '</button>'
      + '<button type="button" class="fk-cb-yes">' + t('موافق', 'Accept') + '</button>'
      + '</div>';
    document.body.appendChild(banner);
    banner.querySelector('.fk-cb-yes').addEventListener('click', function () {
      save(true);
      banner.style.display = 'none';
      if (typeof window.fkLoadGA === 'function') window.fkLoadGA();
    });
    banner.querySelector('.fk-cb-no').addEventListener('click', function () {
      save(false);
      banner.style.display = 'none';
    });
  }
  function initBanner() {
    var c = read();
    if (c && typeof c.analytics === 'boolean') return;
    showBanner(false);
  }

  function fixWelcome() {
    var ov = document.getElementById('fekrahWelcomeOverlay');
    if (!ov) return;
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.setAttribute('aria-label', t('ترحيب', 'Welcome'));
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && typeof window.closeWelcomeScreen === 'function') window.closeWelcomeScreen();
    });
  }

  function boot() {
    injectCss();
    addLegalLinks();
    initBanner();
    fixWelcome();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  document.addEventListener('fekrah:lang', function () {
    var d = document.querySelector('.fk-legal-links');
    if (d && d.parentNode) d.parentNode.removeChild(d);
    if (banner && banner.parentNode) { banner.parentNode.removeChild(banner); banner = null; }
    addLegalLinks();
    var c = read();
    if (!(c && typeof c.analytics === 'boolean')) showBanner(false);
  });
})();
