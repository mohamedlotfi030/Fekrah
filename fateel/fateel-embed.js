/* فتيل — نسخة تركيب على أي موقع. سطر واحد:
   <script src="/fateel/fateel-embed.js" defer></script>
   محتاجة فولدر fateel/character/ جنبها (صور الشخصية).
   مفيش أي رفع، مفيش API، مفيش فتح تلقائي. */
(function () {
  var BASE = (document.currentScript && document.currentScript.src || "").replace(/[^/]*$/, "");
  window.FATEEL_ASSET_BASE = BASE + "character/";
  window.__FATEEL_CSS__ = "/* ودجت فتيل — القواعد دي لوحدها، مش مربوطة بشكل أي موقع */\n\n#ft-root{all:initial;direction:rtl}\n#ft-root *{box-sizing:border-box;font-family:\"Cairo\",\"Noto Kufi Arabic\",\"Segoe UI\",Tahoma,Arial,sans-serif}\n\n/* ============ الشخصية في الركن (دايمًا ظاهرة) ============ */\n\nhtml body #ft-root .ft-fab{\n  position:fixed;\n  right:22px;\n  bottom:96px;\n  z-index:99999;\n  width:74px;\n  height:74px;\n  padding:0;\n  border:2px solid rgba(200,144,32,.55);\n  border-radius:50%;\n  background:radial-gradient(circle at 50% 42%, #ffffff 0%, #f2f6fb 70%, #e7eef7 100%);\n  cursor:pointer;\n  box-shadow:0 10px 26px rgba(16,42,69,.22), 0 0 0 6px rgba(200,144,32,.07);\n  display:grid;\n  place-items:center;\n  transition:transform .18s ease, box-shadow .18s ease, border-color .18s ease;\n}\n.ft-fab:hover{transform:translateY(-2px);box-shadow:0 14px 30px rgba(16,42,69,.26), 0 0 0 7px rgba(200,144,32,.12)}\n.ft-fab img{\n  width:62px;\n  height:62px;\n  object-fit:contain;\n  animation:fabFloat 5.6s ease-in-out infinite;\n  will-change:transform;\n}\n.ft-fab img.talking{animation:fabFloat 5.6s ease-in-out infinite, fabGlow 1.1s ease-in-out infinite}\n.ft-fab[aria-expanded=\"true\"]{border-color:var(--gold);box-shadow:0 10px 26px rgba(16,42,69,.22), 0 0 0 7px rgba(200,144,32,.16)}\n.ft-fab:focus-visible{outline:3px solid rgba(200,144,32,.55);outline-offset:3px}\n\n.ft-dot{\n  position:absolute;\n  top:6px;\n  left:6px;\n  width:11px;height:11px;\n  border-radius:50%;\n  background:#2fbf71;\n  border:2px solid #fff;\n  animation:dotPulse 2.6s ease-in-out infinite;\n}\n\n@keyframes fabFloat{\n  0%,100%{transform:translateY(0) scale(1)}\n  50%{transform:translateY(-3px) scale(1.02)}\n}\n@keyframes fabGlow{\n  0%,100%{filter:drop-shadow(0 0 0 rgba(255,190,90,0))}\n  50%{filter:drop-shadow(0 0 9px rgba(255,190,90,.85))}\n}\n@keyframes dotPulse{0%,100%{opacity:1}50%{opacity:.35}}\n\n/* ============ اللوحة الجانبية ============ */\n\n.ft-panel{\n  position:fixed;\n  right:22px;\n  bottom:180px;\n  z-index:99999;\n  width:366px;\n  max-width:calc(100vw - 44px);\n  height:min(560px, calc(100vh - 140px));\n  display:flex;\n  flex-direction:column;\n  background:#fff;\n  border:1px solid var(--line);\n  border-radius:18px;\n  box-shadow:0 22px 50px rgba(16,42,69,.24);\n  overflow:hidden;\n  opacity:0;\n  transform:translateY(14px) scale(.97);\n  transform-origin:bottom right;\n  pointer-events:none;\n  transition:opacity .18s ease, transform .18s ease;\n}\n.ft-panel.is-open{opacity:1;transform:none;pointer-events:auto}\n\n.ft-head{\n  display:flex;\n  align-items:center;\n  gap:10px;\n  padding:12px 14px;\n  background:linear-gradient(160deg,#1b4d80,#143a5f);\n  color:#fff;\n}\n.ft-id{display:flex;flex-direction:column;gap:2px;min-width:0}\n.ft-id b{font-size:15px;font-weight:800}\n.ft-id span{font-size:10.5px;color:#b8d2e8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n\n.ft-close{\n  margin-inline-start:auto;\n  width:30px;height:30px;\n  border-radius:50%;\n  border:1px solid rgba(255,255,255,.28);\n  background:rgba(255,255,255,.10);\n  color:#fff;\n  font-size:13px;\n  line-height:1;\n  cursor:pointer;\n}\n.ft-close:hover{background:rgba(255,255,255,.22)}\n\n.ft-page{\n  padding:7px 14px;\n  background:#eef3f9;\n  border-bottom:1px solid var(--line);\n  font-size:10.5px;\n  color:#4a5c72;\n  white-space:nowrap;\n  overflow:hidden;\n  text-overflow:ellipsis;\n}\n\n.ft-log{\n  flex:1 1 auto;\n  min-height:0;\n  overflow-y:auto;\n  overflow-x:hidden;\n  padding:12px 12px 6px;\n  background:#f8fafc;\n  display:flex;\n  flex-direction:column;\n  gap:9px;\n  scrollbar-width:thin;\n}\n.ft-log::-webkit-scrollbar{width:7px}\n.ft-log::-webkit-scrollbar-thumb{background:#cdd8e5;border-radius:7px}\n\n.m{\n  max-width:86%;\n  padding:10px 12px;\n  border-radius:14px;\n  font-size:13.5px;\n  line-height:1.9;\n  word-break:break-word;\n}\n.m.f{\n  align-self:flex-start;\n  background:#fff;\n  border:1px solid var(--line);\n  border-bottom-left-radius:5px;\n  color:#22303f;\n}\n.m.u{\n  align-self:flex-end;\n  background:linear-gradient(180deg,#22608f,#184878);\n  color:#fff;\n  border-bottom-right-radius:5px;\n}\n.m .who{display:block;font-size:10px;color:var(--gold);margin-bottom:3px;font-weight:700}\n.m .links{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px}\n.m .links a{\n  font-size:11.5px;\n  text-decoration:none;\n  color:#8a5f0d;\n  background:#fdf4e0;\n  border:1px solid #f0d9a6;\n  border-radius:999px;\n  padding:4px 10px;\n}\n.m .links a:hover{background:#f9e9c6}\n\n.ft-chips{display:flex;flex-wrap:wrap;gap:6px;padding:8px 12px 0;background:#f8fafc}\n.ft-chips:empty{display:none}\n.ft-chips button{\n  font-family:inherit;\n  font-size:11.5px;\n  background:#fff;\n  color:#2c4a68;\n  border:1px solid var(--line);\n  border-radius:999px;\n  padding:6px 11px;\n  cursor:pointer;\n}\n.ft-chips button:hover{border-color:var(--gold);color:var(--navy)}\n\n.ft-form{display:flex;gap:7px;padding:10px 12px;background:#f8fafc}\n.ft-form input{\n  flex:1;\n  font-family:inherit;\n  font-size:13px;\n  padding:11px 13px;\n  border:1px solid var(--line);\n  border-radius:11px;\n  background:#fff;\n  color:var(--ink);\n  outline:none;\n}\n.ft-form input:focus{border-color:var(--gold);box-shadow:0 0 0 3px rgba(200,144,32,.12)}\n.ft-form button{\n  width:42px;height:42px;\n  border:0;border-radius:11px;\n  background:var(--navy);\n  color:#fff;font-size:17px;\n  cursor:pointer;\n}\n.ft-form button:hover{background:#1d5a8f}\n\n.ft-foot{\n  display:flex;\n  align-items:center;\n  gap:6px;\n  padding:0 12px 8px;\n  background:#f8fafc;\n  border-top:1px solid var(--line);\n  padding-top:8px;\n}\n.ft-faces{display:flex;gap:4px;flex-wrap:wrap}\n.ft-faces button{\n  font-family:inherit;\n  font-size:9.5px;\n  color:#7b8a9c;\n  background:transparent;\n  border:1px solid var(--line);\n  border-radius:999px;\n  padding:3px 8px;\n  cursor:pointer;\n}\n.ft-faces button.on{color:var(--navy);border-color:var(--gold);background:#fdf4e0}\n.ft-voice{\n  margin-inline-start:auto;\n  font-family:inherit;\n  font-size:10px;\n  color:#5c6d80;\n  background:transparent;\n  border:1px solid var(--line);\n  border-radius:999px;\n  padding:4px 9px;\n  cursor:pointer;\n}\n.ft-voice.off{opacity:.55}\n\n.ft-note{\n  font-size:9.5px;\n  color:#93a2b3;\n  padding:0 12px 8px;\n  background:#f8fafc;\n  line-height:1.6;\n}\n\n/* ============ موبايل ============ */\n\n@media (max-width:900px){\n  .site-nav{display:none}\n  .cards{grid-template-columns:1fr 1fr}\n  .hero h1{font-size:29px}\n}\n\n@media (max-width:560px){\n  .ft-panel{\n    right:10px;left:10px;width:auto;\n    bottom:150px;\n    height:min(72vh,560px);\n    max-width:none;\n  }\n  .cards{grid-template-columns:1fr}\n  .site-cta{display:none}\n}\n\n@media (prefers-reduced-motion:reduce){\n  .ft-fab img,.ft-dot{animation:none!important}\n  .ft-panel{transition:none}\n}\n\n/* ألوان الودجت + إصلاح خروج اللوحة بره الشاشة القصيرة */\n#ft-root{--navy:#143a5f;--gold:#c89020;--line:#d5dfea;--ink:#102a45}\n.ft-panel{max-height:calc(100vh - 196px);max-height:calc(100dvh - 196px)}\n.ft-id span{color:#e3eef8}\n.ft-faces button,.ft-voice,.ft-note{color:#52657a}\n@media (max-width:560px){.ft-panel{max-height:calc(100vh - 246px);max-height:calc(100dvh - 246px)}}\n";
/* ===== content/pages.js ===== */
/* ============================================================
   صفحات الموقع — هيكل ولينكات حقيقية (مش كلام)
   كل اللينكات هنا متأكد منها على fekrah-adv.com (٢٥ ديسمبر ٢٠٢٦).
   الكلام اللي فتيل بيقوله في content/lines.js
   ============================================================ */

window.FATEEL_PAGES = {
  order: ["home","offset","digital","gifts","mugs","sunshade","rollup","signage","gallery","about","reviews","cards","totes","blog"],

  home: {
    label: "الرئيسية",
    match: ["/", "/index.html"],
    url: "https://fekrah-adv.com/",
    explore: [
      { label: "أوفست", url: "https://fekrah-adv.com/offset-printing.html" },
      { label: "ديجيتال", url: "https://fekrah-adv.com/digital-printing.html" },
      { label: "هدايا شركات", url: "https://fekrah-adv.com/corporate-gifts.html" },
      { label: "لافتات وكلادينج", url: "https://fekrah-adv.com/signage-cladding.html" }
    ]
  },

  offset: {
    label: "طباعة أوفست",
    match: ["/offset-printing.html"],
    url: "https://fekrah-adv.com/offset-printing.html",
    explore: [
      { label: "طباعة ديجيتال", url: "https://fekrah-adv.com/digital-printing.html" },
      { label: "كروت شخصية", url: "https://fekrah-adv.com/business-cards.html" },
      { label: "سابقة الأعمال", url: "https://fekrah-adv.com/gallery.html" }
    ]
  },

  digital: {
    label: "طباعة ديجيتال",
    match: ["/digital-printing.html"],
    url: "https://fekrah-adv.com/digital-printing.html",
    explore: [
      { label: "طباعة أوفست", url: "https://fekrah-adv.com/offset-printing.html" },
      { label: "كروت شخصية", url: "https://fekrah-adv.com/business-cards.html" },
      { label: "مدونة فكرة", url: "https://fekrah-adv.com/blog/" }
    ]
  },

  gifts: {
    label: "هدايا شركات",
    match: ["/corporate-gifts.html"],
    url: "https://fekrah-adv.com/corporate-gifts.html",
    explore: [
      { label: "مج حراري", url: "https://fekrah-adv.com/branded-mugs.html" },
      { label: "شماسي سيارات", url: "https://fekrah-adv.com/car-sunshade-printing.html" },
      { label: "شنط قماش", url: "https://fekrah-adv.com/tote-bags.html" }
    ]
  },


  mugs: {
    label: "مج حراري",
    match: ["/branded-mugs.html"],
    url: "https://fekrah-adv.com/branded-mugs.html",
    explore: [
      { label: "هدايا شركات", url: "https://fekrah-adv.com/corporate-gifts.html" },
      { label: "شنط قماش", url: "https://fekrah-adv.com/tote-bags.html" },
      { label: "سابقة الأعمال", url: "https://fekrah-adv.com/gallery.html" }
    ]
  },

  sunshade: {
    label: "شماسي سيارات",
    match: ["/car-sunshade-printing.html"],
    url: "https://fekrah-adv.com/car-sunshade-printing.html",
    explore: [
      { label: "هدايا شركات", url: "https://fekrah-adv.com/corporate-gifts.html" },
      { label: "مج حراري", url: "https://fekrah-adv.com/branded-mugs.html" },
      { label: "سابقة الأعمال", url: "https://fekrah-adv.com/gallery.html" }
    ]
  },

  rollup: {
    label: "رول أب",
    match: ["/roll-up-banner.html"],
    url: "https://fekrah-adv.com/roll-up-banner.html",
    explore: [
      { label: "لافتات وكلادينج", url: "https://fekrah-adv.com/signage-cladding.html" },
      { label: "هدايا شركات", url: "https://fekrah-adv.com/corporate-gifts.html" },
      { label: "سابقة الأعمال", url: "https://fekrah-adv.com/gallery.html" }
    ]
  },

  signage: {
    label: "لافتات وكلادينج",
    match: ["/signage-cladding.html"],
    url: "https://fekrah-adv.com/signage-cladding.html",
    explore: [
      { label: "رول أب", url: "https://fekrah-adv.com/roll-up-banner.html" },
      { label: "هدايا شركات", url: "https://fekrah-adv.com/corporate-gifts.html" },
      { label: "سابقة الأعمال", url: "https://fekrah-adv.com/gallery.html" }
    ]
  },

  gallery: {
    label: "سابقة الأعمال",
    match: ["/gallery.html"],
    url: "https://fekrah-adv.com/gallery.html",
    explore: [
      { label: "هدايا شركات", url: "https://fekrah-adv.com/corporate-gifts.html" },
      { label: "لافتات وكلادينج", url: "https://fekrah-adv.com/signage-cladding.html" },
      { label: "من نحن", url: "https://fekrah-adv.com/about.html" }
    ]
  },

  about: {
    label: "من نحن",
    match: ["/about.html"],
    url: "https://fekrah-adv.com/about.html",
    explore: [
      { label: "سابقة الأعمال", url: "https://fekrah-adv.com/gallery.html" },
      { label: "آراء عملائنا", url: "https://fekrah-adv.com/reviews.html" },
      { label: "تواصل معنا", url: "https://fekrah-adv.com/#contact" }
    ]
  },

  reviews: {
    label: "آراء عملائنا",
    match: ["/reviews.html"],
    url: "https://fekrah-adv.com/reviews.html",
    explore: [
      { label: "سابقة الأعمال", url: "https://fekrah-adv.com/gallery.html" },
      { label: "هدايا شركات", url: "https://fekrah-adv.com/corporate-gifts.html" }
    ]
  },

  cards: {
    label: "كروت شخصية",
    match: ["/business-cards.html"],
    url: "https://fekrah-adv.com/business-cards.html",
    explore: [
      { label: "طباعة ديجيتال", url: "https://fekrah-adv.com/digital-printing.html" },
      { label: "طباعة أوفست", url: "https://fekrah-adv.com/offset-printing.html" }
    ]
  },

  totes: {
    label: "شنط قماش",
    match: ["/tote-bags.html"],
    url: "https://fekrah-adv.com/tote-bags.html",
    explore: [
      { label: "هدايا شركات", url: "https://fekrah-adv.com/corporate-gifts.html" },
      { label: "سابقة الأعمال", url: "https://fekrah-adv.com/gallery.html" }
    ]
  },

  blog: {
    label: "مدونة فكرة",
    match: ["/blog/", "/blog/index.html"],
    url: "https://fekrah-adv.com/blog/",
    explore: [
      { label: "طباعة أوفست", url: "https://fekrah-adv.com/offset-printing.html" },
      { label: "طباعة ديجيتال", url: "https://fekrah-adv.com/digital-printing.html" },
      { label: "كروت شخصية", url: "https://fekrah-adv.com/business-cards.html" }
    ]
  }
};

/* ===== content/lines.js ===== */
/* ============================================================
   فتيل — كل الكلام في الملف ده وبس. مفيش أي كود هنا.

   - pages[key].line    السطر اللي فتيل يقوله أول ما الزائر يدخل الصفحة
   - pages[key].chips   أسئلة مقترحة تحت الشات في الصفحة دي
   - answers[key]       keys = الكلمات اللي بتشغّل الرد
                        text = الرد
                        page = صفحة الموقع اللي الرد بيربط عليها
                               (أو "current" = نفس صفحة الزائر)
   - fallback           لما ميعرفش الإجابة
   - thinking           بيظهر لحظة التفكير

   ⚠️ نسخة مؤقتة. المستخدم هو مصدر النصوص — استبدل text براحتك،
   وسيب keys و page زي ما هما عشان الرد يفضل شغال ومربوط بالصفحة.
   ============================================================ */

window.FATEEL_LINES = {

  version: "provisional-2",
  note: "نسخة مؤقتة — الكلام النهائي من المستخدم",

  thinking: "لحظة…",

  pages: {
    home: {
      line: "أهلاً بيك في فكرة. إحنا شركة دعاية وإعلان في حلوان، بنشتغل من الفكرة والتصميم لحد الطباعة والتنفيذ. تحب نبدأ منين؟",
      chips: ["بكام الكروت؟", "بتوصلوا فين؟", "فيه عينات؟"]
    },
    offset: {
      line: "إنت في صفحة الأوفست. خلي بالك إحنا كمان عندنا طباعة ديجيتال — لو الكمية صغيرة أو مستعجل، الديجيتال هيوفر عليك وقت وفلوس.",
      chips: ["الفرق بينهم إيه؟", "بكام الأوفست؟", "التسليم كام يوم؟"]
    },
    digital: {
      line: "الديجيتال للكميات الصغيرة والتسليم السريع. ولو الكمية كبرت، الأوفست بيطلع أرخص على النسخة — إحنا الاتنين عندنا.",
      chips: ["أقل كمية كام؟", "بكام؟", "بتسلموا إمتى؟"]
    },
    gifts: {
      line: "هدايا الشركات: مجات وأجندات وكابات وشنط وشماسي وأطقم VIP — بنطبعها ونطرّزها ونحفرها ليزر جوه الشركة. بص على القسم اللي تحت.",
      chips: ["فيه كابات؟", "بتعملوا حفر ليزر؟", "الكمية القليلة إيه؟"]
    },
    mugs: {
      line: "المج الحراري بنطبعه بلوجو شركتك — من قسم هدايا الشركات، وبيتبعت هدية للعملاء أو توزيع داخلي.",
      chips: ["أقل كمية كام؟", "بكام المج؟", "فيه مقاسات؟"]
    },
    sunshade: {
      line: "شماسي السيارات الدعائية بنطبعها بلوجو شركتك — بتتوزع كهدية وبتفضل مع العميل في العربية.",
      chips: ["أقل كمية كام؟", "بكام الشماسة؟", "بتنطبع على الوشين؟"]
    },
    rollup: {
      line: "الرول أب ستاند والإكس بانر — بنطبعه ونجهزه للمعارض والاستاندات.",
      chips: ["بكام الرول أب؟", "المقاسات إيه؟", "التسليم كام يوم؟"]
    },
    signage: {
      line: "اللافتات والكلادينج بنعملها من المعاينة ورفع المقاسات لحد التركيب.",
      chips: ["بتعملوا حروف مضيئة؟", "المعاينة بكام؟", "التنفيذ كام يوم؟"]
    },
    gallery: {
      line: "دي صور من شغل حقيقي عملناه. لو عايز تشوف نوع معين قوللي.",
      chips: ["فيه شغل بنوك؟", "فيه لافتات؟", "مين عملتوا له؟"]
    },
    about: {
      line: "إحنا فكرة — شركة دعاية وإعلان، وشغلنا جوه مصر بس.",
      chips: ["إنتوا فين؟", "بقالكم قد إيه؟", "بتشتغلوا مع مين؟"]
    },
    reviews: {
      line: "دي آراء عملاء. لو عندك تجربة معانا يسعدنا نسمعها.",
      chips: ["مين عمل معاكم؟", "فيه شغل تاني أشوفه؟"]
    },
    cards: {
      line: "الكروت بنطبعها سلوفان أو UV بارز. الكمية الصغيرة ديجيتال، والكبيرة أوفست.",
      chips: ["بكام الكارت؟", "فيه سلوفان مط؟", "التسليم كام يوم؟"]
    },
    totes: {
      line: "شنط القماش كانفاس ونون ووفن، بطباعة أو سلك سكرين.",
      chips: ["أقل كمية كام؟", "بكام الشنطة؟", "بتعملوا تطريز؟"]
    },
    blog: {
      line: "فيه مقالات بتشرح الفروق بين الخامات والطباعات — لو محتار تبدأ منين.",
      chips: ["أقرأ إيه الأول؟", "الفرق بين أوفست وديجيتال؟"]
    }
  },

  answers: {
    /* ---------- الخدمات ---------- */
    offset: {
      keys: ["اوفست", "أوفست", "اوفست برنت"],
      page: "offset",
      text: "الأوفست بيطلع أرخص على الكميات الكبيرة — كتالوجات، فولدرات، بروشورات، نتائج مكتب، ورقة رسمية، وشنط كرتون. الخامات: كوشيه ١٣٠–٣٥٠ جم، سلوفان مط ولامع، Spot UV، بصمة حرارية، وتكسير اسطمبة."
    },
    digital: {
      keys: ["ديجيتال", "رقمي", "digital", "طباعة سريعة"],
      page: "digital",
      text: "الديجيتال للكميات الصغيرة والتسليم السريع — ٢٤ لـ٤٨ ساعة. ولو الكمية كبرت، الأوفست بيطلع أرخص على النسخة."
    },
    cards: {
      keys: ["كروت", "كارت", "بزنس كارد", "كروت شخصية"],
      page: "cards",
      text: "الكروت الشخصية بسلوفان مط أو لامع أو UV بارز، وتقدر كمان تعمل بصمة حرارية أو تكسير اسطمبة."
    },
    totes: {
      keys: ["شنط", "شنطة", "قماش", "كانفاس", "توت", "تطريز", "سلك سكرين"],
      page: "totes",
      text: "شنط القماش كانفاس ونون ووفن، بطباعة سلك سكرين أو تطريز."
    },
    gifts: {
      keys: ["هدايا", "هدية", "شركات", "دعائية"],
      page: "gifts",
      text: "هدايا الشركات عندنا: مجات، أجندات، كابات، شنط، شماسي، وأطقم VIP — بطباعة أو تطريز 3D أو حفر ليزر."
    },
    mug: {
      keys: ["مج", "مجات", "مجاجة", "كوب", "اكواب"],
      page: "mugs",
      text: "المج الحراري بنطبعه بلوجو شركتك، وجزء من هدايا الشركات. شوف الصفحة، ولو عايز مقاس أو نوع معين قوللي."
    },
    sunshade: {
      keys: ["شماسة", "شماسي", "شماسية", "شمسية عربية"],
      page: "sunshade",
      text: "شماسي السيارات الدعائية بتتنفذ بلوجو الشركة، وهي من الهدايا اللي بتفضل مع العميل."
    },
    rollup: {
      keys: ["رول اب", "رول أب", "رولاب", "استاند", "اكس بانر", "إكس بانر", "بوب اب"],
      page: "rollup",
      text: "الرول أب ستاند والإكس بانر والبوب أب — بنطبعهم ونجهزهم للمعارض والاستاندات."
    },
    signage: {
      keys: ["لافتة", "لافتات", "كلادينج", "حروف", "مضيئة", "ستاند", "فينيل", "سيارات"],
      page: "signage",
      text: "اللافتات والكلادينج: ACP، حروف بارزة مضيئة بـLED، POSM، ستاندات، وفينيل سيارات — من المعاينة ورفع المقاسات لحد التركيب."
    },
    laser: {
      keys: ["ليزر", "حفر", "تقطيع"],
      page: "gifts",
      text: "الحفر والتقطيع بالليزر على الخشب والأكريليك والجلد والمعادن — بنعمله جوه الشركة."
    },
    compare: {
      keys: ["الفرق", "افرق", "مقارنة", "انهي احسن", "أيهما"],
      page: "blog",
      text: "الأوفست أرخص على الكميات الكبيرة، والديجيتال أسرع وأنسب للكميات الصغيرة. فيه مقال في المدونة بيشرح الفرق بالتفصيل."
    },

    /* ---------- الأسعار والطلبات ---------- */
    price: {
      keys: ["سعر", "أسعار", "بكام", "كام", "تكلفة", "تمن", "ثمن"],
      page: "current",
      text: "الكروت الشخصية ديجيتال من ١٢٠ جنيه للعلبة، والمج البورسلان بطباعة سبليميشن بـ ١٠٠ جنيه مع خصم للكميات. باقي المنتجات سعرها حسب الخامة والكمية: ابعت النوع والكمية والمقاس، والفريق يبعتلك عرض سعر رسمي على 01111049778."
    },
    minimum: {
      keys: ["حد أدنى", "أقل كمية", "اقل كمية", "الكمية"],
      page: "current",
      text: "الحد الأدنى بيتحدد حسب النوع والخامة — مش رقم واحد لكل حاجة. قوللي النوع وأنا أقولك."
    },
    samples: {
      keys: ["عينة", "عينات", "نموذج", "تجربة"],
      page: "current",
      text: "العينات متاحة. التفاصيل والتكلفة بتتحدد مع الفريق على 01111049778."
    },

    /* ---------- الشغل واللوجستيات ---------- */
    hours: {
      keys: ["مواعيد", "معاد", "وقت", "شغالين", "مفتوح", "الجمعة", "امتى", "بتفتحوا"],
      page: "home",
      text: "الجمعة إجازة عندنا. باقي أيام الأسبوع الفريق يقولك أنسب معاد على 01111049778."
    },
    delivery: {
      keys: ["تسليم", "مدة", "استلام", "كام يوم"],
      page: "current",
      text: "الديجيتال من ٢٤ إلى ٤٨ ساعة بعد اعتماد الملف. الأوفست واللافتات والتشطيبات الخاصة أطول، والمدة بتتكتب في المقايسة."
    },
    shipping: {
      keys: ["بتوصلوا فين"],
      page: "home",
      text: "بنوصل القاهرة والجيزة وجميع محافظات مصر، والتوصيل بيتحدد حسب حجم الطلب والمكان."
    },
    contact: {
      keys: ["عنوان", "فين", "رقم", "تليفون", "واتساب", "تواصل", "مكان", "فرع"],
      page: "home",
      text: "مقرنا في حلوان. الأرقام: 01111049778 للتواصل والواتساب، وللإدارة 01111049778."
    },
    abroad: {
      keys: ["بره مصر", "خارج مصر", "بره", "خارج", "السعودية", "الإمارات", "دبي", "الكويت", "قطر", "شحن خارج", "تصدير"],
      page: "about",
      text: "شغلنا جوه مصر بس، مفيش شحن بره مصر."
    },
    design: {
      keys: ["تصميم", "لوجو", "هوية"],
      page: "about",
      text: "بنشتغل من الفكرة والتصميم لحد الطباعة والتنفيذ — اللوجو والهوية البصرية والمواد المطبوعة."
    },
    clients: {
      keys: ["عملاء", "بتشتغلوا مع مين", "مين عمل معاكم", "سابقة"],
      page: "gallery",
      text: "بنشتغل مع شركات ومؤسسات كبيرة. شوف نماذج من الشغل في سابقة الأعمال."
    },
    who: {
      keys: ["مين انت", "انت مين", "اسمك", "فتيل", "روبوت", "بوت"],
      page: "about",
      text: "أنا فتيل، مساعد فكرة. مش بني آدم — بس بعرف الموقع كويس."
    }
  },

  fallback: {
    page: "current",
    text: "مش متأكد من الحاجة دي. الفريق يجاوبك أسرع على 01111049778. أو اسألني عن الأسعار، المواعيد، التسليم، العينات، أو أنواع الطباعة."
  }
};

/* ===== engine/responder.js ===== */
/* ============================================================
   طبقة الرد — مكانها هنا وبتتبدل لوحدها.
   النهاردة: رد محلي بالكلمات المفتاحية من content/lines.js (مفيش API ولا سيرفر).
   بعدين: نفس الدالة تنده Cloudflare Worker بالـAI — تغيير سطرين بس.

   عقد الـAI (لما نوصله):
     POST <endpoint>  { message, page, history:[{role,text}] }
     ←  { reply: "نص الرد" }   (اختياري: expression)

   قاعدة ثابتة: كل رد بيطلع معاه لينك الصفحة اللي ليها علاقة بالسؤال،
   من الصفحات المتحققة في content/pages.js وبس.
   ============================================================ */

window.FateelResponder = {

  mode: "local",        // "local" | "ai"
  endpoint: "",         // رابط الـCloudflare Worker لما نبقى جاهزين

  /* تطبيع عربي: تشكيل، همزات، تاء مربوطة، ياء */
  normalize(s) {
    return (s || "")
      .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/(^|\s)ال([\u0621-\u064A]{4,})/g, "$1$2")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/[^\u0621-\u064A0-9a-zA-Z\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  },

  /* اللينكات: صفحة السؤال + إجراء لو السؤال عن سعر/تواصل */
  linksFor(answer, pageKey) {
    const P = window.FATEEL_PAGES || {};
    const out = [];

    const key = answer && answer.page === "current" ? pageKey : (answer && answer.page);
    const p = key && P[key];
    if (p && p.url) out.push({ label: "صفحة " + p.label + " على الموقع", url: p.url });

    const intent = (answer && answer.intent) || "";
    if (intent === "price" || intent === "minimum" || intent === "samples" || intent === "fallback") {
      out.push({ label: "اطلب عرض سعر على واتساب", url: "https://wa.me/201111049778" });
    }
    if (intent === "contact" || intent === "hours") {
      out.push({ label: "اتصال: 01111049778", url: "tel:+201111049778" });
    }
    return out.slice(0, 2);
  },

  expressionFor(intent) {
    if (intent === "price" || intent === "minimum") return "confident";
    if (intent === "abroad") return "surprised";
    if (intent === "fallback") return "thinking";
    return "happy";
  },

  /* ---------- الرد المحلي ---------- */
  local(text, pageKey) {
    const L = window.FATEEL_LINES;
    const q = this.normalize(text);
    let best = null, bestScore = 0;

    for (const key of Object.keys(L.answers || {})) {
      const a = L.answers[key];
      let score = 0;
      for (const k of a.keys || []) {
        const nk = this.normalize(k);
        if (!nk) continue;
        let s = 0;
        if (q === nk) s = 4;
        else if (q.includes(nk)) s = 3;
        else if (nk.length > 3 && q.split(" ").some(w => w.startsWith(nk.slice(0, 3)))) s = 1;
        if (s) s += Math.min(3, Math.floor(nk.length / 6));
        score += s;
      }
      if (score > bestScore) { bestScore = score; best = key; }
    }

    /* أسئلة صريحة: السعر، ومدة التسليم، وأماكن التوصيل */
    const force = k => { best = k; bestScore = 9; };
    const outside = /(بره|خارج|سعودي|امارات|دبي|كويت|قطر|تصدير)/.test(q);
    if (/(سعر|اسعار|بكام|تكلف|تمن|ثمن)/.test(q)) force("price");
    else if (/(توصل|توصيل|يوصل|شحن|محافظ|تسلم|تسليم|استلم|استلام)/.test(q) && !outside) {
      const when = /(امتي|كام|مده|وقت|قد ايه|تسلم|تسليم|استلم|استلام)/.test(q) && !/(محافظ|فين)/.test(q);
      force(when ? "delivery" : "shipping");
    }

    if (!best || bestScore < 3) {
      const f = L.fallback;
      return {
        intent: "fallback",
        text: f.text,
        expression: "thinking",
        links: this.linksFor({ intent: "fallback", page: f.page }, pageKey)
      };
    }

    const a = L.answers[best];
    return {
      intent: best,
      text: a.text,
      expression: this.expressionFor(best),
      links: this.linksFor({ intent: best, page: a.page }, pageKey)
    };
  },

  /* ---------- الرد عبر AI (جاهز للتوصيل) ---------- */
  async remote(text, pageKey, history) {
    const res = await fetch(this.endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ message: text, page: pageKey, history: history || [] })
    });
    if (!res.ok) throw new Error("worker " + res.status);
    const data = await res.json();
    return {
      intent: "ai",
      text: data.reply || data.text || window.FATEEL_LINES.fallback.text,
      expression: data.expression || "happy",
      /* لو الـAI رجّع صفحة، نربط عليها؛ غير كده صفحة الزائر */
      links: this.linksFor({ intent: "ai", page: data.page || "current" }, pageKey)
    };
  },

  async answer(text, pageKey, history) {
    if (this.mode === "ai" && this.endpoint) {
      try { return await this.remote(text, pageKey, history); }
      catch (e) { return this.local(text, pageKey); }   // لو الـAI وقع، الرد المحلي يشتغل
    }
    return this.local(text, pageKey);
  }
};

