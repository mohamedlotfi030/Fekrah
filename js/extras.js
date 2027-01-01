/* فكرة: زر واتساب العائم + تثبيت التطبيق (PWA) */
(function () {
  var NUM = '201111049778';
  function pageLabel() {
    var pn = document.getElementById('pName');
    if (pn && pn.textContent && pn.textContent.trim() && pn.textContent.trim() !== 'تحميل...') return 'المنتج: ' + pn.textContent.trim();
    var h = document.querySelector('h1');
    var t = (h && h.textContent.trim()) || document.title || '';
    return 'صفحة: ' + t.replace(/\s+/g, ' ').slice(0, 80);
  }
  function waHref() {
    var msg = 'مرحباً فكرة للدعاية والإعلان، أنا بتصفح موقعكم (' + pageLabel() + ') وعايز أستفسر.';
    return 'https://wa.me/' + NUM + '?text=' + encodeURIComponent(msg);
  }
  var css = document.createElement('style');
  css.textContent =
    '#fkWa{position:fixed;left:14px;bottom:14px;width:52px;height:52px;border-radius:50%;background:#16a34a;color:#fff;display:flex;align-items:center;justify-content:center;font-size:28px;text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.35);z-index:9000}' +
    '#fkWa:active{transform:scale(.95)}' +
    '#fkInstall{position:fixed;left:74px;bottom:22px;z-index:9000;display:none;align-items:center;gap:6px;background:#0f172a;color:#d49b27;border:1px solid #d49b27;border-radius:20px;padding:6px 8px 6px 12px;font:600 13px Tahoma,Arial,sans-serif;cursor:pointer;box-shadow:0 3px 10px rgba(0,0,0,.35)}' +
    '#fkInstall span{color:#d49b27!important}' +
    '#fkInstall b{font-weight:400;color:#94a3b8;padding:0 4px;font-size:16px}' +
    '#fkInstHelp{position:fixed;inset:0;background:rgba(0,0,0,.65);z-index:9500;display:none;align-items:center;justify-content:center;padding:20px}' +
    '#fkInstHelp div{background:#fff;color:#111;border-radius:12px;max-width:340px;padding:20px;font:15px/1.8 Tahoma,Arial,sans-serif;direction:rtl;text-align:right}' +
    '#fkInstHelp button{margin-top:10px;background:#0f172a;color:#fff;border:0;border-radius:8px;padding:8px 18px;cursor:pointer}';
  document.head.appendChild(css);

  function ready(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }
  ready(function () {
    if (!document.querySelector('link[href*="font-awesome"],link[href*="fontawesome"]')) { /* الأيقونة تعمل بالنص لو الخط غير محمّل */ }
    var wa = document.createElement('a');
    wa.id = 'fkWa'; wa.href = waHref(); wa.target = '_blank'; wa.rel = 'noopener';
    wa.setAttribute('aria-label', 'تواصل معنا عبر واتساب');
    wa.innerHTML = '<i class="fab fa-whatsapp"></i>';
    wa.addEventListener('click', function () { wa.href = waHref(); try { if (window.gtag) gtag('event', 'whatsapp_click', { link_url: wa.href }); } catch (e) {} });
    setTimeout(function () { wa.href = waHref(); }, 1500);
    document.body.appendChild(wa);

    // تثبيت التطبيق
    var standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    if (standalone || localStorage.getItem('fkInstDismissed')) return;
    var ua = navigator.userAgent || '';
    var isIOS = /iphone|ipad|ipod/i.test(ua);
    var isMobile = /android|iphone|ipad|ipod|mobile/i.test(ua);
    var deferred = null;
    var btn = document.createElement('div');
    btn.id = 'fkInstall';
    btn.innerHTML = '<span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-2px;margin-inline-end:5px"><path d="M12 3v11"/><path d="M7.5 10.5 12 15l4.5-4.5"/><path d="M4.5 20.5h15"/></svg>حمّل التطبيق</span><b id="fkInstX" aria-label="إغلاق">×</b>';
    document.body.appendChild(btn);
    var help = document.createElement('div');
    help.id = 'fkInstHelp';
    help.innerHTML = '<div><div id="fkInstTxt" style="padding:0;max-width:none"></div><button id="fkInstOk">تمام</button></div>';
    document.body.appendChild(help);
    function show() { btn.style.display = 'flex'; }
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; show(); });
    window.addEventListener('appinstalled', function () { btn.style.display = 'none'; });
    if (isMobile) show();
    document.getElementById('fkInstX').addEventListener('click', function (e) {
      e.stopPropagation(); btn.style.display = 'none'; localStorage.setItem('fkInstDismissed', '1');
    });
    document.getElementById('fkInstOk').addEventListener('click', function () { help.style.display = 'none'; });
    btn.addEventListener('click', function () {
      if (deferred) { deferred.prompt(); deferred.userChoice.finally(function () { deferred = null; btn.style.display = 'none'; }); return; }
      var t = isIOS
        ? '<b>على الآيفون (Safari):</b><br>اضغط زر المشاركة <b>⬆️</b> ثم اختار <b>"إضافة إلى الشاشة الرئيسية"</b>.'
        : '<b>على أندرويد (Chrome):</b><br>اضغط القائمة <b>⋮</b> ثم اختار <b>"تثبيت التطبيق"</b> أو <b>"إضافة إلى الشاشة الرئيسية"</b>.';
      document.getElementById('fkInstTxt').innerHTML = t;
      help.style.display = 'flex';
    });
  });

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('/sw.js').catch(function () {}); });
  }
})();

