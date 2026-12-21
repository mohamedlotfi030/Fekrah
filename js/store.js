/* فكرة: تحميل المنتجات من Google Sheet (عن طريق Apps Script) مع نسخة احتياطية.
   الترتيب: 1) المنتجات الثابتة في products.js  2) آخر نسخة محفوظة في المتصفح  3) النسخة الحية من الشيت.
   لو أي خطوة فشلت الموقع يكمل بالنسخة اللي قبلها، فعمره ما يبقى فاضي. */
(function () {
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbxDGCUYlIeIFROBJLV9un3DcAj7jI6FEB_9wFBb4U_fF-Nni9zBIjUtyAC85a5fCcHd/exec';
  var KEY = 'fk_products_v1';
  var KEY_SET = 'fk_settings_v1';
  var DEF_SET = { currency: 'ج.م', announcement: { active: false, title: '', text: '', link: '', link_label: '' } };
  function cleanSettings(st) {
    st = st || {};
    var a = st.announcement || {};
    return {
      currency: String(st.currency || DEF_SET.currency).slice(0, 12),
      announcement: {
        active: !!a.active,
        title: String(a.title || '').slice(0, 120),
        text: String(a.text || '').slice(0, 600),
        link: String(a.link || '').slice(0, 300),
        link_label: String(a.link_label || '').slice(0, 60),
        start: String(a.start || '').slice(0, 10),
        end: String(a.end || '').slice(0, 10)
      }
    };
  }
  if (typeof Products === 'undefined') return;
  var staticCopy = JSON.parse(JSON.stringify(Products));

  function arr(x) { return Array.isArray(x) ? x.map(function (s) { return String(s).trim(); }).filter(Boolean) : []; }
  function clean(p) {
    if (!p || !p.id || !p.name) return null;
    var images = arr(p.images);
    if (!images.length) images = ['logo-main.png'];
    var o = p.options || {};
    var sizes = arr(o.sizes), types = arr(o.types);
    return {
      id: String(p.id), name: String(p.name), name_en: p.name_en ? String(p.name_en) : '',
      desc: p.desc ? String(p.desc) : '', desc_en: p.desc_en ? String(p.desc_en) : '',
      images: images,
      price: Number(p.price) > 0 ? Number(p.price) : 0,
      options: {
        sizes: sizes.length ? sizes : ['قياسي'], types: types.length ? types : ['عادي'],
        sizes_en: arr(o.sizes_en), types_en: arr(o.types_en)
      }
    };
  }
  function register() {
    if (!window.I18N) return;
    Object.keys(Products).forEach(function (k) {
      var p = Products[k], o = p.options || {};
      I18N.add(p.name, p.name_en, true);
      I18N.add(p.desc, p.desc_en, true);
      (o.sizes || []).forEach(function (s, i) { I18N.add(s, (o.sizes_en || [])[i], true); });
      (o.types || []).forEach(function (s, i) { I18N.add(s, (o.types_en || [])[i], true); });
    });
    I18N.refresh();
  }
  function applyList(list) {
    Object.keys(Products).forEach(function (k) { delete Products[k]; });
    var src = (list && list.length) ? list : Object.keys(staticCopy).map(function (k) { return staticCopy[k]; });
    src.forEach(function (p) { var c = clean(p); if (c) Products[c.id] = c; });
    if (!Object.keys(Products).length) Object.keys(staticCopy).forEach(function (k) { Products[k] = JSON.parse(JSON.stringify(staticCopy[k])); });
    register();
  }
  function signature() { return JSON.stringify(Products); }

  var cached = null, cachedSet = null;
  try { cached = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
  try { cachedSet = JSON.parse(localStorage.getItem(KEY_SET) || 'null'); } catch (e) {}
  if (cached && cached.length) applyList(cached);

  var Store = { source: cached ? 'cache' : 'static', ENDPOINT: ENDPOINT, staticProducts: staticCopy, register: register, settings: cleanSettings(cachedSet) };
  Store.money = function (n) {
    var v = Number(n) || 0;
    if (!v) return '';
    return v.toLocaleString('en-US') + ' ' + (Store.settings.currency || 'ج.م');
  };
  Store.ready = new Promise(function (resolve) {
    var done = false;
    function finish() { if (!done) { done = true; resolve(Store.source); } }
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); finish(); }, 8000);
    fetch(ENDPOINT + '?action=products&t=' + Date.now(), ctl ? { signal: ctl.signal } : {})
      .then(function (r) { return r.json(); })
      .then(function (j) {
        clearTimeout(timer);
        if (j && j.ok && j.settings) {
          var ns = cleanSettings(j.settings);
          var changed = JSON.stringify(ns) !== JSON.stringify(Store.settings);
          Store.settings = ns;
          try { localStorage.setItem(KEY_SET, JSON.stringify(ns)); } catch (e) {}
          if (changed) document.dispatchEvent(new CustomEvent('fekrah:settings'));
        }
        if (j && j.ok && Array.isArray(j.products) && j.products.length) {
          var before = signature();
          var cleaned = j.products.map(clean).filter(Boolean);
          if (cleaned.length) {
            try { localStorage.setItem(KEY, JSON.stringify(cleaned)); } catch (e) {}
            applyList(cleaned);
            Store.source = 'live';
            if (signature() !== before) document.dispatchEvent(new CustomEvent('fekrah:products'));
          }
        } else if (j && j.ok && Array.isArray(j.products) && !j.products.length) {
          // الشيت فاضي: نكمل بالقائمة الثابتة ونمسح النسخة القديمة
          try { localStorage.removeItem(KEY); } catch (e) {}
          if (cached) { applyList(null); document.dispatchEvent(new CustomEvent('fekrah:products')); }
          Store.source = 'static';
        }
        finish();
      })
      .catch(function () { clearTimeout(timer); finish(); });
  });
  /* صور أخف: بنستخدم نسخة WebP مضغوطة من نفس الصورة لو موجودة، ولو مش موجودة بترجع للأصل */
  var FKIMG = {
    best: function (src) {
      src = String(src || '');
      if (!src) return src;
      var clean = src.replace(/^https?:\/\/[^\/]+\//, '').replace(/^\//, '');
      var m = clean.match(/^assets\/images\/(?!opt\/)(.+)\.(?:png|jpe?g|webp)$/i);
      if (!m) return src;
      return 'assets/images/opt/' + m[1] + '.webp';
    }
  };
  window.FKIMG = FKIMG;
  window.Store = Store;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', register); else register();
})();