/* ===== assets/fateel.js ===== */
/* ============================================================
   فتيل — الشخصية (صور Gemini الأصلية) + الحركة + الصوت

   مفيش أي رسم هنا. الشخصية هي نفس صور Gemini اللي المستخدم بعتها،
   بعد تفريغ الخلفية: assets/character/{happy,thinking,surprised,confident}.png
   الوش نفسه ما اتلمسش — بنبدّل الصورة بس حسب الحالة.

   الشخصية بتظهر في مكانين: زر صغير في ركن الشاشة، وصورة صغيرة في هيدر اللوحة.
   ============================================================ */

(function () {
  const BASE = window.FATEEL_ASSET_BASE || "assets/character/";
  const FACES = ["happy", "thinking", "surprised", "confident"];

  const Fateel = {
    imgs: [],
    current: "happy",
    voiceNote: null,
    voiceOn: true,

    /* imgs: أي عدد من عناصر <img> هتتعرض فيها نفس الشخصية */
    mount(imgs, noteEl) {
      this.imgs = (imgs || []).filter(Boolean);
      this.voiceNote = noteEl || null;

      /* لو الصورة مش متحددة في الـHTML، نحطها إحنا */
      const src = BASE + this.current + ".webp";
      this.imgs.forEach(function (im) { if (!im.getAttribute("src")) im.src = src; });

      /* باقي التعبيرات بتتحمّل أول ما الزائر يفتح فتيل (preloadFaces)، مش مع الصفحة */

      this.checkVoices();
    },

    preloadFaces() {
      if (this._facesLoaded) return;
      this._facesLoaded = true;
      FACES.forEach(function (n) { const i = new Image(); i.src = BASE + n + ".webp"; });
    },

    setExpression(name) {
      if (FACES.indexOf(name) === -1 || name === this.current) return;
      this.current = name;
      const src = BASE + name + ".webp";
      this.imgs.forEach(function (im) { im.src = src; });
    },

    /* ---------- الصوت ---------- */
    arabicVoice() {
      if (!("speechSynthesis" in window)) return null;
      const vs = window.speechSynthesis.getVoices() || [];
      return vs.find(function (v) { return /^ar/i.test(v.lang); }) || null;
    },

    checkVoices() {
      if (!this.voiceNote) return;
      if (!("speechSynthesis" in window)) {
        this.voiceNote.textContent = "المتصفح ده مش بيدعم النطق — الكلام مكتوب.";
        return;
      }
      const self = this;
      const paint = function () {
        const v = self.arabicVoice();
        self.voiceNote.textContent = v
          ? "الصوت شغال: " + v.name
          : "مفيش صوت عربي متسطب على الجهاز — الكلام مكتوب. (بيتظبط من إعدادات الصوت)";
      };
      paint();
      window.speechSynthesis.onvoiceschanged = paint;
    },

    /* بيشغّل ملف الصوت بتاع السطر لو موجود (audio/<id>.opus)، ولو مش موجود
       أو المتصفح رفض التشغيل بيرجع لصوت المتصفح. */
    playClip(id, text, nextId) {
      if (!this.voiceOn) return;
      const self = this;
      const on = function () { self.imgs.forEach(function (i) { i.classList.add("talking"); }); };
      const off = function () { self.imgs.forEach(function (i) { i.classList.remove("talking"); }); };
      if (!id) { this.speak(text); return; }
      try {
        if (!this._clip) { this._clip = new Audio(); this._clip.preload = "none"; }
        const a = this._clip;
        a.onplay = on;
        a.onended = function () { off(); if (nextId) self.playClip(nextId, text); };
        a.onpause = off;
        /* BASE هنا هو فولدر الشخصية، والصوت في fateel/audio جنبه */
        a.src = BASE.replace(/character\/$/, "") + "audio/" + id + ".opus";
        const pr = a.play();
        if (pr && pr.catch) pr.catch(function () { self.speak(text); });
      } catch (e) {
        this.speak(text);
      }
    },

    speak(text) {
      if (!this.voiceOn || !("speechSynthesis" in window)) return;
      const self = this;
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = "ar-EG";
        const v = this.arabicVoice();
        if (v) u.voice = v;
        u.rate = 1.0;
        u.pitch = 1.05;
        u.onstart = function () { self.imgs.forEach(function (i) { i.classList.add("talking"); }); };
        u.onend = function () { self.imgs.forEach(function (i) { i.classList.remove("talking"); }); };
        u.onerror = function () { self.imgs.forEach(function (i) { i.classList.remove("talking"); }); };
        window.speechSynthesis.speak(u);
        setTimeout(function () {
          self.imgs.forEach(function (i) { i.classList.remove("talking"); });
        }, 1200 + text.length * 95);
      } catch (e) {
        /* الصوت مش متاح — النص ظاهر */
      }
    },

    stop() {
      try { if (this._clip) { this._clip.pause(); this._clip.currentTime = 0; } } catch (e) {}
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      this.imgs.forEach(function (i) { i.classList.remove("talking"); });
    }
  };

  window.Fateel = Fateel;
})();

