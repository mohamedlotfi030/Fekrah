/* ==========================================================================
   إنترو فكرة — اللوجو بينمو ويتفتّح عند أول فتحة في الجلسة
   --------------------------------------------------------------------------
   • بيشتغل مرة واحدة في الجلسة (sessionStorage: fkIntroSeen).
   • بيتخطى خالص لو المستخدم مفعّل prefers-reduced-motion.
   • مفيش مكتبات ولا فيديو: صورة اللوجو الموجودة + SVG + Web Animations.
   • محتوى الصفحة بيحمّل عادي تحته، والإنترو مجرد طبقة فوقه (~3.1 ثانية).
   • الحركة مش بتبدأ غير لما صورة اللوجو تكون جاهزة (مفيش لحظة فاضية).
   • أي ضغطة / سكرول / Esc بيتخطى الحركة فورًا.
   • ?fkintro=<ms> بيوقف الحركة عند لحظة معيّنة (لتصوير فريمات المعاينة بس).
   ========================================================================== */
(function () {
  'use strict';

  var KEY = 'fkIntroSeen';
  var D = document;
  var root = D.documentElement;

  /* لوجو الهيدر بيبدأ يتحمّل من أول لحظة (preload) بدل ما يستنى الـCSS.
     بنختار نفس النسخة اللي الثيم هيعرضها: الافتراضي فاتح، ولو محفوظ غامق نجيب الغامق. */
  (function preloadHeaderLogo() {
    var light = true;
    try { light = localStorage.getItem('siteColor') !== 'dark'; } catch (e) {}
    var pre = D.createElement('link');
    pre.rel = 'preload';
    pre.as = 'image';
    pre.setAttribute('fetchpriority', 'high');
    pre.href = light
      ? '/assets/images/opt/logo-official-horiz-color-light.webp'
      : '/assets/images/opt/logo-official-horiz-color.webp';
    (D.head || root).appendChild(pre);
  })();

  var hit = /[?&]fkintro=(\d+)/.exec(location.search);
  var previewAt = hit ? parseInt(hit[1], 10) : null;

  if (previewAt === null) {
    try { if (sessionStorage.getItem(KEY) === '1') return; } catch (e) {}
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  }

  /* اللوجو اللي الريفيل بيرسمه: يبدأ تحميله بدري عشان الحركة متستناهوش */
  (function preloadIntroLogo() {
    var pre = D.createElement('link');
    pre.rel = 'preload';
    pre.as = 'image';
    pre.setAttribute('fetchpriority', 'high');
    pre.href = '/assets/images/opt/logo-intro.webp';
    (D.head || root).appendChild(pre);
  })();

  var mounted = false;
  var finished = false;
  var anims = [];
  var wrap = null;

  root.classList.add('fk-intro-pending');

  /* CSS حرج: يمنع ظهور الموقع للحظة قبل ما يتركب الإنترو. */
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

  var STEM_D = 'M50 104 C52.4 95 43.8 91 46.6 84 C49.4 77.4 50 77 50 73.2';

  function build() {
    wrap = D.createElement('div');
    wrap.className = 'fk-intro';
    wrap.id = 'fkIntro';
    wrap.innerHTML =
      '<div class="fk-intro-glowbg"></div>' +
      '<div class="fk-intro-stemwrap">' +
        '<svg class="fk-intro-stem" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
          '<defs><linearGradient id="fkStemGrad" x1="0" y1="1" x2="0" y2="0">' +
            '<stop offset="0" stop-color="#7a4f14"></stop>' +
            '<stop offset="0.45" stop-color="#d49b27"></stop>' +
            '<stop offset="0.8" stop-color="#f3d79a"></stop>' +
            '<stop offset="1" stop-color="#fff6da"></stop>' +
          '</linearGradient></defs>' +
          '<path class="s-glow" d="' + STEM_D + '"></path>' +
          '<path class="s-main" d="' + STEM_D + '"></path>' +
        '</svg>' +
      '</div>' +
      '<div class="fk-intro-tip"></div>' +
      '<div class="fk-intro-lock">' +
        '<div class="fk-intro-mark">' +
          '<div class="fk-intro-ring"></div>' +
          '<span class="fk-intro-foil"></span>' +
          '<img class="fk-intro-color" src="/assets/images/opt/logo-intro.webp" width="298" height="374" ' +
               'alt="فكرة للدعاية والإعلان" decoding="async">' +
          '<span class="fk-intro-sheen"></span>' +
        '</div>' +
      '</div>' +
      '<button class="fk-intro-skip" type="button" tabindex="0">تخطي</button>';

    D.body.appendChild(wrap);
    mounted = true;
    root.classList.remove('fk-intro-pending');
    root.style.overflow = 'hidden';
    startWhenReady();
  }

  /* الحركة مش بتبدأ غير لما اللوجو يكون متحمّل ومفكوك، عشان الكشف
     ميعرضش لحظة فاضية على الشبكات البطيئة. */
  function startWhenReady() {
    var started = false;
    function go() {
      if (started || finished) return;
      started = true;
      run();
    }
    var img = wrap.querySelector('.fk-intro-color');
    if (img && img.decode) {
      img.decode().then(go, go);
    } else if (img) {
      if (img.complete) go();
      else { img.addEventListener('load', go); img.addEventListener('error', go); }
    }
    setTimeout(go, 700);
  }

  function run() {
    var q = function (s) { return wrap.querySelector(s); };
    var lock = q('.fk-intro-lock');
    var mark = q('.fk-intro-mark');
    var ring = q('.fk-intro-ring');
    var foil = q('.fk-intro-foil');
    var color = q('.fk-intro-color');
    var sheen = q('.fk-intro-sheen');
    var stemwrap = q('.fk-intro-stemwrap');
    var tip = q('.fk-intro-tip');
    var glowbg = q('.fk-intro-glowbg');
    var skip = q('.fk-intro-skip');

    var A = function (el, frames, opts) {
      var o = { fill: 'both', easing: 'linear' };
      for (var k in opts) o[k] = opts[k];
      var a = el.animate(frames, o);
      anims.push(a);
      return a;
    };

    var SMOOTH = 'cubic-bezier(.62,0,.24,1)';
    var GROW = 'cubic-bezier(.22,.72,.2,1)';
    var EXPO = 'cubic-bezier(.16,.84,.24,1)';

    /* ١) النقطة + الساق بتنمو من تحت لفوق */
    A(tip, [{ opacity: 0, transform: 'scale(.4)' }, { opacity: 1, transform: 'scale(1)' }],
      { duration: 260, delay: 0, easing: 'ease-out' });
    A(stemwrap, [{ clipPath: 'inset(0% 0 100% 0)' }, { clipPath: 'inset(0% 0 0% 0)' }],
      { duration: 860, delay: 80, easing: GROW });
    A(tip, [{ top: '104%' }, { top: '73.2%' }], { duration: 860, delay: 80, easing: GROW });
    A(tip, [{ opacity: 1 }, { opacity: 0 }], { duration: 260, delay: 860, easing: 'ease-in' });

    /* ٢) التفتّح من قلب اللمبة */
    A(mark, [{ clipPath: 'circle(0% at 50% 30%)' }, { clipPath: 'circle(155% at 50% 30%)' }],
      { duration: 760, delay: 700, easing: SMOOTH });
    A(lock, [{ transform: 'translateY(-100%) scale(.86)' }, { transform: 'translateY(-100%) scale(1)' }],
      { duration: 1250, delay: 600, easing: EXPO });
    A(ring, [{ opacity: 0, transform: 'translate(-50%,-50%) scale(.15)' },
             { opacity: 0.75, transform: 'translate(-50%,-50%) scale(.9)', offset: 0.35 },
             { opacity: 0, transform: 'translate(-50%,-50%) scale(1.6)' }],
      { duration: 1150, delay: 700, easing: 'ease-out' });
    A(glowbg, [{ opacity: 0 }, { opacity: 1, offset: 0.55 }, { opacity: 0.75 }],
      { duration: 1400, delay: 620, easing: 'ease-out' });

    /* ٣) فويل دهبي بيجري جوه شكل اللوجو، وبعدها اللون الحقيقي */
    A(foil, [{ backgroundPosition: '120% 0' }, { backgroundPosition: '-30% 0' }],
      { duration: 1500, delay: 760, easing: SMOOTH });
    A(color, [{ opacity: 0 }, { opacity: 1 }], { duration: 420, delay: 1280, easing: 'ease-out' });
    A(sheen, [{ backgroundPosition: '180% 0' }, { backgroundPosition: '-60% 0' }],
      { duration: 900, delay: 1320, easing: SMOOTH });

    /* ٤) تمايل خفيف زي الزهرة */
    A(lock, [{ transform: 'translateY(-100%) scale(1) rotate(0deg)' },
             { transform: 'translateY(-100%) scale(1.006) rotate(-.45deg)', offset: 0.45 },
             { transform: 'translateY(-100%) scale(1.004) rotate(.35deg)', offset: 0.75 },
             { transform: 'translateY(-100%) scale(1) rotate(0deg)' }],
      { duration: 2200, delay: 1500, easing: 'ease-in-out' });
    A(sheen, [{ backgroundPosition: '180% 0' }, { backgroundPosition: '-60% 0' }],
      { duration: 1000, delay: 2500, easing: SMOOTH });

    A(skip, [{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: 900 });

    /* ٥) الخروج */
    A(wrap, [{ opacity: 1 }, { opacity: 0 }], { duration: 280, delay: 2920, easing: 'ease-in' });

    if (previewAt !== null) {
      anims.forEach(function (a) { a.pause(); a.currentTime = previewAt; });
      skip.style.display = 'none';
      return;
    }

    var timer = setTimeout(end, 3260);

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