/* ===== الرجوع من واتساب: بنرجّعه لمكانه في الصفحة بدل ما يبدأ من الأول ===== */
(function () {
  var KEY = 'fk_return_v1';
  var TTL = 15 * 60 * 1000; // 15 دقيقة
  function isWa(a) {
    var h = a && a.getAttribute && a.getAttribute('href');
    return !!h && /(?:wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)/i.test(h);
  }
  function save() {
    try {
      sessionStorage.setItem(KEY, JSON.stringify({
        p: location.pathname + location.search,
        y: window.pageYOffset || document.documentElement.scrollTop || 0,
        t: Date.now()
      }));
    } catch (e) {}
  }
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a') : null;
    if (a && isWa(a)) save();
  }, true);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') save();
  });
  window.addEventListener('pagehide', save);

  var userMoved = false;
  ['wheel', 'touchmove', 'keydown'].forEach(function (ev) {
    window.addEventListener(ev, function () { userMoved = true; }, { passive: true, once: true });
  });
  function restore() {
    var d = null;
    try { d = JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch (e) {}
    if (!d || !d.y || !d.p) return;
    if (d.p !== location.pathname + location.search) return;
    if (Date.now() - d.t > TTL) { try { sessionStorage.removeItem(KEY); } catch (e) {} return; }
    if (location.hash) return;
    var y = d.y;
    try { sessionStorage.removeItem(KEY); } catch (e) {}
    // بنلغي التمرير الناعم مؤقتًا عشان الرجوع يبقى فوري ومظبوط
    var de = document.documentElement, prevSB = de.style.scrollBehavior, prevBSB = document.body.style.scrollBehavior;
    de.style.scrollBehavior = 'auto';
    document.body.style.scrollBehavior = 'auto';
    function jump(v) {
      try { window.scrollTo({ top: v, left: 0, behavior: 'instant' }); }
      catch (e) { window.scrollTo(0, v); }
    }
    var tries = 0, lastH = 0;
    (function step() {
      if (userMoved) { de.style.scrollBehavior = prevSB; document.body.style.scrollBehavior = prevBSB; return; }
      var h = de.scrollHeight;
      if (Math.abs((window.pageYOffset || 0) - y) > 6 || h !== lastH) jump(y);
      lastH = h;
      if (++tries < 10) { setTimeout(step, 130); }
      else { de.style.scrollBehavior = prevSB; document.body.style.scrollBehavior = prevBSB; }
    })();
  }
  if (document.readyState === 'complete') restore();
  else window.addEventListener('load', function () { setTimeout(restore, 50); });
})();

/* حركات الديسكتوب (زرار مغناطيسي + نص بيضيء مع السكرول + صور بتتبدل في الأعمال).
   الملف نفسه بيتحمّل هنا مرة واحدة، وبيقفل نفسه على أجهزة اللمس أو لو المستخدم طالب تقليل الحركة. */
(function () {
  if (window.__fkMotion || document.getElementById('fk-motion-js')) return;
  var s = document.createElement('script');
  s.id = 'fk-motion-js';
  s.src = '/js/fk-motion.js';
  s.async = true;
  (document.head || document.documentElement).appendChild(s);
})();
