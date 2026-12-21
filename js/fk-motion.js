/* ============================================================================
   فكرة للدعاية والإعلان — حركات الديسكتوب (٢١ ديسمبر ٢٠٢٦)
   ١) زرار مغناطيسي على أزرار الدعوة الأساسية (٧ بكسل بالكتير)
   ٢) نص بيضيء مع السكرول على العناوين الرئيسية
   ٣) صور بتتبدل مع السكرول في صفحة «أعمالنا»
   القواعد: بدون أي مكتبة خارجية. أي جهاز لمس أو مستخدم طالب تقليل الحركة
   بياخد الصفحة زي ما هي بالظبط — السكربت بيخرج من غير ما يلمس حاجة.
   ========================================================================== */
(function () {
  'use strict';

  var doc = document, win = window;
  if (win.__fkMotion) return;   /* الملف بيتحمّل مرة واحدة بس */
  win.__fkMotion = 1;

  function mq(q) {
    try { return !!(win.matchMedia && win.matchMedia(q).matches); } catch (e) { return false; }
  }

  /* موبايل/تابلت: مفيش أي تغيير */
  if (mq('(hover:none) and (pointer:coarse)')) return;
  /* المستخدم طالب تقليل الحركة: مفيش أي تغيير */
  if (mq('(prefers-reduced-motion: reduce)')) return;

  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function supports(cls) { try { return !!(win.CSS && CSS.supports && CSS.supports(cls, 'text')); } catch (e) { return false; } }

  /* ------------------------------------------------------------------ CSS */
  var css = [
    /* ٢) النص اللي بيضيء: نفس النص، الشفافية بس بتتحرك مع السكرول */
    '.fk-hl{background-image:linear-gradient(to left,#ffe4a8 0%,#ffe4a8 var(--fk-p,0%),rgba(212,155,39,.55) calc(var(--fk-p,0%) + 7%),rgba(212,155,39,.55) 100%);background-repeat:no-repeat;background-size:100% 100%;-webkit-background-clip:text!important;background-clip:text!important;-webkit-text-fill-color:transparent!important}',
    '.fk-hl.fk-hl-ltr{background-image:linear-gradient(to right,#ffe4a8 0%,#ffe4a8 var(--fk-p,0%),rgba(212,155,39,.55) calc(var(--fk-p,0%) + 7%),rgba(212,155,39,.55) 100%)}',
    'body.white-mode .fk-hl{background-image:linear-gradient(to left,#a67512 0%,#a67512 var(--fk-p,0%),rgba(166,117,18,.42) calc(var(--fk-p,0%) + 7%),rgba(166,117,18,.42) 100%)}',
    'body.white-mode .fk-hl.fk-hl-ltr{background-image:linear-gradient(to right,#a67512 0%,#a67512 var(--fk-p,0%),rgba(166,117,18,.42) calc(var(--fk-p,0%) + 7%),rgba(166,117,18,.42) 100%)}',
    /* ٣) كارت الأعمال اللي بيتبدل: صورة أساسية بتحدد المقاس، وصور فوقها بتبان بالتدريج */
    '.fk-swap{position:relative;display:block}',
    '.fk-swap .fk-sw{position:absolute;top:0;left:0;width:100%;height:100%!important;object-fit:cover;opacity:0;z-index:1}',
    '.fk-swap .fk-sw.fk-sw-base{position:relative;height:auto!important;opacity:1;z-index:0}',
    '.fk-swap .fk-sw.fk-on{opacity:1}',
    '.portfolio-item.fk-merged{display:none!important}'
  ].join('');

  var style = doc.createElement('style');
  style.id = 'fk-motion-css';
  style.appendChild(doc.createTextNode(css));
  (doc.head || doc.documentElement).appendChild(style);

  /* ============================================================ ١) المغناطيس */
  var MAG_X = 7, MAG_Y = 7;
  var magEl = null, magRect = null, magEv = null, magRaf = 0;

  function resetMag() {
    if (magEl) { magEl.style.transform = ''; magEl = null; magRect = null; }
  }

  function magFrame() {
    magRaf = 0;
    var e = magEv;
    if (!e) return;
    var t = (e.target && e.target.closest) ? e.target.closest('.btn-main') : null;
    if (t && t.closest('#site-footer,.fk-footer,#fekrahWelcomeOverlay,.welcome-overlay')) t = null;
    if (!t) { resetMag(); return; }
    if (t !== magEl) {
      resetMag();
      magEl = t;
      magRect = t.getBoundingClientRect();
    }
    var dx = clamp((e.clientX - (magRect.left + magRect.width / 2)) * 0.26, -MAG_X, MAG_X);
    var dy = clamp((e.clientY - (magRect.top + magRect.height / 2)) * 0.34, -MAG_Y, MAG_Y);
    t.style.transform = 'translate3d(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px,0)';
  }

  doc.addEventListener('pointermove', function (e) {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    magEv = e;
    if (!magRaf) magRaf = win.requestAnimationFrame(magFrame);
  }, { passive: true });

  doc.addEventListener('pointerdown', function (e) {
    if (e.pointerType && e.pointerType !== 'mouse') resetMag();
  }, { passive: true });

  win.addEventListener('scroll', function () { if (magEl) magRect = magEl.getBoundingClientRect(); }, { passive: true });
  win.addEventListener('resize', function () { magEv = null; resetMag(); }, { passive: true });
  win.addEventListener('blur', resetMag);

  /* ========================================================= ٢) النص اللي بيضيء */
  var hl = [];
  var HL_SUPPORT = supports('-webkit-background-clip') || supports('background-clip');

  function initHL() {
    if (!HL_SUPPORT) return;
    var hs = doc.querySelectorAll('h1, h2');
    for (var i = 0; i < hs.length; i++) {
      var h = hs[i];
      if (!h.textContent || h.textContent.replace(/\s+/g, ' ').trim().length < 12) continue;
      if (h.closest('#site-footer,.fk-footer,#fekrahWelcomeOverlay,.welcome-overlay,header,.fk-swap')) continue;
      h.classList.add('fk-hl');
      setDir(h);
      hl.push(h);
    }
  }

  function setDir(h) {
    var ltr = false;
    try { ltr = win.getComputedStyle(h).direction === 'ltr'; } catch (e) {}
    if (ltr) h.classList.add('fk-hl-ltr'); else h.classList.remove('fk-hl-ltr');
  }

  function hlFrame(vh) {
    for (var i = 0; i < hl.length; i++) {
      var h = hl[i];
      var r = h.getBoundingClientRect();
      if (r.bottom < -120 || r.top > vh + 120) continue;
      var p = clamp((0.88 * vh - r.top) / (0.42 * vh), 0, 1);
      h.style.setProperty('--fk-p', (p * 100).toFixed(1) + '%');
    }
  }

  /* ======================================================== ٣) صور بتتبدل */
  var swaps = [];

  function initSwap() {
    var items = doc.querySelectorAll('.portfolio-item[data-fk-swap]');
    var groups = {}, order = [];
    for (var i = 0; i < items.length; i++) {
      var g = items[i].getAttribute('data-fk-swap');
      if (!groups[g]) { groups[g] = []; order.push(g); }
      groups[g].push(items[i]);
    }
    for (var k = 0; k < order.length; k++) {
      var list = groups[order[k]];
      if (list.length < 2) continue;
      var host = list[0];
      var a = host.querySelector('a');
      var base = a && a.querySelector('img');
      if (!a || !base) continue;
      a.classList.add('fk-swap');
      base.className += ' fk-sw fk-sw-base';
      var layers = [base];
      for (var j = 1; j < list.length; j++) {
        var other = list[j];
        var oimg = other.querySelector('img');
        if (!oimg) continue;
        var im = oimg.cloneNode(false);   /* نفس الرابط بالظبط: مفيش أي صورة جديدة بتتحمّل */
        im.className = 'fk-sw';
        im.setAttribute('loading', 'lazy');
        im.setAttribute('decoding', 'async');
        a.appendChild(im);
        layers.push(im);
        other.classList.add('fk-merged');
      }
      if (layers.length > 1) swaps.push({ host: host, layers: layers, idx: 0 });
    }
  }

  function swapFrame(vh) {
    for (var i = 0; i < swaps.length; i++) {
      var s = swaps[i];
      var r = s.host.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) continue;
      var p = (vh - (r.top + r.height / 2)) / vh;   /* ٠ عند أسفل الشاشة، ١ عند أعلاها */
      var idx = p < 0.34 ? 0 : (p < 0.62 ? 1 : 2);
      if (idx === s.idx) continue;
      s.idx = idx;
      for (var j = 1; j < s.layers.length; j++) {
        if (j <= idx) s.layers[j].classList.add('fk-on');
        else s.layers[j].classList.remove('fk-on');
      }
    }
  }

  /* ============================================================ المحرك */
  var ticking = false;

  function frame() {
    ticking = false;
    var vh = win.innerHeight || 800;
    hlFrame(vh);
    swapFrame(vh);
  }

  function onScroll() {
    if (!ticking) { ticking = true; win.requestAnimationFrame(frame); }
  }

  function boot() {
    initHL();
    initSwap();
    frame();
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', boot);
  else boot();

  win.addEventListener('scroll', onScroll, { passive: true });
  win.addEventListener('resize', onScroll, { passive: true });
  win.addEventListener('load', onScroll);

  /* لو المستخدم بدّل اللغة والاتجاه، اتجاه إضاءة النص بيتظبط */
  doc.addEventListener('fekrah:lang', function () {
    for (var i = 0; i < hl.length; i++) setDir(hl[i]);
    onScroll();
  });
})();