/* ===== engine/embed.js ===== */
/* ============================================================
   نسخة التركيب على أي موقع (drop-in)
   بتحقن زر الشخصية + اللوحة + الستايل لوحدها، ومحتاجة سطر واحد بس:
     <script src="/fateel/fateel-embed.js" defer></script>
   مفيش أي تعديل على صفحات الموقع، ومفيش أي فتح تلقائي.
   ============================================================ */

(function () {
  if (window.__fateelLoaded) return;
  window.__fateelLoaded = true;

  const PAGES = window.FATEEL_PAGES;
  const LINES = window.FATEEL_LINES;

  /* ---------- الستايل ---------- */
  const style = document.createElement("style");
  style.setAttribute("data-fateel", "1");
  style.textContent = window.__FATEEL_CSS__ || "";
  document.head.appendChild(style);

  /* ---------- الماركب ---------- */
  const root = document.createElement("div");
  root.id = "ft-root";
  root.setAttribute("dir", "rtl");
  root.innerHTML = `
<button class="ft-fab" id="fab" type="button" aria-label="افتح فتيل" aria-expanded="false" aria-controls="panel">
  <img id="fabImg" alt="">
  <span class="ft-dot" aria-hidden="true"></span>
</button>

<aside class="ft-panel" id="panel" role="dialog" aria-label="فتيل — مساعد فكرة" aria-hidden="true">
  <header class="ft-head">
    <div class="ft-id">
      <b>فتيل</b>
      <span id="ftStatus">مساعد فكرة · بيجاوب على أسئلتك</span>
    </div>
    <button class="ft-close" id="ftClose" type="button" aria-label="اقفل الشات">✕</button>
  </header>

  <div class="ft-page" id="ftPage"></div>
  <div class="ft-log" id="log" aria-live="polite"></div>
  <div class="ft-chips" id="chips"></div>

  <form class="ft-form" id="composer" autocomplete="off">
    <input id="q" type="text" placeholder="اكتب سؤالك لفتيل…" aria-label="سؤالك">
    <button type="submit" aria-label="إرسال">↑</button>
  </form>

  <div class="ft-foot">
    <div class="ft-faces" id="faces" aria-label="شكل الوش">
      <button type="button" data-face="happy" class="on">فرحان</button>
      <button type="button" data-face="thinking">مفكر</button>
      <button type="button" data-face="surprised">متفاجئ</button>
      <button type="button" data-face="confident">واثق</button>
    </div>
    <button class="ft-voice" id="voiceToggle" type="button">🔊 الصوت</button>
  </div>
  <div class="ft-note" id="voiceNote"></div>
</aside>`;
  document.body.appendChild(root);

  const el = {
    fab: root.querySelector("#fab"),
    fabImg: root.querySelector("#fabImg"),
    panel: root.querySelector("#panel"),
    close: root.querySelector("#ftClose"),
    log: root.querySelector("#log"),
    chips: root.querySelector("#chips"),
    form: root.querySelector("#composer"),
    input: root.querySelector("#q"),
    pageLabel: root.querySelector("#ftPage"),
    status: root.querySelector("#ftStatus"),
    faces: root.querySelector("#faces"),
    voiceBtn: root.querySelector("#voiceToggle"),
    note: root.querySelector("#voiceNote")
  };

  const state = { page: "home", open: false, greeted: {}, history: [] };

  /* ---------- مكان الزرار: فوق أي شريط سفلي في الصفحة ----------
     مواقع كتير بتحط شريط كوكيز أو واتساب تحت. الزرار بيقعد فوقه
     بدل ما يختفي تحته، ولما الشريط يتقفل بيرجع لمكانه. */
  function clearBottomBars() {
    let clear = window.innerWidth <= 560 ? 150 : 96;
    const vh = window.innerHeight;
    document.querySelectorAll("body *").forEach(node => {
      const s = getComputedStyle(node);
      if (s.position !== "fixed" || s.display === "none" || s.visibility === "hidden") return;
      const r = node.getBoundingClientRect();
      if (r.height < 30 || r.height > vh * 0.55) return;      /* مش شريط، أو مودال */
      if (r.bottom < vh - 4 || r.top < 0) return;             /* لازم يكون ملزوق تحت */
      const need = Math.round(vh - r.top) + 12;
      if (need > clear) clear = need;
    });
    return clear;
  }

  function placeFab() {
    if (!el.fab) return;
    const clear = clearBottomBars();
    el.fab.style.bottom = clear + "px";
    if (el.panel) el.panel.style.bottom = (clear + 84) + "px";
  }

  window.addEventListener("resize", placeFab);
  placeFab();
  setTimeout(placeFab, 800);
  setTimeout(placeFab, 2500);
  document.addEventListener("click", () => setTimeout(placeFab, 350), true);

  /* ---------- الصفحة: من مسار الموقع ---------- */
  function detectPage() {
    const path = location.pathname;
    for (const key of PAGES.order) {
      const p = PAGES[key];
      if ((p.match || []).some(m => path === m || path.endsWith(m))) return key;
    }
    return "home";
  }

  function openPanel() {
    if (state.open) return;
    state.open = true;
    window.Fateel.preloadFaces();
    el.panel.classList.add("is-open");
    el.panel.setAttribute("aria-hidden", "false");
    el.fab.setAttribute("aria-expanded", "true");
    if (!state.greeted[state.page]) greet(state.page);
    setTimeout(() => el.input.focus(), 220);
  }

  function closePanel() {
    if (!state.open) return;
    state.open = false;
    el.panel.classList.remove("is-open");
    el.panel.setAttribute("aria-hidden", "true");
    el.fab.setAttribute("aria-expanded", "false");
    window.Fateel.stop();
    el.fab.focus();
  }

  function setPage(key) {
    if (!PAGES[key]) key = "home";
    state.page = key;
    const p = PAGES[key];
    el.pageLabel.textContent = "الزائر واقف في: " + p.label + " · fekrah-adv.com" + new URL(p.url).pathname;
    renderChips(key);
    if (state.open && !state.greeted[key]) greet(key);
  }

  function greet(key) {
    const p = PAGES[key];
    const line = (LINES.pages[key] && LINES.pages[key].line) || LINES.pages.home.line;
    const first = (p.explore || [])[0];
    state.greeted[key] = true;
    addMessage("f", line, first ? [{ label: first.label, url: first.url }] : []);
    window.Fateel.setExpression("happy");
    window.Fateel.playClip("pg-" + key, line);
  }

  function renderChips(key) {
    const chips = (LINES.pages[key] && LINES.pages[key].chips) || [];
    el.chips.innerHTML = "";
    chips.forEach((c, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = c;
      b.addEventListener("click", () => ask(c, "chip-" + key + "-" + (i + 1)));
      el.chips.appendChild(b);
    });
  }

  function addMessage(who, text, links) {
    const div = document.createElement("div");
    div.className = "m " + who;
    if (who === "f") {
      const w = document.createElement("span");
      w.className = "who";
      w.textContent = "فتيل";
      div.appendChild(w);
    }
    const body = document.createElement("span");
    body.textContent = text;
    div.appendChild(body);
    if (links && links.length) {
      const box = document.createElement("div");
      box.className = "links";
      links.forEach(l => {
        const a = document.createElement("a");
        a.href = l.url;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = l.label + " ↗";
        box.appendChild(a);
      });
      div.appendChild(box);
    }
    el.log.appendChild(div);
    const toBottom = () => { el.log.scrollTop = el.log.scrollHeight; };
    requestAnimationFrame(toBottom);
    setTimeout(toBottom, 80);
  }

  async function ask(text, clipId) {
    if (!text) return;
    if (!state.open) openPanel();
    addMessage("u", text);
    state.history.push({ role: "user", text });
    el.input.value = "";
    window.Fateel.setExpression("thinking");
    el.status.textContent = "بيكتب…";

    const res = await window.FateelResponder.answer(text, state.page, state.history);
    let links = res.links || [];
    if (!links.length) {
      const p = PAGES[state.page];
      if (p) links = [{ label: p.label, url: p.url }];
    }
    addMessage("f", res.text, links);
    state.history.push({ role: "fateel", text: res.text });
    window.Fateel.setExpression(res.expression);
    /* السؤال المقترح بيتقال الأول، وبعده الرد — واللي بيكتب سؤاله بيسمع الرد بس */
    const V3 = { price: 1, delivery: 1, samples: 1, hours: 1, contact: 1, fallback: 1 };   /* تسجيلات برقم 01111049778: اسم جديد عشان الكاش القديم */
    const clip = res.intent || "fallback";
    const ansId = (clip === "fallback" ? clip : "ans-" + clip) + (V3[clip] ? "-v3" : "");
    window.Fateel.playClip(clipId || ansId, res.text, clipId ? ansId : null);
    syncFace(res.expression);
    el.status.textContent = "مساعد فكرة · بيجاوب على أسئلتك";
  }

  function syncFace(name) {
    el.faces.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.face === name));
  }

  /* ---------- الأحداث ---------- */
  el.fab.addEventListener("click", () => (state.open ? closePanel() : openPanel()));
  el.close.addEventListener("click", closePanel);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && state.open) closePanel(); });
  el.form.addEventListener("submit", e => { e.preventDefault(); ask(el.input.value.trim()); });
  el.faces.addEventListener("click", e => {
    const b = e.target.closest("button[data-face]");
    if (!b) return;
    el.faces.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
    window.Fateel.setExpression(b.dataset.face);
  });
  el.voiceBtn.addEventListener("click", () => {
    window.Fateel.voiceOn = !window.Fateel.voiceOn;
    if (!window.Fateel.voiceOn) window.Fateel.stop();
    el.voiceBtn.textContent = window.Fateel.voiceOn ? "🔊 الصوت" : "🔇 الصوت";
    el.voiceBtn.classList.toggle("off", !window.Fateel.voiceOn);
  });

  /* ---------- إقلاع ---------- */
  window.Fateel.mount([el.fabImg], el.note);
  setPage(detectPage());

  /* باراميترات للتجربة بس: ?fateel=open  و  ?fateel_q=نص السؤال */
  const qs = new URLSearchParams(location.search);
  if (qs.get("fateel") === "open") setTimeout(openPanel, 150);
  if (qs.get("fateel_q")) setTimeout(() => ask(qs.get("fateel_q")), 450);

  /* واجهة بسيطة لأي حد عايز يتحكم من برّه */
  window.FateelWidget = { open: openPanel, close: closePanel, toggle: () => (state.open ? closePanel() : openPanel()), setPage: setPage };
})();

})();
