/* ============================================================================
   فكرة للدعاية والإعلان — لمسات الحركة (٢ يناير ٢٠٢٧)
   أفكار مأخوذة من مكتبات مفتوحة المصدر، ومكتوبة هنا بجافاسكربت عادي من غير
   أي مكتبة أو تحميل خارجي (الموقع HTML ثابت مش React):
   ١) عداد أرقام بيلف خانة خانة لما يظهر (فكرة NumberFlow)
   ٢) ظهور هادي للأقسام والكروت مع السكرول (فكرة Motion inView / Animate UI)
   ٣) شريط شركاء النجاح: أطراف بتختفي بنعومة + وقفة بالماوس والكيبورد (فكرة Magic UI Marquee)
   ٤) أزرار فلاتر المعرض: خلفية ذهبية بتتزحلق للزرار المختار (فكرة Segmented Control من affectUI)
   منحنى الحركة: cubic-bezier(.22,1,.36,1) — easeOutQuint، هادي ومن غير ارتداد.
   أي مستخدم طالب تقليل الحركة بياخد كل حاجة ثابتة وظاهرة على طول.
   ========================================================================== */
(function () {
  'use strict';
  var doc = document, win = window;
  if (win.__fkPolish) return;
  win.__fkPolish = 1;

  var EASE = 'cubic-bezier(.22,1,.36,1)';
  function mq(q) { try { return !!(win.matchMedia && win.matchMedia(q).matches); } catch (e) { return false; } }
  var still = mq('(prefers-reduced-motion: reduce)');
  var hasIO = 'IntersectionObserver' in win;

  /* ------------------------------------------------------------------ CSS */
  var css = [
    /* ١) الأرقام */
    '.fk-num{display:inline-flex;direction:ltr;unicode-bidi:isolate;font-variant-numeric:tabular-nums;line-height:1}',
    '.fk-d{display:inline-block;height:1em;overflow:hidden;position:relative}',
    '.fk-dc{display:flex;flex-direction:column;transform:translateY(0);transition:transform 1.3s ' + EASE + '}',
    '.fk-dc>span{height:1em;line-height:1em;text-align:center}',
    '.fk-sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}',
    /* ٣) شريط شركاء النجاح */
    '#clients .clients-slider{-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 8%,#000 92%,transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 8%,#000 92%,transparent 100%)}',
    '#clientsTrack{animation-duration:42s!important}',
    '#clientsTrack:focus-within{animation-play-state:paused}',
    '@media (prefers-reduced-motion: reduce){#clientsTrack{animation:none!important;flex-wrap:wrap;justify-content:center;width:auto!important}#clientsTrack .fk-dup{display:none}#clients .clients-slider{-webkit-mask-image:none;mask-image:none}}',
    /* ٤) فلاتر المعرض */
    '.filter-buttons.fk-seg{position:relative;isolation:isolate}',
    '.fk-seg .filter-btn{position:relative;z-index:1}',
    '.fk-seg .filter-btn.active,body.white-mode .fk-seg .filter-btn.active{background:transparent!important;box-shadow:none!important}',
    '.fk-seg-pill{position:absolute;top:0;left:0;z-index:0;border-radius:30px;pointer-events:none;background:linear-gradient(135deg,var(--gold-main),var(--gold-dark));box-shadow:0 4px 15px var(--shadow-gold,rgba(200,144,32,.28));transition:transform .55s ' + EASE + ',width .55s ' + EASE + ',height .55s ' + EASE + '}',
    '@media (prefers-reduced-motion: reduce){.fk-seg-pill{transition:none}}'
  ].join('');
  var style = doc.createElement('style');
  style.id = 'fk-polish-css';
  style.appendChild(doc.createTextNode(css));
  (doc.head || doc.documentElement).appendChild(style);

  /* ================================================ ١) عداد الأرقام */
  function buildNum(el) {
    var txt = String(el.getAttribute('data-to') || el.textContent).replace(/[^0-9]/g, '');
    if (!txt) return null;
    var sr = doc.createElement('span');
    sr.className = 'fk-sr';
    sr.textContent = el.textContent.trim();
    var box = doc.createElement('span');
    box.setAttribute('aria-hidden', 'true');
    box.style.display = 'inline-flex';
    var cols = [];
    for (var i = 0; i < txt.length; i++) {
      var d = doc.createElement('span'); d.className = 'fk-d';
      var c = doc.createElement('span'); c.className = 'fk-dc';
      for (var n = 0; n <= 9; n++) { var s = doc.createElement('span'); s.textContent = n; c.appendChild(s); }
      d.appendChild(c); box.appendChild(d);
      cols.push({ col: c, to: +txt.charAt(i) });
    }
    var prefix = el.getAttribute('data-prefix');
    el.textContent = '';
    el.appendChild(sr);
    if (prefix) { var p = doc.createElement('span'); p.setAttribute('aria-hidden', 'true'); p.textContent = prefix; el.appendChild(p); }
    el.appendChild(box);
    return cols;
  }
  function roll(cols) {
    cols.forEach(function (o, i) {
      o.col.style.transitionDelay = (i * 0.09) + 's';
      o.col.style.transform = 'translateY(' + (-o.to) + 'em)';
    });
  }
  function initNums() {
    var els = doc.querySelectorAll('.fk-num');
    if (!els.length || still || !hasIO) return;   /* الرقم بيفضل مكتوب ثابت زي ما هو في الصفحة */
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var cols = en.target.__fkCols;
        if (cols) requestAnimationFrame(function () { requestAnimationFrame(function () { roll(cols); }); });
      });
    }, { threshold: 0.6 });
    [].forEach.call(els, function (el) {
      var cols = buildNum(el);
      if (!cols) return;
      el.__fkCols = cols;
      io.observe(el);
    });
  }

  /* ================================================ ٢) ظهور الأقسام */
  var REVEAL = [
    '#our-services .service-box',
    '#our-products h2', '#our-products p',
    '#fk-stats .fk-stat',
    '#clients h2', '#clients p',
    '#contact-section h2', '#contact-section .card',
    '.faq-item'
  ].join(',');
  function initReveal() {
    if (still || !hasIO || !doc.body.animate) return;
    var vh = win.innerHeight || 800;
    var els = [].filter.call(doc.querySelectorAll(REVEAL), function (el) {
      /* اللي ظاهر أول ما الصفحة تفتح مبيتخبّاش خالص */
      return el.getBoundingClientRect().top > vh;
    });
    if (!els.length) return;
    els.forEach(function (el) { el.style.opacity = '0'; });
    var batch = 0, batchT = 0;
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        io.unobserve(el);
        var delay = Math.min(batch, 4) * 70;
        batch += 1;
        clearTimeout(batchT);
        batchT = setTimeout(function () { batch = 0; }, 120);
        el.style.opacity = '';
        el.animate(
          [{ opacity: 0, translate: '0 18px' }, { opacity: 1, translate: '0 0' }],
          { duration: 750, delay: delay, easing: EASE, fill: 'backwards' }
        );
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { io.observe(el); });
    /* أمان: لو حاجة فضلت مخفية لأي سبب، تظهر بعد ٦ ثواني */
    setTimeout(function () { els.forEach(function (el) { if (el.style.opacity === '0') el.style.opacity = ''; }); }, 6000);
  }

  /* ================================================ ٣) شريط شركاء النجاح */
  function initClients() {
    var track = doc.getElementById('clientsTrack');
    if (!track) return;
    function mark() {
      var kids = track.children, n = kids.length / 3;
      if (!kids.length || n % 1) return false;
      for (var i = n; i < kids.length; i++) {
        kids[i].classList.add('fk-dup');
        kids[i].setAttribute('aria-hidden', 'true');
        var img = kids[i].querySelector('img'); if (img) img.setAttribute('alt', '');
      }
      return true;
    }
    if (!mark() && win.MutationObserver) {
      var mo = new MutationObserver(function () { if (mark()) mo.disconnect(); });
      mo.observe(track, { childList: true });
    }
  }

  /* ================================================ ٤) فلاتر المعرض */
  function initSeg() {
    var box = doc.querySelector('.filter-buttons');
    if (!box || !box.querySelector('.filter-btn')) return;
    var pill = doc.createElement('span');
    pill.className = 'fk-seg-pill';
    pill.setAttribute('aria-hidden', 'true');
    box.insertBefore(pill, box.firstChild);
    box.classList.add('fk-seg');
    function place(instant) {
      var a = box.querySelector('.filter-btn.active');
      if (!a) { pill.style.opacity = '0'; return; }
      pill.style.opacity = '';
      if (instant) pill.style.transition = 'none';
      pill.style.width = a.offsetWidth + 'px';
      pill.style.height = a.offsetHeight + 'px';
      pill.style.transform = 'translate(' + a.offsetLeft + 'px,' + a.offsetTop + 'px)';
      if (instant) { void pill.offsetWidth; pill.style.transition = ''; }
    }
    box.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('.filter-btn')) requestAnimationFrame(function () { place(false); });
    });
    var rt = 0;
    win.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { place(true); }, 80); });
    /* تغيير اللغة أو الخط بيغيّر عرض الأزرار */
    if (win.ResizeObserver) new ResizeObserver(function () { place(true); }).observe(box);
    place(true);
    win.addEventListener('load', function () { place(true); });
  }

  function start() {
    try { initNums(); } catch (e) {}
    try { initReveal(); } catch (e) {}
    try { initClients(); } catch (e) {}
    try { initSeg(); } catch (e) {}
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start);
  else start();
})();
