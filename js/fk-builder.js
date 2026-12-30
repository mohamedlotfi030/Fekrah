/* فكرة — بانل «جهّز طلبك»
   الزائر يختار النوع والكمية والخامة والتشطيب ويكتب ملاحظاته، والطلب كله يوصل
   للفريق كرسالة واتساب واحدة + سطر في شيت الطلبات (نفس مسار الطلب الموجود).
   مفيش أي سعر معروض: السعر بيتحدد بعد الكمية والخامة. */
(function () {
  'use strict';
  if (window.FKBuilder) return;

  var EP = 'https://script.google.com/macros/s/AKfycbxDGCUYlIeIFROBJLV9un3DcAj7jI6FEB_9wFBb4U_fF-Nni9zBIjUtyAC85a5fCcHd/exec';
  var WA = '201111049778';
  var LS_KEY = 'fk_builder_v1';

  function lang() { return (window.I18N && I18N.lang) === 'en' ? 'en' : 'ar'; }
  function t(ar, en) { return lang() === 'en' ? en : ar; }

  /* ---------- الخيارات ---------- */
  var TYPES = [
    { id: 'offset', ar: 'طباعة أوفست', en: 'Offset printing',
      mats: ['ورق 80 جم', 'ورق 100 جم', 'ورق 130 جم', 'ورق 170 جم', 'كوشيه 250 جم', 'كوشيه 300 جم', 'كرتون'],
      fins: ['سلوفان مط', 'سلوفان لامع', 'يو في بارز', 'قص وتشطيب', 'تغليف حراري', 'دباسة / كعب'] },
    { id: 'digital', ar: 'طباعة ديجيتال', en: 'Digital printing',
      mats: ['ورق 100 جم', 'ورق 150 جم', 'كوشيه 250 جم', 'استيكر', 'فينيل', 'كانفاس'],
      fins: ['سلوفان', 'قص حر', 'قص دوت', 'لصق على استيكر', 'تغليف'] },
    { id: 'mugs', ar: 'مجات حرارية', en: 'Thermal mugs',
      mats: ['مج سيراميك أبيض', 'مج ماجيك', 'مج ستانلس', 'مج بلاستيك'],
      fins: ['طباعة صورة كاملة', 'طباعة لوجو', 'بوكس هدية', 'تغليف فردي'] },
    { id: 'bags', ar: 'شنط قماش ودعائية', en: 'Tote & promo bags',
      mats: ['قماش كانفاس', 'قماش كتان', 'غير منسوج (نون ووفن)', 'ورق كرافت'],
      fins: ['طباعة لون واحد', 'طباعة ملونة', 'تطريز', 'مقبض مطبوع', 'جيب داخلي'] },
    { id: 'cards', ar: 'كروت شخصية', en: 'Business cards',
      mats: ['ورق 300 جم', 'ورق 350 جم', 'كرتون مجلفن', 'بلوكاج'],
      fins: ['سلوفان مط', 'سلوفان لامع', 'يو في بارز', 'قص خاص', 'ذهبي حراري'] },
    { id: 'banner', ar: 'رول أب وستاندات', en: 'Roll-up & stands',
      mats: ['فينيل عادي', 'فينيل مقوى', 'قماش بوليستر', 'استيكر شفاف'],
      fins: ['ستاند رول أب', 'ستاند X', 'بازل بوب أب', 'خيش مشدود'] },
    { id: 'gifts', ar: 'هدايا دعائية', en: 'Corporate gifts',
      mats: ['أقلام', 'مفاتيح USB', 'كابات', 'تيشيرتات', 'أجندات', 'مجات'],
      fins: ['طباعة لوجو', 'تطريز', 'حفر ليزر', 'بوكس هدية'] },
    { id: 'signage', ar: 'لافتات وكلادينج', en: 'Signage & cladding',
      mats: ['أكريليك', 'كلادينج', 'استانلس', 'فوم بورد', 'شبك مشدود'],
      fins: ['حفر ليزر', 'طباعة UV', 'حروف بارزة', 'إضاءة LED'] },
    { id: 'sunshades', ar: 'شماسي سيارات', en: 'Car sunshades',
      mats: ['شماسي قماش', 'شماسي بلاستيك', 'شماسي مبطنة'],
      fins: ['طباعة لون واحد', 'طباعة ملونة', 'قص حسب مقاس العربية'] },
    { id: 'caps', ar: 'كابات مطرزة', en: 'Embroidered caps',
      mats: ['قطن', 'بوليستر', 'مش سادة', 'بيسبول'],
      fins: ['تطريز لوجو', 'طباعة', 'إضافة اسم'] },
    { id: 'notebooks', ar: 'أجندات وبلوك نوت', en: 'Notebooks & diaries',
      mats: ['A5', 'A4', 'B5', 'بلوك نوت'],
      fins: ['غلاف جلد', 'غلاف كرتون', 'سلوفان', 'طباعة لوجو', 'قلم هدية'] },
    { id: 'other', ar: 'حاجة تانية', en: 'Something else',
      mats: ['مش متأكد'], fins: ['مش متأكد'] }
  ];

  var QTYS = [50, 100, 250, 500, 1000, 5000];
  var DEFAULTS = { type: '', qty: '', mat: '', fins: [], note: '', name: '', phone: '' };

  function typeById(id) { for (var i = 0; i < TYPES.length; i++) if (TYPES[i].id === id) return TYPES[i]; return null; }
  function label(o) { return lang() === 'en' ? o.en : o.ar; }

  /* ---------- الشكل ---------- */
  var CSS = ''
  + '.fkb-ov{position:fixed;inset:0;background:rgba(4,8,14,.62);backdrop-filter:blur(2px);opacity:0;pointer-events:none;transition:opacity .28s ease;z-index:100010}'
  + '.fkb-ov.on{opacity:1;pointer-events:auto}'
  + '.fkb-panel{position:fixed;top:0;right:0;height:100%;width:min(460px,100%);background:var(--bg-primary,#090d14);color:var(--text-primary,#e2e8f0);border-left:1px solid var(--border-color,#1e2d42);box-shadow:0 0 60px rgba(0,0,0,.45);transform:translateX(102%);transition:transform .34s cubic-bezier(.22,.61,.36,1);z-index:100020;display:flex;flex-direction:column;font-family:inherit}'
  + 'html[dir="ltr"] .fkb-panel{right:auto;left:0;border-left:0;border-right:1px solid var(--border-color,#1e2d42);transform:translateX(-102%)}'
  + '.fkb-panel.on{transform:translateX(0)}'
  + '.fkb-head{padding:18px 22px 14px;border-bottom:1px solid var(--border-color,#1e2d42);display:flex;align-items:flex-start;gap:12px;background:linear-gradient(180deg,rgba(212,155,39,.09),transparent)}'
  + '.fkb-head h2{margin:0;font-size:1.22rem;color:var(--gold-main,#d49b27);line-height:1.35}'
  + '.fkb-head p{margin:4px 0 0;font-size:.82rem;color:var(--text-muted,#94a3b8);line-height:1.5}'
  + '.fkb-x{margin-inline-start:auto;background:transparent;border:1px solid var(--border-color,#1e2d42);color:inherit;width:36px;height:36px;border-radius:10px;font-size:1.35rem;line-height:1;cursor:pointer;flex:0 0 auto}'
  + '.fkb-x:hover{border-color:var(--gold-main,#d49b27);color:var(--gold-main,#d49b27)}'
  + '.fkb-body{flex:1;overflow-y:auto;padding:18px 22px 8px;overscroll-behavior:contain}'
  + '.fkb-g{margin-bottom:20px}'
  + '.fkb-g>label,.fkb-lb{display:block;font-size:.86rem;font-weight:700;margin-bottom:9px;color:var(--text-primary,#e2e8f0)}'
  + '.fkb-lb span{font-weight:400;color:var(--text-muted,#94a3b8);font-size:.78rem}'
  + '.fkb-chips{display:flex;flex-wrap:wrap;gap:8px}'
  + '.fkb-chip{border:1px solid var(--border-color,#1e2d42);background:var(--bg-card,#101826);color:var(--text-primary,#e2e8f0);padding:9px 14px;border-radius:999px;font-size:.85rem;font-family:inherit;cursor:pointer;transition:border-color .18s,background .18s,color .18s}'
  + '.fkb-chip:hover{border-color:var(--gold-main,#d49b27)}'
  + '.fkb-chip[aria-pressed="true"]{background:linear-gradient(135deg,var(--gold-main,#d49b27),var(--gold-dark,#b88218));border-color:transparent;color:#090d14;font-weight:700}'
  + '.fkb-in,.fkb-ta{width:100%;background:var(--bg-card,#101826);border:1px solid var(--border-color,#1e2d42);color:var(--text-primary,#e2e8f0);border-radius:10px;padding:12px 13px;font-family:inherit;font-size:.92rem;line-height:1.5}'
  + '.fkb-in:focus,.fkb-ta:focus{outline:2px solid rgba(212,155,39,.45);outline-offset:1px;border-color:var(--gold-main,#d49b27)}'
  + '.fkb-ta{min-height:76px;resize:vertical}'
  + '.fkb-qty{display:flex;gap:8px;align-items:center;flex-wrap:wrap}'
  + '.fkb-qty .fkb-in{max-width:150px}'
  + '.fkb-hint{font-size:.76rem;color:var(--text-muted,#94a3b8);margin-top:8px;line-height:1.5}'
  + '.fkb-note{margin:0 0 16px;padding:11px 13px;border-radius:10px;background:rgba(212,155,39,.10);border:1px solid rgba(212,155,39,.28);font-size:.8rem;color:var(--text-primary,#e2e8f0);line-height:1.55}'
  + '.fkb-foot{padding:14px 22px calc(14px + env(safe-area-inset-bottom));border-top:1px solid var(--border-color,#1e2d42);background:var(--bg-card,#101826)}'
  + '.fkb-go{width:100%;border:0;border-radius:11px;padding:15px;font-size:1.02rem;font-weight:800;font-family:inherit;cursor:pointer;background:linear-gradient(135deg,var(--gold-main,#d49b27),var(--gold-dark,#b88218));color:#090d14;display:flex;align-items:center;justify-content:center;gap:9px;transition:transform .18s,box-shadow .18s}'
  + '.fkb-go:hover{transform:translateY(-1px);box-shadow:0 8px 22px rgba(212,155,39,.25)}'
  + '.fkb-go[disabled]{opacity:.6;cursor:progress;transform:none;box-shadow:none}'
  + '.fkb-err{color:#f87171;font-size:.8rem;margin-top:9px;min-height:1em}'
  + '.fkb-done{padding:6px 0 2px;text-align:center}'
  + '.fkb-ok{width:64px;height:64px;margin:6px auto 14px;border-radius:50%;background:rgba(34,197,94,.14);border:1.5px solid #22c55e;color:#22c55e;display:flex;align-items:center;justify-content:center;font-size:1.9rem}'
  + '.fkb-done h3{margin:0 0 6px;font-size:1.1rem;color:var(--text-primary,#e2e8f0)}'
  + '.fkb-done p{margin:0 0 14px;font-size:.85rem;color:var(--text-muted,#94a3b8);line-height:1.6}'
  + '.fkb-sum{text-align:right;background:var(--bg-card,#101826);border:1px solid var(--border-color,#1e2d42);border-radius:12px;padding:14px;margin:0 0 14px}'
  + 'html[dir="ltr"] .fkb-sum{text-align:left}'
  + '.fkb-sum dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:6px 12px;font-size:.84rem}'
  + '.fkb-sum dt{color:var(--text-muted,#94a3b8)}'
  + '.fkb-sum dd{margin:0;color:var(--text-primary,#e2e8f0);font-weight:600}'
  + '.fkb-wa{display:flex;align-items:center;justify-content:center;gap:9px;width:100%;padding:14px;border-radius:11px;background:#16a34a;color:#fff;text-decoration:none;font-weight:800;font-size:.98rem;font-family:inherit;border:0;cursor:pointer}'
  + '.fkb-wa:hover{background:#15803d}'
  + '.fkb-again{margin-top:10px;background:transparent;border:0;color:var(--text-muted,#94a3b8);font-family:inherit;font-size:.82rem;cursor:pointer;text-decoration:underline}'
  + '.fkb-trigger{display:inline-flex;align-items:center;gap:8px;cursor:pointer}'
  + '@media (max-width:600px){.fkb-panel{width:100%;border:0}.fkb-head{padding:14px 16px 12px}.fkb-body{padding:14px 16px 4px}.fkb-foot{padding:12px 16px calc(12px + env(safe-area-inset-bottom))}.fkb-head h2{font-size:1.08rem}}'
  + '@media (prefers-reduced-motion:reduce){.fkb-panel,.fkb-ov,.fkb-go,.fkb-chip{transition:none}}'
  + 'body.white-mode .fkb-panel{background:#fff;color:#0f172a;border-color:#dbe2ea}'
  + 'body.white-mode .fkb-head{border-color:#dbe2ea;background:linear-gradient(180deg,rgba(212,155,39,.12),transparent)}'
  + 'body.white-mode .fkb-head h2{color:#b88218}'
  + 'body.white-mode .fkb-head p,body.white-mode .fkb-lb span,body.white-mode .fkb-hint,body.white-mode .fkb-done p,body.white-mode .fkb-sum dt{color:#55617a}'
  + 'body.white-mode .fkb-chip,body.white-mode .fkb-in,body.white-mode .fkb-ta,body.white-mode .fkb-sum{background:#fff;border-color:#dbe2ea;color:#0f172a}'
  + 'body.white-mode .fkb-chip[aria-pressed="true"]{background:linear-gradient(135deg,var(--gold-main,#d49b27),var(--gold-dark,#b88218));border-color:transparent;color:#090d14;font-weight:700}'
  + '.fkb-chip:focus-visible,.fkb-go:focus-visible,.fkb-wa:focus-visible,.fkb-x:focus-visible{outline:2px solid var(--gold-main,#d49b27);outline-offset:2px}'
  + 'body.white-mode .fkb-foot{background:#f4f7fb;border-color:#dbe2ea}'
  + 'body.white-mode .fkb-done h3{color:#0f172a}';

  /* ---------- الحالة ---------- */
  var state = { type: '', qty: '', mat: '', fins: [], note: '', name: '', phone: '' };
  var els = {}, lastFocus = null, built = false;

  function injectCss() {
    if (document.getElementById('fk-builder-css')) return;
    var s = document.createElement('style');
    s.id = 'fk-builder-css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }

  function build() {
    if (built) return;
    built = true;
    injectCss();
    var ov = el('div', 'fkb-ov');
    ov.addEventListener('click', close);
    var p = el('aside', 'fkb-panel');
    p.setAttribute('role', 'dialog'); p.setAttribute('aria-modal', 'true'); p.setAttribute('aria-labelledby', 'fkbTitle');

    var head = el('div', 'fkb-head');
    var hw = el('div');
    var h = el('h2', null, t('جهّز طلبك', 'Build your request')); h.id = 'fkbTitle';
    var sub = el('p', null, t('اختار النوع والكمية والخامة والتشطيب، والطلب كله يوصلنا رسالة واحدة.', 'Pick the type, quantity, material and finishing. It all reaches us as one message.'));
    hw.appendChild(h); hw.appendChild(sub);
    var x = el('button', 'fkb-x', '\u00d7');
    x.type = 'button'; x.setAttribute('aria-label', t('إغلاق', 'Close'));
    x.addEventListener('click', close);
    head.appendChild(hw); head.appendChild(x);

    var body = el('div', 'fkb-body');
    var wrap = el('div', 'fkb-formwrap');
    body.appendChild(wrap);
    wrap.appendChild(note(t('من غير أي سعر معروض', 'No prices shown') + ': ' + t('السعر بيتحدد على حسب الكمية والخامة والتشطيب، وبنبعتلك العرض على واتساب.', 'the price depends on quantity, material and finishing. We send you the quote on WhatsApp.'), 'fkb-note'));

    // نوع الشغل
    var g1 = el('div', 'fkb-g');
    g1.appendChild(lb(t('١. نوع الشغل', '1. What do you need'), ''));
    els.typeChips = el('div', 'fkb-chips');
    g1.appendChild(els.typeChips);
    wrap.appendChild(g1);

    // الكمية
    var g2 = el('div', 'fkb-g');
    g2.appendChild(lb(t('٢. الكمية', '2. Quantity'), ''));
    els.qtyChips = el('div', 'fkb-chips');
    els.qtyChips.style.marginBottom = '10px';
    g2.appendChild(els.qtyChips);
    var qrow = el('div', 'fkb-qty');
    els.qty = el('input', 'fkb-in');
    els.qty.type = 'number'; els.qty.min = '1'; els.qty.max = '1000000'; els.qty.inputMode = 'numeric';
    els.qty.placeholder = t('أو اكتب الكمية', 'Or type a quantity');
    els.qty.setAttribute('aria-label', t('الكمية', 'Quantity'));
    els.qty.addEventListener('input', function () { state.qty = els.qty.value; syncQty(); });
    qrow.appendChild(els.qty);
    qrow.appendChild(el('span', 'fkb-hint', t('الحد الأدنى بيختلف حسب النوع — لو أقل من المطلوب هنقولك.', 'Minimums vary by product — we will tell you if it is below.')));
    g2.appendChild(qrow);
    wrap.appendChild(g2);

    // الخامة والتشطيب
    var g3 = el('div', 'fkb-g');
    g3.appendChild(lb(t('٣. الخامة / المقاس', '3. Material / size'), t('(لو مش متأكد سيبها)', '(skip if unsure)')));
    els.matChips = el('div', 'fkb-chips');
    g3.appendChild(els.matChips);
    wrap.appendChild(g3);

    var g4 = el('div', 'fkb-g');
    g4.appendChild(lb(t('٤. التشطيب', '4. Finishing'), t('(تقدر تختار أكتر من واحد)', '(choose as many as you like)')));
    els.finChips = el('div', 'fkb-chips');
    g4.appendChild(els.finChips);
    wrap.appendChild(g4);

    // ملاحظات
    var g5 = el('div', 'fkb-g');
    g5.appendChild(lb(t('٥. أي تفاصيل تحب تضيفها', '5. Anything else'), t('(اختياري)', '(optional)')));
    els.note = el('textarea', 'fkb-ta');
    els.note.placeholder = t('مثال: محتاج التصميم بمقاس معين، أو عايز ألوان الشعار بالظبط، أو ميعاد التسليم.', 'e.g. a specific size, exact brand colours, or a delivery date.');
    els.note.addEventListener('input', function () { state.note = els.note.value; });
    g5.appendChild(els.note);
    wrap.appendChild(g5);

    // بيانات التواصل
    var g6 = el('div', 'fkb-g');
    g6.appendChild(lb(t('٦. بياناتك عشان نبعتلك العرض', '6. Where to send the quote'), ''));
    els.name = el('input', 'fkb-in');
    els.name.type = 'text'; els.name.autocomplete = 'name';
    els.name.placeholder = t('الاسم', 'Your name');
    els.name.setAttribute('aria-label', t('الاسم', 'Your name'));
    els.name.style.marginBottom = '10px';
    els.name.addEventListener('input', function () { state.name = els.name.value; });
    els.phone = el('input', 'fkb-in');
    els.phone.type = 'tel'; els.phone.autocomplete = 'tel'; els.phone.inputMode = 'tel';
    els.phone.placeholder = t('رقم الموبايل (واتساب)', 'Mobile number (WhatsApp)');
    els.phone.setAttribute('aria-label', t('رقم الموبايل', 'Mobile number'));
    els.phone.dir = 'ltr'; els.phone.style.textAlign = 'right';
    els.phone.addEventListener('input', function () { state.phone = els.phone.value; });
    g6.appendChild(els.name); g6.appendChild(els.phone);
    wrap.appendChild(g6);
    els.body = body; els.formWrap = wrap;

    var foot = el('div', 'fkb-foot');
    els.go = el('button', 'fkb-go');
    els.go.type = 'button';
    els.go.innerHTML = '<i class="fab fa-whatsapp" aria-hidden="true"></i><span>' + t('ابعت الطلب على واتساب', 'Send it on WhatsApp') + '</span>';
    els.go.addEventListener('click', submit);
    els.err = el('div', 'fkb-err');
    els.err.setAttribute('role', 'alert');
    foot.appendChild(els.go); foot.appendChild(els.err);
    els.foot = foot;

    p.appendChild(head); p.appendChild(body); p.appendChild(foot);
    document.body.appendChild(ov); document.body.appendChild(p);
    els.ov = ov; els.panel = p;

    document.addEventListener('fekrah:lang', function () { if (built) rebuildTexts(); });
    renderTypeChips(); renderQtyChips(); renderMatFin(); syncQty();
  }

  function lb(txt, sub) {
    var l = el('div', 'fkb-lb', txt);
    if (sub) { var s = el('span', null, ' ' + sub); l.appendChild(s); }
    return l;
  }
  function note(txt, cls) { return el('p', cls || 'fkb-note', txt); }

  function renderTypeChips() {
    els.typeChips.innerHTML = '';
    TYPES.forEach(function (o) {
      var b = el('button', 'fkb-chip', lang() === 'en' ? o.en : o.ar);
      b.type = 'button';
      b.setAttribute('aria-pressed', state.type === o.id ? 'true' : 'false');
      b.addEventListener('click', function () {
        state.type = o.id; state.mat = ''; state.fins = [];
        renderTypeChips(); renderMatFin(); syncQty();
      });
      els.typeChips.appendChild(b);
    });
  }

  function renderMatFin() {
    var ty = typeById(state.type);
    els.matChips.innerHTML = ''; els.finChips.innerHTML = '';
    if (!ty) {
      els.matChips.appendChild(el('span', 'fkb-hint', t('اختار نوع الشغل الأول.', 'Pick the product type first.')));
      els.finChips.appendChild(el('span', 'fkb-hint', '\u00a0'));
      return;
    }
    ty.mats.forEach(function (m) {
      var b = el('button', 'fkb-chip', m); b.type = 'button';
      b.setAttribute('aria-pressed', state.mat === m ? 'true' : 'false');
      b.addEventListener('click', function () { state.mat = (state.mat === m ? '' : m); renderMatFin(); });
      els.matChips.appendChild(b);
    });
    ty.fins.forEach(function (f) {
      var on = state.fins.indexOf(f) > -1;
      var b = el('button', 'fkb-chip', f); b.type = 'button';
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.addEventListener('click', function () {
        var i = state.fins.indexOf(f);
        if (i > -1) state.fins.splice(i, 1); else state.fins.push(f);
        renderMatFin();
      });
      els.finChips.appendChild(b);
    });
  }

  function syncQty() {
    if (!els.qtyChips) return;
    [].forEach.call(els.qtyChips.querySelectorAll('button'), function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.q) === String(state.qty) ? 'true' : 'false');
    });
    if (els.qty && els.qty.value !== String(state.qty)) els.qty.value = state.qty;
  }

  function renderQtyChips() {
    els.qtyChips.innerHTML = '';
    QTYS.forEach(function (q) {
      var b = el('button', 'fkb-chip', String(q)); b.type = 'button'; b.dataset.q = q;
      b.addEventListener('click', function () { state.qty = String(q); syncQty(); });
      els.qtyChips.appendChild(b);
    });
  }

  /* ---------- فتح/قفل ---------- */
  function open(prefill) {
    build();
    if (prefill) {
      if (prefill.type && typeById(prefill.type)) { state.type = prefill.type; state.mat = ''; state.fins = []; }
    }
    if (!els.qtyChips.children.length) renderQtyChips();
    renderTypeChips(); renderMatFin(); syncQty();
    if (els.name && !els.name.value) els.name.value = state.name || '';
    if (els.phone && !els.phone.value) els.phone.value = state.phone || '';
    if (els.note && !els.note.value) els.note.value = state.note || '';
    showForm();
    lastFocus = document.activeElement;
    els.ov.classList.add('on'); els.panel.classList.add('on');
    document.body.style.overflow = 'hidden';
    setTimeout(function () { var f = els.body.querySelector('.fkb-chip[aria-pressed="true"]') || els.body.querySelector('.fkb-chip'); if (f) f.focus(); }, 60);
  }
  function close() {
    if (!built) return;
    els.ov.classList.remove('on'); els.panel.classList.remove('on');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
  }
  function showForm() {
    if (els.formWrap) { els.body.innerHTML = ''; els.body.appendChild(els.formWrap); }
    els.foot.style.display = '';
    els.err.textContent = '';
    els.go.disabled = false;
    els.go.innerHTML = '<i class="fab fa-whatsapp" aria-hidden="true"></i><span>' + t('ابعت الطلب على واتساب', 'Send it on WhatsApp') + '</span>';
  }

  /* ---------- الرسالة والطلب ---------- */
  function payload() {
    var ty = typeById(state.type) || { ar: 'غير محدد', en: 'Not set' };
    var qty = Number(state.qty) || 0;
    return {
      typeLabel: label(ty),
      qty: qty,
      mat: state.mat || '',
      fins: state.fins.slice(),
      note: (state.note || '').trim(),
      name: (state.name || '').trim(),
      phone: (state.phone || '').trim()
    };
  }
  function orderNumber() { return 'FKB-' + Date.now().toString(36).toUpperCase().slice(-6); }
  function buildMessage(p, no) {
    var L = [];
    L.push(t('*طلب جديد من الموقع — جهّز طلبك*', '*New request from the website — order builder*'));
    L.push(t('🧾 المرجع: ', '🧾 Ref: ') + no);
    L.push(t('🏷️ نوع الشغل: ', '🏷️ Product: ') + p.typeLabel);
    L.push(t('🔢 الكمية: ', '🔢 Quantity: ') + (p.qty || t('مش محددة', 'not set')));
    if (p.mat) L.push(t('🧱 الخامة / المقاس: ', '🧱 Material / size: ') + p.mat);
    if (p.fins.length) L.push(t('✨ التشطيب: ', '✨ Finishing: ') + p.fins.join(' + '));
    if (p.note) L.push(t('📝 ملاحظات: ', '📝 Notes: ') + p.note);
    L.push(t('👤 الاسم: ', '👤 Name: ') + p.name);
    L.push(t('📞 الموبايل: ', '📞 Mobile: ') + p.phone);
    L.push(t('🔗 الصفحة: ', '🔗 Page: ') + location.pathname + location.search);
    L.push('');
    L.push(t('السعر بيتحدد على حسب الكمية والخامة — مستنيين عرض السعر منكم.', 'Price to be quoted based on quantity and material.'));
    return L.join('\n');
  }
  function waUrl(msg) { return 'https://api.whatsapp.com/send?phone=' + WA + '&text=' + encodeURIComponent(msg); }

  function validate(p) {
    if (!p.typeLabel || !state.type) return t('اختار نوع الشغل الأول.', 'Pick a product type first.');
    if (!p.qty || p.qty < 1) return t('اكتب الكمية المطلوبة.', 'Enter the quantity you need.');
    if (p.name.length < 2) return t('اكتب اسمك عشان نعرف نناديك.', 'Please add your name.');
    var digits = p.phone.replace(/[^\d]/g, '');
    if (digits.length < 9) return t('رقم الموبايل مش مكتمل.', 'That mobile number looks incomplete.');
    return '';
  }

  function submit() {
    var p = payload();
    var bad = validate(p);
    if (bad) { els.err.textContent = bad; return; }
    var ref = orderNumber();
    els.err.textContent = '';
    els.go.disabled = true;
    els.go.innerHTML = '<span>' + t('بيبعت…', 'Sending…') + '</span>';

    var body = {
      ref: ref, customer: p.name, phone: p.phone,
      items: [{ name: p.typeLabel, size: p.mat || '-', option: p.fins.join(' + ') || '-', qty: p.qty, notes: p.note, price: 0 }],
      total: 0, currency: 'ج.م', date: new Date().toLocaleString('ar-EG'), type: 'جهّز طلبك (بانل)'
    };
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 7000);
    var settle = function (txt) {
      clearTimeout(timer);
      var saved = false, no = ref;
      if (txt && String(txt).trim()) {
        try {
          var j = JSON.parse(txt);
          if (j && j.ok === false) saved = false;
          else { saved = true; if (j && j.order) no = String(j.order); }
        } catch (e) { saved = true; }
      }
      finish(p, no, saved);
    };
    try {
      fetch(EP, { method: 'POST', mode: 'cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), signal: ctl ? ctl.signal : undefined })
        .then(function (r) { return r.text(); }).then(settle).catch(function () { settle(''); });
    } catch (e) { settle(''); }
  }

  function finish(p, no, saved) {
    var msg = buildMessage(p, no);
    els.go.disabled = false;
    els.err.textContent = '';
    var box = el('div', 'fkb-done');
    var ok = el('div', 'fkb-ok', '\u2713');
    box.appendChild(ok);
    box.appendChild(el('h3', null, t('طلبك جاهز', 'Your request is ready')));
    box.appendChild(el('p', null, saved
      ? t('سجلناه عندنا، وباقي خطوة واحدة: ابعت الرسالة على واتساب عشان الفريق يرد عليك بعرض السعر.', 'We saved it. One step left: send the message on WhatsApp so the team can reply with a quote.')
      : t('جهزنا الرسالة كاملة. ابعتها على واتساب عشان توصل للفريق ويوصلك عرض السعر.', 'Your message is ready. Send it on WhatsApp so it reaches the team and you get a quote.')));
    var sum = el('div', 'fkb-sum');
    var dl = el('dl');
    function row(k, v) { if (!v) return; dl.appendChild(el('dt', null, k)); dl.appendChild(el('dd', null, v)); }
    row(t('المرجع', 'Ref'), no);
    row(t('نوع الشغل', 'Product'), p.typeLabel);
    row(t('الكمية', 'Quantity'), p.qty);
    row(t('الخامة', 'Material'), p.mat);
    row(t('التشطيب', 'Finishing'), p.fins.join(' + '));
    row(t('ملاحظات', 'Notes'), p.note);
    row(t('الاسم', 'Name'), p.name);
    row(t('الموبايل', 'Mobile'), p.phone);
    sum.appendChild(dl);
    box.appendChild(sum);
    var a = el('a', 'fkb-wa');
    a.href = waUrl(msg); a.target = '_blank'; a.rel = 'noopener';
    a.innerHTML = '<i class="fab fa-whatsapp" aria-hidden="true"></i><span>' + t('افتح واتساب وابعت', 'Open WhatsApp and send') + '</span>';
    box.appendChild(a);
    var again = el('button', 'fkb-again', t('تعديل الطلب', 'Edit the request'));
    again.type = 'button'; again.addEventListener('click', showForm);
    box.appendChild(again);

    els.body.innerHTML = ''; els.body.appendChild(box); els.body.scrollTop = 0;
    els.foot.style.display = 'none';
    if (typeof window.gtag === 'function') { try { gtag('event', 'fk_builder_submit'); } catch (e) {} }
  }

  /* ---------- أزرار الفتح ---------- */
  var PAGE_TYPE = {
    'business-cards.html': 'cards', 'branded-mugs.html': 'mugs', 'car-sunshade-printing.html': 'sunshades',
    'promotional-caps.html': 'caps', 'notebooks-diaries.html': 'notebooks', 'roll-up-banner.html': 'banner',
    'tote-bags.html': 'bags', 'corporate-gifts.html': 'gifts', 'signage-cladding.html': 'signage',
    'offset-printing.html': 'offset', 'digital-printing.html': 'digital'
  };
  var PRODUCT_TYPE = { bcard: 'cards', mug: 'mugs', bloknote: 'notebooks', rollup: 'banner',
    xbanner: 'banner', popupcounter: 'banner', tshirt: 'gifts' };

  function page() { var f = location.pathname.split('/').pop() || 'index.html'; return f; }

  function makeTrigger(cls, txt, type) {
    var b = el('button', cls + ' fkb-trigger', '');
    b.type = 'button';
    b.innerHTML = '<i class="fas fa-scroll" aria-hidden="true"></i><span>' + txt + '</span>';
    b.addEventListener('click', function (e) { e.preventDefault(); open({ type: type }); });
    return b;
  }

  function injectTriggers() {
    var p = page();
    // صفحات الخدمات: زرار جنب أزرار الهيرو
    if (PAGE_TYPE[p]) {
      var box = document.querySelector('.hero-btns');
      if (box && !box.querySelector('.fkb-trigger')) {
        var b = makeTrigger('btn-gold', t('جهّز طلبك في دقيقة', 'Build your request'), PAGE_TYPE[p]);
        b.style.border = '0'; b.style.fontFamily = 'inherit'; b.style.fontSize = '1rem';
        box.appendChild(b);
      }
    }
    // صفحة المنتج: زرار تحت «إضافة إلى السلة»
    if (p === 'product-details.html') {
      var add = document.getElementById('addBtn');
      if (add && !document.querySelector('.fkb-trigger')) {
        var key = new URLSearchParams(location.search).get('type') || '';
        var name = (window.Products && Products[key] && Products[key].name) || '';
        var b2 = makeTrigger('fkb-pd-btn', t('جهّز طلبك بالتفصيل', 'Build a detailed request'), PRODUCT_TYPE[key] || '');
        b2.setAttribute('data-product', name || '');
        b2.addEventListener('click', function () { open({ type: PRODUCT_TYPE[key] || '' }); });
        add.parentNode.insertBefore(b2, add.nextSibling);
        b2.style.cssText = 'width:100%;margin:10px 0 0;padding:14px;border-radius:9px;border:1px solid var(--gold-main,#d49b27);background:transparent;color:var(--gold-main,#d49b27);font-weight:700;font-family:inherit;font-size:.98rem;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px';
        b2.addEventListener('mouseenter', function () { b2.style.background = 'rgba(212,155,39,.12)'; });
        b2.addEventListener('mouseleave', function () { b2.style.background = 'transparent'; });
      }
    }
    // أي عنصر في الصفحة عليه data-fk-builder
    [].forEach.call(document.querySelectorAll('[data-fk-builder]'), function (n) {
      if (n.dataset.fkbBound) return;
      n.dataset.fkbBound = '1';
      n.addEventListener('click', function (e) { e.preventDefault(); open({ type: n.dataset.fkType || '' }); });
    });
  }

  /* ---------- إعادة البناء عند تغيير اللغة ---------- */
  function destroy() {
    if (els.ov && els.ov.parentNode) els.ov.parentNode.removeChild(els.ov);
    if (els.panel && els.panel.parentNode) els.panel.parentNode.removeChild(els.panel);
    built = false; els = {};
  }
  document.addEventListener('fekrah:lang', function () {
    var wasOpen = built && els.panel && els.panel.classList.contains('on');
    destroy();
    if (wasOpen) open();
  });

  window.FKBuilder = { open: open, close: close, state: state };

  function boot() {
    build(); injectTriggers();
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && els.panel && els.panel.classList.contains('on')) close();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  document.addEventListener('fekrah:products', injectTriggers);
  window.addEventListener('load', injectTriggers);
})();
