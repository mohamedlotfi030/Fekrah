/* ==========================================================================
   إنترو فكرة — لوجو ريفيل عند أول فتحة في الجلسة
   --------------------------------------------------------------------------
   • بيشتغل مرة واحدة في الجلسة (sessionStorage: fkIntroSeen).
   • بيتخطى خالص لو المستخدم مفعّل prefers-reduced-motion.
   • مفيش مكتبات ولا فيديو: صورة اللوجو الموجودة + SVG + Web Animations.
   • محتوى الصفحة بيحمّل عادي تحته، والإنترو مجرد طبقة فوقه (~2.5 ثانية).
   • أي ضغطة / سكرول / Esc بيتخطى الحركة فورًا.
   • ?fkintro=<ms> بيوقف الحركة عند لحظة معيّنة (لتصوير فريمات المعاينة بس).
   ========================================================================== */
(function () {
  'use strict';

  var KEY = 'fkIntroSeen';
  var D = document;
  var root = D.documentElement;

  var hit = /[?&]fkintro=(\d+)/.exec(location.search);
  var previewAt = hit ? parseInt(hit[1], 10) : null;

  if (previewAt === null) {
    try { if (sessionStorage.getItem(KEY) === '1') return; } catch (e) {}
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  }

  var mounted = false;
  var finished = false;
  var anims = [];
  var wrap = null;

  root.classList.add('fk-intro-pending');

  /* CSS حرج: يمنع ظهور الموقع للحظة قبل ما يتركب الإنترو.
     لو الملف الخارجي اتأخر، القاعدة دي لوحدها كفاية إن الشاشة تفضل غامقة. */
  var crit = D.createElement('style');
  crit.textContent =
    'html.fk-intro-pending body{visibility:hidden!important}' +
    'html.fk-intro-pending{overflow:hidden!important}';
  (D.head || root).appendChild(crit);

  var link = D.createElement('link');
  link.rel = 'stylesheet';
  link.href = '/assets/styles/fk-intro.css';
  (D.head || root).appendChild(link);

  /* شبكة أمان: لو أي حاجة وقفت، الموقع يرجع يبان */
  setTimeout(function () {
    if (!mounted) {
      root.classList.remove('fk-intro-pending');
      root.style.overflow = '';
    }
  }, 1800);

  function build() {
    wrap = D.createElement('div');
    wrap.className = 'fk-intro';
    wrap.id = 'fkIntro';
    wrap.innerHTML =
      '<div class="fk-intro-glow"></div>' +
      '<div class="fk-intro-flash"></div>' +
      '<svg class="fk-intro-arc" viewBox="0 0 1200 600" preserveAspectRatio="none" aria-hidden="true">' +
        '<defs><linearGradient id="fkIntroGold" x1="0" y1="1" x2="1" y2="0">' +
          '<stop offset="0" stop-color="#8a5c17"></stop>' +
          '<stop offset="0.35" stop-color="#d49b27"></stop>' +
          '<stop offset="0.55" stop-color="#f7e3ae"></stop>' +
          '<stop offset="0.78" stop-color="#d49b27"></stop>' +
          '<stop offset="1" stop-color="#7a4f14"></stop>' +
        '</linearGradient></defs>' +
        '<path d="M-70 512 C 250 516 330 344 620 330 C 900 316 980 132 1270 96"></path>' +
      '</svg>' +
      '<div class="fk-intro-stage">' +
        '<div class="fk-intro-mark">' +
          '<span class="fk-intro-foil"></span>' +
          '<img class="fk-intro-color" src="/assets/images/opt/logo-intro.webp" width="298" height="374" ' +
               'alt="فكرة للدعاية والإعلان" decoding="async">' +
          '<span class="fk-intro-sheen"></span>' +
        '</div>' +
        '<div class="fk-intro-rule"></div>' +
        '<div class="fk-intro-name">فكرة للدعاية والإعلان</div>' +
      '</div>' +
      '<button class="fk-intro-skip" type="button" tabindex="0">تخطي</button>';

    D.body.appendChild(wrap);
    mounted = true;
    root.classList.remove('fk-intro-pending');
    root.style.overflow = 'hidden';
    run();
  }

  function run() {
    var q = function (s) { return wrap.querySelector(s); };
    var mark = q('.fk-intro-mark');
    var glow = q('.fk-intro-glow');
    var flash = q('.fk-intro-flash');
    var arc = q('.fk-intro-arc');
    var path = q('.fk-intro-arc path');
    var foil = q('.fk-intro-foil');
    var color = q('.fk-intro-color');
    var sheen = q('.fk-intro-sheen');
    var rule = q('.fk-intro-rule');
    var name = q('.fk-intro-name');
    var skip = q('.fk-intro-skip');
    var stage = q('.fk-intro-stage');

    var A = function (el, frames, opts) {
      var o = { fill: 'both', easing: 'linear' };
      for (var k in opts) o[k] = opts[k];
      var a = el.animate(frames, o);
      anims.push(a);
      return a;
    };

    var OUT = 'cubic-bezier(.76,0,.24,1)';
    var SMOOTH = 'cubic-bezier(.62,0,.24,1)';

    /* ١) القوس الذهبي بيترسم ويعبر الشاشة */
    path.setAttribute('pathLength', '1');
    path.style.strokeDasharray = '1';
    path.style.strokeDashoffset = '1';

    A(arc, [{ opacity: 0 }, { opacity: 0.9, offset: 0.1 }, { opacity: 0.9, offset: 0.42 }, { opacity: 0 }],
      { duration: 1000, delay: 40, easing: 'ease-out' });
    A(path, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }],
      { duration: 640, delay: 60, easing: SMOOTH });

    /* ٢) الهالة */
    A(glow, [{ opacity: 0, transform: 'scale(.78)' }, { opacity: 1, transform: 'scale(1.06)', offset: 0.55 }, { opacity: 0.72, transform: 'scale(1)' }],
      { duration: 1500, delay: 120, easing: 'ease-out' });

    /* ٣) اللوجو بيترسم: كشف من الشمال لليمين مع القوس + سكيل ناعم */
    A(mark, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }],
      { duration: 720, delay: 320, easing: SMOOTH });
    A(mark, [{ transform: 'scale(.86)' }, { transform: 'scale(1)' }],
      { duration: 1080, delay: 260, easing: 'cubic-bezier(.16,.84,.24,1)' });

    /* ٤) لمعة الفويل بتجري جوه شكل اللوجو */
    A(foil, [{ backgroundPosition: '130% 0' }, { backgroundPosition: '-30% 0' }],
      { duration: 1500, delay: 360, easing: SMOOTH });

    /* ٥) الاستقرار: الفويل يسلم اللوجو الحقيقي بلونه */
    A(color, [{ opacity: 0 }, { opacity: 1 }], { duration: 230, delay: 1150, easing: 'ease-out' });
    A(flash, [{ opacity: 0, transform: 'scale(.6)' }, { opacity: 0.9, transform: 'scale(1)', offset: 0.42 }, { opacity: 0, transform: 'scale(1.12)' }],
      { duration: 620, delay: 1090, easing: 'ease-out' });
    A(sheen, [{ backgroundPosition: '180% 0' }, { backgroundPosition: '-60% 0' }],
      { duration: 760, delay: 1140, easing: SMOOTH });

    /* ٦) الخط + الاسم */
    A(rule, [{ width: '0px', opacity: 0 }, { width: '76px', opacity: 1 }],
      { duration: 480, delay: 1180, easing: SMOOTH });
    A(name, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: 520, delay: 1280, easing: 'cubic-bezier(.22,.9,.3,1)' });

    A(skip, [{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: 1500 });

    /* ٧) الخروج: الستارة تطلع لفوق والموقع يبان تحتها */
    A(wrap, [{ transform: 'translateY(0)' }, { transform: 'translateY(-100%)' }],
      { duration: 560, delay: 1960, easing: OUT });
    A(stage, [{ transform: 'translateY(0) scale(1)' }, { transform: 'translateY(-26px) scale(1.04)' }],
      { duration: 620, delay: 1900, easing: OUT });

    if (previewAt !== null) {
      anims.forEach(function (a) { a.pause(); a.currentTime = previewAt; });
      skip.style.display = 'none';
      return;
    }

    var timer = setTimeout(end, 2520);

    function end() {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
      ['pointerdown', 'wheel', 'touchstart'].forEach(function (ev) {
        D.removeEventListener(ev, onAny);
      });
      D.removeEventListener('keydown', onKey);
      if (wrap && wrap.parentNode) wrap.parentNode.removeChild(wrap);
      root.style.overflow = '';
      try { window.dispatchEvent(new Event('fkintroend')); } catch (e) {}
    }

    /* تخطي: أي ضغطة أو سكرول أو Esc */
    function skipNow() {
      if (finished) return;
      anims.forEach(function (a) { try { a.pause(); } catch (e) {} });
      try {
        var out = wrap.animate([{ opacity: 1 }, { opacity: 0 }],
          { duration: 220, easing: 'ease-out', fill: 'both' });
        out.onfinish = end;
      } catch (e) { end(); }
      setTimeout(end, 260);
    }

    function onKey(e) {
      if (e.key !== 'Escape' && e.key !== 'Enter' && e.key !== ' ') return;
      skipNow();
    }
    function onAny() { skipNow(); }
    ['pointerdown', 'wheel', 'touchstart'].forEach(function (ev) {
      D.addEventListener(ev, onAny, { passive: true });
    });
    D.addEventListener('keydown', onKey);
    skip.addEventListener('click', function (e) { e.preventDefault(); skipNow(); });
  }

  function ready(fn) {
    if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', fn, { once: true });
    else fn();
  }

  var cssReady = false;
  var domReady = false;
  function maybe() {
    if (!cssReady || !domReady || mounted) return;
    if (!D.body) return;
    build();
  }
  link.addEventListener('load', function () { cssReady = true; maybe(); });
  link.addEventListener('error', function () { cssReady = true; maybe(); });
  ready(function () { domReady = true; maybe(); });
  setTimeout(function () { cssReady = true; maybe(); }, 300);
})();
