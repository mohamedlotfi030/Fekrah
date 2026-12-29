/* ============================================================
   fk-sections.js — حركة الأقسام (بانلات / قايمة أعمال / طبقات)
   بدون أي مكتبات. كل حاجة بتشتغل بالكيبورد وبتحترم تقليل الحركة.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- 1) بانلات الخدمات ---------- */
  function initPanels() {
    var groups = document.querySelectorAll('.fkx-panels');
    if (!groups.length) return;
    var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    [].forEach.call(groups, function (group) {
      var panels = [].slice.call(group.querySelectorAll('.fkx-panel'));
      if (!panels.length) return;

      function open(panel) {
        panels.forEach(function (p) {
          var on = p === panel;
          p.classList.toggle('is-open', on);
          p.setAttribute('aria-expanded', String(on));
        });
      }
      open(panels[0]);

      panels.forEach(function (p) {
        if (fine) {
          p.addEventListener('mouseenter', function () { open(p); });
        }
        p.addEventListener('click', function (e) {
          // لو الكارت مقفول، أول كليك بيفتحه؛ لو مفتوح، اللينك يشتغل عادي
          if (!p.classList.contains('is-open')) {
            e.preventDefault();
            open(p);
          }
        });
        p.addEventListener('focus', function () { open(p); });
        p.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            if (!p.classList.contains('is-open')) { e.preventDefault(); open(p); }
          }
        });
      });
    });
  }

  /* ---------- 2) قايمة الأعمال اللي بتتقلب ---------- */
  function initWork() {
    var boxes = document.querySelectorAll('.fkx-work');
    if (!boxes.length) return;

    [].forEach.call(boxes, function (box) {
      var preview = box.querySelector('.fkx-work-preview');
      var img = preview ? preview.querySelector('img') : null;
      var rows = [].slice.call(box.querySelectorAll('.fkx-row'));
      if (!preview || !img) return;

      var targetX = 0, targetY = 0, curX = 0, curY = 0, raf = null, running = false;

      function loop() {
        curX += (targetX - curX) * 0.18;
        curY += (targetY - curY) * 0.18;
        preview.style.transform = 'translate3d(' + curX + 'px,' + curY + 'px,0) scale(1)';
        if (Math.abs(targetX - curX) > 0.4 || Math.abs(targetY - curY) > 0.4) {
          raf = requestAnimationFrame(loop);
        } else {
          running = false;
        }
      }
      function start() { if (!running) { running = true; raf = requestAnimationFrame(loop); } }

      box.addEventListener('mousemove', function (e) {
        var r = box.getBoundingClientRect();
        var w = preview.offsetWidth || 290;
        var h = preview.offsetHeight || 190;
        var x = e.clientX - r.left;
        // على الديسكتوب: الصورة تفضل على شمال القسم (مكان الميتا) وما تغطيش اسم الشغل
        if (r.width > 760) {
          targetX = 4;
        } else {
          targetX = Math.max(4, Math.min(x + 26, r.width - w - 4));
        }
        targetY = e.clientY - r.top - h / 2;
        start();
      });

      rows.forEach(function (row) {
        row.addEventListener('mouseenter', function () {
          var src = row.getAttribute('data-img');
          if (src && img.getAttribute('src') !== src) img.setAttribute('src', src);
          preview.classList.add('is-on');
        });
      });
      box.addEventListener('mouseleave', function () {
        preview.classList.remove('is-on');
        box.classList.remove('is-hover');
      });
      box.addEventListener('mouseenter', function () { box.classList.add('is-hover'); });
      box.addEventListener('focusin', function () { preview.classList.remove('is-on'); });
    });
  }

  /* ---------- 3) تشريح طبقات المنتج ---------- */
  function initLayers() {
    var section = document.querySelector('.fkx-layers');
    if (!section) return;
    var stack = section.querySelector('.fkx-stack');
    var layers = [].slice.call(section.querySelectorAll('.fkx-layer'));
    var legend = [].slice.call(section.querySelectorAll('.fkx-legend li'));
    if (!stack || !layers.length) return;

    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var ticking = false;

    function paint(p) {
      stack.style.setProperty('--p', p);
      var mobile = window.innerWidth <= 900;
      var gap = mobile ? 34 : 78;
      layers.forEach(function (layer, i) {
        var y = mobile ? (i * (3 + p * gap)) : -(i * (5 + p * gap));
        var x = (mobile ? -14 : 0) + i * p * (mobile ? 6 : -12);
        var rot = i * p * (mobile ? -0.5 : 0.7);
        layer.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) rotate(' + rot + 'deg)';
        layer.style.zIndex = String(10 + i);
      });
      var active = Math.min(legend.length - 1, Math.floor(p * legend.length + 0.35));
      legend.forEach(function (li, i) { li.classList.toggle('is-on', i <= active); });
    }

    var stickyEl = section.querySelector('.fkx-layers-sticky');

    /* تثبيت المسرح في نص الشاشة طول ما القسم ظاهر (بدل position:sticky اللي بيكسرها overflow-x على الموقع) */
    function pin(r, vh) {
      if (!stickyEl) return;
      if (r.top > 0) {
        stickyEl.classList.remove('is-pinned');
        stickyEl.style.top = '0px';
      } else if (r.bottom < vh) {
        stickyEl.classList.remove('is-pinned');
        stickyEl.style.top = Math.max(0, r.height - vh) + 'px';
      } else {
        stickyEl.classList.add('is-pinned');
        stickyEl.style.top = '0px';
      }
    }

    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var r = section.getBoundingClientRect();
        var vh = window.innerHeight;
        var total = Math.max(1, r.height - vh);
        var p = (-r.top) / total;
        p = Math.max(0, Math.min(1, p));
        pin(r, vh);
        paint(p);
        ticking = false;
      });
    }

    if (reduced) {
      paint(1);
      legend.forEach(function (li) { li.classList.add('is-on'); });
      return;
    }
    paint(0);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
  }

  function boot() {
    initPanels();
    initWork();
    initLayers();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
