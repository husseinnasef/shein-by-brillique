(function () {
/* Scroll reveals run only when motion is allowed and observers are available.
   Without JS, or after an error, content remains visible. */
var ROOT = document.documentElement;
var motionPreference = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
var reducedMotionOnLoad = !!(motionPreference && motionPreference.matches);
var canObserveMotion = 'IntersectionObserver' in window;
if (!reducedMotionOnLoad && canObserveMotion) {
  try { ROOT.classList.add('js-reveal'); } catch (e) {}
}
function revealAll() { try { ROOT.classList.remove('js-reveal'); } catch (e) {} }
window.addEventListener('error', revealAll);
if (motionPreference && motionPreference.addEventListener) {
  motionPreference.addEventListener('change', function (event) {
    if (!event.matches) return;
    revealAll();
    document.querySelectorAll('[data-reveal]').forEach(function (node) { node.classList.add('in'); });
    document.querySelectorAll('.grid .card,.strip-rail .strip-card').forEach(function (node) { node.classList.add('motion-in'); });
  });
}

/* sprite loader: cards paint their chunk as soon as they are created */
function paintPh(node){
  if (!node || node.dataset.painted) return;
  node.dataset.painted = '1';
  var c = +node.getAttribute('data-c'), t = +node.getAttribute('data-t');
  var S = window.SPRITE || {cols:6,rows:8};
  var col = t % S.cols, row = (t / S.cols) | 0;
  node.style.backgroundPosition = (col/(S.cols-1)*100).toFixed(3) + '% ' + (row/(S.rows-1)*100).toFixed(3) + '%';
  node.style.backgroundImage = "url('c" + c + ".webp')";
  node.classList.add('on');
}
function watchPh(node){ paintPh(node); }


  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var WA = 'https://wa.me/201558846108';
  var PIECES = (window.PIECES || []).slice();

  var IG_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" class="ig"><path fill-rule="evenodd" d="M8.4 2.6h7.2a5.8 5.8 0 0 1 5.8 5.8v7.2a5.8 5.8 0 0 1-5.8 5.8H8.4a5.8 5.8 0 0 1-5.8-5.8V8.4a5.8 5.8 0 0 1 5.8-5.8Zm3.6 4.6a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6Zm0 2.1a2.7 2.7 0 1 1 0 5.4 2.7 2.7 0 0 1 0-5.4Zm5.4-3.3a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2Z"/></svg>';
  var WA_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.9.53 3.68 1.46 5.2L2 22l5.1-1.62a9.8 9.8 0 0 0 4.94 1.33h.01c5.43 0 9.84-4.4 9.84-9.84C21.89 6.4 17.48 2 12.04 2zm0 17.96c-1.5 0-2.96-.4-4.23-1.16l-.3-.18-3.02.96.96-2.94-.2-.31a8.1 8.1 0 0 1-1.24-4.3c0-4.5 3.66-8.16 8.17-8.16 4.5 0 8.16 3.66 8.16 8.17 0 4.5-3.66 8.16-8.16 8.16zm4.5-6.1c-.25-.13-1.47-.72-1.7-.8-.23-.09-.4-.13-.56.12-.17.25-.65.8-.8.96-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.42h-.48c-.16 0-.42.06-.64.31-.22.25-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.17 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.19 1.11.16 1.53.1.46-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.11-.22-.17-.47-.29z"/></svg>';

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html) n.innerHTML = html;
    return n;
  }

  /* ---------------- language ---------------- */
  var T = {
    en: {
      "wa.order": "Order on WhatsApp",
      "wa.short": "Order",
      "door.shein": "SHEIN Saudi Arabia",
      "brand": "Brillique",
      "brand.tag": "clothes on order · accessories in hand",
      "terms.head": "Three things to know",
      "term.1t": "Delivery takes 30 to 35 days",
      "term.1p": "Everything we order comes from SHEIN Saudi Arabia or SHEGLAM. You have it in 30 to 35 days.",
      "term.2t": "No exchange, no refund",
      "term.2p": "An ordered piece does not go back. Ask me about size, colour and fit before you order.",
      "term.3t": "Ask me before you order",
      "term.3p": "Not sure about a size or a colour? Message me on WhatsApp and I will answer.",
      "nav.how": "How it works",
      "nav.shop": "The shop",
      "nav.instant": "In hand today",
      "nav.elec": "Electronics",
      "nav.owner": "The owner",
      "hero.eyebrow": "Two shelves, one shop",
      "hero.sub": "the pink shop",
      "hero.lede": "Clothes and accessories. Some are here now and leave with you today. Some we order for you and they arrive in 30 to 35 days.",
      "hero.cta1": "Start an order",
      "hero.cta2": "Take something today",
      "pledge.1": "An order reaches you in 30 to 35 days",
      "pledge.2": "No exchange, no refund",
      "pledge.3": "Ask me anything, whenever",
      "strip.kicker": "In hand right now",
      "strip.title": "These are in the shop now",
      "strip.lede": "Pick one and it leaves with you the same day.",
      "strip.cta": "See what is in hand",
      "strip.count": "{n} pieces in hand right now",
      "band.1": "Order what you like",
      "band.2": "You choose",
      "band.3": "We bring it",
      "how.kicker": "01 — How it works",
      "how.title": "How to order",
      "how.lede": "The shop shows part of what we can get. If you find something on SHEIN Saudi Arabia or SHEGLAM, send it to us and we will get it for you.",
      "step.1t": "Open SHEIN Saudi Arabia or SHEGLAM",
      "step.1p": "Open the store that has what you want.",
      "step.2t": "Fill your cart",
      "step.2p": "Put what you want in the cart, in your size.",
      "step.3t": "Copy the cart",
      "step.3p": "Copy the cart link, or take a screenshot.",
      "step.4t": "Send it on WhatsApp",
      "step.4p": "We confirm the price, place the order, and it reaches you in 30 to 35 days.",
      "ask.t": "Or just ask",
      "ask.p": "Not sure of your size or a colour? Ask me before you order. On WhatsApp, from this site, from Instagram, or in the Facebook group.",
      "gate.btn": "I have my cart",
      "gate.note": "Now pick the store you ordered from.",
      "shop.kicker": "02 — The shop",
      "shop.title": "Everything, sorted.",
      "size.line": "Size is in the post. Ask me if you cannot find yours.",
      "shop.lede": "The shop has two kinds of pieces. Pieces that are here now leave with you today. Pieces we order from SHEIN Saudi Arabia or SHEGLAM arrive in 30 to 35 days. Each shelf is sorted by what the piece is.",
      "mode.all": "Everything",
      "mode.all.sub": "Both shelves together",
      "mode.instant": "In hand today",
      "mode.instant.sub": "Leaves with you the same day",
      "mode.order": "By order",
      "mode.order.sub": "30 to 35 days from SHEIN Saudi Arabia",
      "dept.all": "All",
      "dept.clothes": "Clothes",
      "dept.makeup": "Makeup",
      "dept.acc": "Accessories",
      "dept.elec": "Electronics",
      "sub.all": "All electronics",
      "sub.cam": "Cameras",
      "sub.other": "Other electronics",
      "shop.more": "Show more",
      "shop.moreN": "Show more ({n})",
      "shop.none": "Nothing on this shelf yet.",
      "shop.showing": "Showing {a} of {b}",
      "note.clothes": "Clothes are ordered from SHEIN Saudi Arabia and take 30 to 35 days. The size is in the post; if you cannot find yours, ask me.",
      "note.makeup": "Makeup comes from SHEGLAM. The shelf is small because there are only a few posts, and you can order anything from SHEGLAM.",
      "note.acc": "Accessories are here in the shop. The ones marked in hand leave with you today; the rest we order.",
      "note.elec": "Electronics is a new shelf. Cameras have their own spot, the rest sit beside them. Seen a gadget on SHEIN Saudi Arabia? Send it to me and I will tell you the price.",
      "note.all": "Everything the shop has posted. Pieces marked in hand leave with you today; the rest we order and they arrive in 30 to 35 days.",
      "owner.kicker": "04 — The owner",
      "owner.role": "Owner, Brillique",
      "owner.story.t": "Where the name came from",
      "owner.story.1": "The shop started with accessories. The name came from two words: <em>Bright</em> and <em>Chic</em>.",
      "owner.story.2": "Take the front of <em>Bright</em> and the back of <em>Chic</em>, and you get <bdi dir=\"ltr\"><span class=\"spell\">Bril<em>l</em>ique</span></bdi>. The L in the middle does not mean anything. It is there so the word sounds like a name, not a description.",
      "owner.story.3": "A bright, chic thing you can hold in your hand. That is the idea, whether it reaches you in a month or leaves with you today.",
      "owner.story.4": "Later I found the word already existed, printed on a medicine box. That one came first.",
      "foot.line": "Clothes on order, accessories in hand.",
      "badge.instant": "In hand",
      "price.tag": "Price",
      "tl.dress": "Dress",
      "tl.top": "Top",
      "tl.trousers": "Trousers",
      "tl.bag": "Bag",
      "tl.necklace": "Necklace",
      "tl.bracelet": "Bracelet",
      "tl.ring": "Ring",
      "tl.earrings": "Earrings",
      "tl.watch": "Watch",
      "tl.keychain": "Keyring",

      "grid.loading": "Getting the shelf ready…",
      "grid.empty": "Try another shelf.",
      "aria.ig": "Open this piece on Instagram",
      "aria.wa": "Order this on WhatsApp",
      "intro.skip": "Skip",
      "lang.next": "AR",
      "shopblk.kicker": "03 — The shop",
      "shopblk.t": "The shop",
      "shopblk.p": "Order on WhatsApp, or follow the shop.",
      "soc.wa": "WhatsApp",
      "soc.ig1": "Instagram, accessories",
      "soc.ig2": "Instagram, SHEIN",
      "soc.fb": "Facebook",
      "soc.tk": "TikTok",
    },
    ar: {
      "wa.order": "اطلبي من واتساب",
      "wa.short": "اطلبي",
      "door.shein": "شي ان السعودية",
      "brand": "بريليك",
      "brand.tag": "هدوم بالأوردر · إكسسوارات في إيدك",
      "terms.head": "تلات حاجات تعرفيها",
      "term.1t": "التوصيل ٣٠ لـ ٣٥ يوم",
      "term.1p": "كل حاجة بنطلبها بتيجي من شي ان السعودية أو SHEGLAM، وبتوصلك في ٣٠ لـ ٣٥ يوم.",
      "term.2t": "مفيش استبدال ولا استرجاع",
      "term.2p": "القطعة اللي بتتطلب مش بترجع. اسأليني عن المقاس واللون والقصّة قبل ما تطلبي.",
      "term.3t": "اسأليني قبل ما تطلبي",
      "term.3p": "مش متأكدة من مقاس أو لون؟ ابعتيني على واتساب وأنا أرد عليكي.",
      "nav.how": "إزاي بنشتغل",
      "nav.shop": "المتجر",
      "nav.instant": "متوفر النهاردة",
      "nav.elec": "إلكترونيات",
      "nav.owner": "صاحبة المتجر",
      "hero.eyebrow": "رفين في محل واحد",
      "hero.sub": "المحل اللي كله بمبي",
      "hero.lede": "هدوم وإكسسوارات. حاجات موجودة عندنا تخرجي بيها النهاردة، وحاجات بنطلبها لك وتوصلك في ٣٠ لـ ٣٥ يوم.",
      "hero.cta1": "ابدئي أوردر",
      "hero.cta2": "خدي حاجة معاكي النهاردة",
      "pledge.1": "الأوردر بيوصل في ٣٠ لـ ٣٥ يوم",
      "pledge.2": "مفيش استبدال ولا استرجاع",
      "pledge.3": "اسأليني عن أي حاجة، وقت ما تحبي",
      "strip.kicker": "في إيدينا دلوقتي",
      "strip.title": "دي حاجات موجودة عندنا دلوقتي",
      "strip.lede": "تختاري، وتخرجي بيها في نفس اليوم.",
      "strip.cta": "شوفي كل المتوفر",
      "strip.count": "{n} قطعة متوفرة دلوقتي",
      "band.1": "اطلبي اللي يعجبك",
      "band.2": "إنتي اللي تختاري",
      "band.3": "وإحنا بنجيب",
      "how.kicker": "٠١ — إزاي بنشتغل",
      "how.title": "إزاي تطلبي",
      "how.lede": "المتجر فيه جزء من اللي بنجيبه. لو لقيتي حاجة على شي ان السعودية أو SHEGLAM، ابعتيها لينا ونجيبها لك.",
      "step.1t": "افتحي شي ان السعودية أو SHEGLAM",
      "step.1p": "افتحي المتجر اللي فيه اللي عايزاه.",
      "step.2t": "املا العربية",
      "step.2p": "حطي اللي عايزاه في العربية، بمقاسك.",
      "step.3t": "كوبي العربية",
      "step.3p": "كوبي لينك العربية، أو خدي سكرين شوت.",
      "step.4t": "ابعتيها على واتساب",
      "step.4p": "بنأكد السعر، وبنطلبها، وبتوصلك في ٣٠ لـ ٣٥ يوم.",
      "ask.t": "أو اسأليني",
      "ask.p": "مش عارفة مقاسك أو لون؟ اسأليني قبل ما تطلبي. على واتساب، أو من الموقع، أو من إنستجرام، أو من جروب الفيسبوك.",
      "gate.btn": "عندي العربية",
      "gate.note": "دلوقتي اختاري المتجر اللي طلبتي منه.",
      "shop.kicker": "٠٢ — المتجر",
      "shop.title": "كل حاجة، مرتبة.",
      "size.line": "المقاس في البوست. اسأليني لو مش لاقياه.",
      "shop.lede": "المتجر فيه نوعين. حاجات موجودة عندنا، بتخرج معاكي النهاردة. وحاجات بنطلبها من شي ان السعودية أو SHEGLAM، بتوصل في ٣٠ لـ ٣٥ يوم. وكل رف متقسم حسب نوع الحاجة.",
      "mode.all": "كل حاجة",
      "mode.all.sub": "الرفين مع بعض",
      "mode.instant": "متوفر النهاردة",
      "mode.instant.sub": "بيخرج معاكي نفس اليوم",
      "mode.order": "بالأوردر",
      "mode.order.sub": "٣٠ لـ ٣٥ يوم من شي ان السعودية",
      "dept.all": "الكل",
      "dept.clothes": "هدوم",
      "dept.makeup": "ميكب",
      "dept.acc": "إكسسوارات",
      "dept.elec": "إلكترونيات",
      "sub.all": "كل الإلكترونيات",
      "sub.cam": "كاميرات",
      "sub.other": "إلكترونيات تانية",
      "shop.more": "شوفي أكتر",
      "shop.moreN": "شوفي أكتر ({n})",
      "shop.none": "مفيش حاجة على الرف ده لسه.",
      "shop.showing": "بتبين {a} من {b}",
      "note.clothes": "الهدوم بنطلبها من شي ان السعودية، وبتوصل في ٣٠ لـ ٣٥ يوم. المقاس مكتوب في البوست، ولو مش لاقياه اسأليني.",
      "note.makeup": "الميكب من SHEGLAM. الرف صغير لأن البوستات قليلة، وتقدري تطلبي أي حاجة من SHEGLAM.",
      "note.acc": "الإكسسوارات موجودة عندنا. اللي مكتوب عليه «متوفر» يخرج معاكي النهاردة، والباقي بنطلبه.",
      "note.elec": "الإلكترونيات رف جديد. الكاميرات لوحدها، والباقي جانبها. شفتي جهاز على شي ان السعودية؟ ابعتيهولي وأنا أقولك السعر.",
      "note.all": "كل اللي المتجر نشره. اللي مكتوب عليه «متوفر» يخرج معاكي النهاردة، والباقي بنطلبه وبيوصل في ٣٠ لـ ٣٥ يوم.",
      "owner.kicker": "٠٤ — صاحبة المتجر",
      "owner.role": "صاحبة بريليك",
      "owner.story.t": "الاسم جاي منين",
      "owner.story.1": "المتجر بدأ بالإكسسوارات. والاسم جه من كلمتين: <em>Bright</em> و <em>Chic</em>.",
      "owner.story.2": "خدي أول نص من <em>Bright</em> وآخر نص من <em>Chic</em>، يطلع <bdi dir=\"ltr\"><span class=\"spell\">Bril<em>l</em>ique</span></bdi>. حرف الـ L في النص مالوش معنى، هو بس عشان الكلمة تبقى اسم مش وصف.",
      "owner.story.3": "حاجة bright و chic تقدري تمسكيها في إيدك. دي الفكرة، سواء وصلتك في شهر أو خرجت معاكي النهاردة.",
      "owner.story.4": "بعدين عرفت إن الكلمة موجودة قبل كده، مطبوعة على علبة دوا. هي اللي سبقت.",
      "foot.line": "هدوم بالأوردر، وإكسسوارات في إيدك.",
      "badge.instant": "متوفر",
      "price.tag": "السعر",
      "tl.dress": "فستان",
      "tl.top": "توب",
      "tl.trousers": "بنطلون",
      "tl.bag": "شنطة",
      "tl.necklace": "عقد",
      "tl.bracelet": "إسورة",
      "tl.ring": "خاتم",
      "tl.earrings": "حلق",
      "tl.watch": "ساعة",
      "tl.keychain": "ميدالية",

      "grid.loading": "بنجهّز الرف…",
      "grid.empty": "جرّبي رف تاني.",
      "aria.ig": "افتحي القطعة على إنستجرام",
      "aria.wa": "اطلبيها على واتساب",
      "intro.skip": "عدّي",
      "lang.next": "EN",
      "shopblk.kicker": "٠٣ — المتجر",
      "shopblk.t": "المتجر",
      "shopblk.p": "اطلبي على واتساب، أو تابعي المتجر.",
      "soc.wa": "واتساب",
      "soc.ig1": "إنستجرام الإكسسوارات",
      "soc.ig2": "إنستجرام شي ان",
      "soc.fb": "فيسبوك",
      "soc.tk": "تيك توك",
    }
  };

  var lang = 'en';
  try { lang = localStorage.getItem('brillique-lang') || 'en'; } catch (e) {}
  try {
    var qm = /[?&]lang=(ar|en)\b/.exec(location.search);
    if (qm) lang = qm[1];
  } catch (e) {}
  if (lang !== 'ar') lang = 'en';

  function t(key) {
    var v = T[lang][key];
    return v === undefined ? (T.en[key] || key) : v;
  }
  /* wrap Latin runs so a full stop or bracket never jumps to the wrong end of a
     wrapped RTL line; punctuation stays outside the isolate */
  function bdi(s) {
    if (String(s).indexOf('<bdi') !== -1) return String(s);
    var latin = /[A-Za-z][A-Za-z0-9&.'\u2019\-]*/g;
    var parts = String(s).split(/(<[^>]*>|&[A-Za-z]+;|&#\d+;)/);
    for (var i = 0; i < parts.length; i++) {
      if (parts[i].charAt(0) === '<' || parts[i].charAt(0) === '&') continue;
      parts[i] = parts[i].replace(latin, function (m) { return '<bdi dir="ltr">' + m + '</bdi>'; });
    }
    return parts.join('');
  }
  function th(key) { return bdi(t(key)); }

  function fmt(key, map) {
    var s = t(key);
    Object.keys(map).forEach(function (k) { s = s.replace('{' + k + '}', map[k]); });
    return s;
  }

  function applyLang() {
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang === 'ar' ? 'ar' : 'en');
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) nodes[i].innerHTML = th(nodes[i].getAttribute('data-i18n'));
    var htmls = document.querySelectorAll('[data-i18n-html]');
    for (var j = 0; j < htmls.length; j++) htmls[j].innerHTML = bdi(t(htmls[j].getAttribute('data-i18n-html')));
    var lb = $('langLabel');
    if (lb) lb.textContent = t('lang.next');
    var skip = $('skip');
    if (skip) skip.textContent = t('intro.skip');
    paint(true);
  }

  var langBtn = $('langBtn');
  if (langBtn) langBtn.addEventListener('click', function () {
    var reduceLang = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function swapLang() {
      lang = lang === 'ar' ? 'en' : 'ar';
      try { localStorage.setItem('brillique-lang', lang); } catch (e) {}
      applyLang();
    }
    if (reduceLang) { swapLang(); return; }
    /* the words leave, the language changes, the words come back in the new face */
    var r = document.documentElement;
    r.classList.add('lang-fade');
    clearTimeout(langBtn._lf);
    langBtn._lf = setTimeout(function () {
      r.classList.add('lang-fade-swap');
      swapLang();
      clearTimeout(langBtn._lf2);
      langBtn._lf2 = setTimeout(function () {
        r.classList.remove('lang-fade-swap');
        r.classList.remove('lang-fade');
      }, 90);
    }, 175);
  });

  /* ---------------- theme ---------------- */
  var root = document.documentElement;
  try {
    var saved = localStorage.getItem('brillique-theme');
    if (saved) root.setAttribute('data-theme', saved);
  } catch (e) {}
  function syncThemeLabel() {
    var dark = root.getAttribute('data-theme') !== 'light';
    var b = $('themeBtn');
    if (b) b.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }
  var themeBtn = $('themeBtn');
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var dark = root.getAttribute('data-theme') !== 'light';
    var reduceTheme = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduceTheme) {
      root.classList.add('theme-anim');
      void root.offsetWidth;
      clearTimeout(themeBtn._ta);
      themeBtn._ta = setTimeout(function () { root.classList.remove('theme-anim'); }, 520);
    }
    if (!reduceTheme) {
      root.classList.add('theming');
      clearTimeout(themeBtn._th);
      themeBtn._th = setTimeout(function () { root.classList.remove('theming'); }, 480);
    }
    root.setAttribute('data-theme', dark ? 'light' : 'dark');
    try { localStorage.setItem('brillique-theme', dark ? 'light' : 'dark'); } catch (e) {}
    syncThemeLabel();
  });
  syncThemeLabel();

  /* ---------------- intro ---------------- */
  var intro = $('intro');
  function endIntro() {
    if (!intro || intro.classList.contains('done')) return;
    intro.classList.add('done');
    document.body.classList.add('intro-done');
    setTimeout(function () { if (intro && intro.parentNode) intro.parentNode.removeChild(intro); }, 300);
  }
  if (intro) {
    var seen = false;
    try { seen = sessionStorage.getItem('brillique-intro') === '1'; } catch (e) {}
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (seen || reduce) {
      intro.classList.add('done');
      document.body.classList.add('intro-done');
      if (intro.parentNode) intro.parentNode.removeChild(intro);
      intro = null;
    } else {
      try { sessionStorage.setItem('brillique-intro', '1'); } catch (e) {}
      intro.addEventListener('click', endIntro);
      var lastBeat = intro.querySelector('.intro-petal.c') || intro.querySelector('.intro-sub') || intro;
      lastBeat.addEventListener('animationend', endIntro);
      setTimeout(endIntro, 1400);
    }
  }

  /* ---------------- menu ---------------- */
  var burger = $('navBurger'), mmenu = $('mmenu');
  function openMenu(open) {
    if (!mmenu) return;
    mmenu.classList.toggle('open', open);
    mmenu.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (burger) burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.classList.toggle('menu-open', open);
  }
  if (burger) burger.addEventListener('click', function () { openMenu(!mmenu.classList.contains('open')); });
  if (mmenu) {
    mmenu.addEventListener('click', function (e) {
      var t2 = e.target;
      if (t2.closest('[data-close]') || t2.closest('a')) openMenu(false);
    });
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') openMenu(false); });

  /* ---------------- progress ---------------- */
  var bar = $('progressBar');
  var spyLinks = [].slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
  var spySecs = spyLinks.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function spy() {
    var y = window.scrollY + (window.innerHeight * 0.35);
    var best = -1;
    for (var i = 0; i < spySecs.length; i++) {
      var s = spySecs[i]; if (!s) continue;
      if (s.offsetTop <= y) best = i;
    }
    for (var j = 0; j < spyLinks.length; j++) spyLinks[j].classList.toggle('is-on', j === best);
  }
  function onScroll() {
    var nv = document.getElementById('nav');
    if (nv) nv.classList.toggle('small', window.scrollY > 40);
    if (bar) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var p = h > 0 ? (window.scrollY / h) : 0;
      bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, p)) + ')';
    }
    spy();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- reveal ---------------- */
  function reveal() {
    var nodes = document.querySelectorAll('[data-reveal]');
    function show(el) { if (el && !el.classList.contains('in')) el.classList.add('in'); }
    if (reducedMotionOnLoad || !canObserveMotion) {
      for (var i = 0; i < nodes.length; i++) show(nodes[i]);
      return;
    }
    function showVisible() {
      for (var i = 0; i < nodes.length; i++) {
        var r = nodes[i].getBoundingClientRect();
        if (r.top < window.innerHeight + 120 && r.bottom > -120) show(nodes[i]);
      }
    }
    if (!('IntersectionObserver' in window)) {
      for (var i = 0; i < nodes.length; i++) show(nodes[i]);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { show(en.target); io.unobserve(en.target); }
      });
    }, { rootMargin: '120px' });
    for (var j = 0; j < nodes.length; j++) io.observe(nodes[j]);
    /* Scroll and resize checks reveal any section that enters the viewport. */
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { ticking = false; showVisible(); });
    }, { passive: true });
    window.addEventListener('resize', showVisible);
    showVisible();
  }

  /* Cards wait for their own turn in the viewport, like the YEN section reveals. */
  var cardObserver = null;
  function observeMotionCard(card) {
    if (!card || card.classList.contains('motion-in')) return;
    if (reducedMotionOnLoad || !canObserveMotion) {
      card.classList.add('motion-in');
      return;
    }
    if (!cardObserver) {
      try {
        cardObserver = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('motion-in');
            cardObserver.unobserve(entry.target);
          });
        }, { rootMargin: '90px 0px', threshold: 0.08 });
      } catch (e) {
        revealAll();
        card.classList.add('motion-in');
        return;
      }
    }
    cardObserver.observe(card);
  }
  function observeMotionCards(root) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll('.grid .card,.strip-rail .strip-card').forEach(observeMotionCard);
  }

  /* Product and strip photos fade in only after the browser can decode them. */
  function softenImage(image) {
    if (!image || image.__brilliqueSoftImage) return;
    image.__brilliqueSoftImage = true;
    image.classList.add('soft-image');
    var done = false;
    function revealImage() {
      if (done) return;
      done = true;
      function showImage() { requestAnimationFrame(function () { image.classList.add('soft-image-in'); }); }
      if (typeof image.decode === 'function') {
        try {
          var decoded = image.decode();
          if (decoded && typeof decoded.then === 'function') { decoded.then(showImage, showImage); return; }
        } catch (e) {}
      }
      showImage();
    }
    image.addEventListener('load', revealImage, { once: true });
    image.addEventListener('error', revealImage, { once: true });
    if ((image.currentSrc || image.getAttribute('src') || image.getAttribute('srcset')) && image.complete) revealImage();
  }
  function softenExistingImages(root) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll('.card img,.strip-card img,.owner-photo img').forEach(softenImage);
  }

  /* ---------------- petals ---------------- */
  function petals() {
    var cv = $('petals');
    if (!cv) return;
    var ctx = cv.getContext('2d');
    var img = new Image();
    img.src = 'rose.png';
    var W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var items = [];
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var avoid = [], avoidAt = 0;

    function size() {
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = Math.floor(W * dpr);
      cv.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function make(n) {
      items = [];
      for (var i = 0; i < n; i++) {
        items.push({
          x: Math.random() * W, y: Math.random() * H,
          s: 36 + Math.random() * 40,
          vy: 14 + Math.random() * 26,
          vx: -10 + Math.random() * 20,
          rot: Math.random() * Math.PI * 2,
          vr: (-.5 + Math.random() * 1),
          sway: Math.random() * Math.PI * 2,
          a: .55 + Math.random() * .3,
          af: 1
        });
      }
    }
    function measure() {
      avoid = [];
      var nodes = document.querySelectorAll('h1,h2,h3,h4,p,li,.btn,button,.eyebrow,.num,.lede,.chip,.mode');
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        if (n.closest && n.closest('.card')) continue;
        var r = n.getBoundingClientRect();
        if (r.width < 4 || r.height < 4) continue;
        if (r.bottom < -60 || r.top > window.innerHeight + 60) continue;
        avoid.push(r);
      }
      avoidAt = performance.now();
    }
    function blocked(x, y, s) {
      var m = s * 0.5 + 16;
      for (var i = 0; i < avoid.length; i++) {
        var r = avoid[i];
        if (r.top - m > y || r.bottom + m < y) continue;
        if (r.left - m > x || r.right + m < x) continue;
        return true;
      }
      return false;
    }
    size(); make(window.innerWidth < 700 ? 8 : 13); measure();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ measure(); });
    window.addEventListener('resize', function () { size(); make(items.length); measure(); });
    window.addEventListener('scroll', function () {
      if (performance.now() - avoidAt > 150) measure();
    }, { passive: true });

    var last = performance.now();
    function frame(now) {
      var dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < items.length; i++) {
        var p = items[i];
        p.sway += dt * 1.3;
        p.x += (p.vx + Math.sin(p.sway) * 16) * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        if (p.y > H + 50) { p.y = -50; p.x = Math.random() * W; }
        if (p.x < -60) p.x = W + 50;
        if (p.x > W + 60) p.x = -50;
        if (!img.complete || !img.naturalWidth) continue;
        if (now - avoidAt > 900) measure();
        var tgt = blocked(p.x, p.y, p.s) ? 0 : 1;
        p.af += (tgt - p.af) * Math.min(1, dt * 9);
        if (p.af < 0.02) continue;
        ctx.save();
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = p.a * p.af;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.drawImage(img, -p.s / 2, -p.s / 2, p.s, p.s);
        ctx.restore();
      }
      requestAnimationFrame(frame);
    }
    if (!reduce) requestAnimationFrame(frame);
  }

  /* ---------------- shop ---------------- */
  var mode = 'all', dept = 'all', sub = 'all';
  var BATCH = 24, shown = 0, current = [];

  function inMode(p) {
    if (mode === 'instant') return p.sec === 'acc';
    if (mode === 'order') return p.sec !== 'acc';
    return true;
  }
  function inDept(p) {
    if (dept === 'all') return true;
    if (dept === 'electronics') return p.d === 'electronics' || p.d === 'cameras';
    return p.d === dept;
  }
  function inSub(p) {
    if (dept !== 'electronics' || sub === 'all') return true;
    return p.d === sub;
  }
  function byDate(a, b) {
    return String(b.date || '').localeCompare(String(a.date || ''));
  }
  function filtered() {
    var out = PIECES.filter(function (p) { return inMode(p) && inDept(p) && inSub(p); });
    if (dept === 'all' && sub === 'all') {
      out.sort(byDate);
    } else {
      out.sort(function (a, b) {
        var ai = a.sec === 'acc' ? 0 : 1, bi = b.sec === 'acc' ? 0 : 1;
        if (ai !== bi) return ai - bi;
        return byDate(a, b);
      });
    }
    return out;
  }

  function cardEl(p) {
    var c = el('div', 'card');
    var hit = el('a', 'card-hit');
    hit.href = p.url; hit.target = '_blank'; hit.rel = 'noopener';
    hit.setAttribute('aria-label', t('aria.ig'));
    if (p.img) {
      var im = el('img');
      softenImage(im);
      im.alt = p.t || ''; im.loading = 'lazy'; im.decoding = 'async'; im.src = p.img;
      hit.appendChild(im);
    } else {
      var ph = el('div', 'ph');
      ph.setAttribute('role', 'img');
      ph.setAttribute('aria-label', p.t || 'Brillique');
      ph.setAttribute('data-c', p.sp[0]);
      ph.setAttribute('data-t', p.sp[1]);
      hit.appendChild(ph);
      watchPh(ph);
    }
    var acts = el('div', 'card-acts');
    var a1 = el('a', 'card-act', IG_ICON);
    a1.href = p.url; a1.target = '_blank'; a1.rel = 'noopener'; a1.setAttribute('aria-label', t('aria.ig'));
    var a2 = el('a', 'card-act wa', WA_ICON);
    a2.href = WA; a2.target = '_blank'; a2.rel = 'noopener'; a2.setAttribute('aria-label', t('aria.wa'));
    acts.appendChild(a1); acts.appendChild(a2);
    c.appendChild(hit); c.appendChild(acts);
    if (p.sec === 'acc') {
      var b = el('span', 'badge', t('badge.instant'));
      c.appendChild(b);
    }
    if (p.tl) {
      var tl = el('span', 'tlabel');
      tl.setAttribute('data-tl', p.tl);
      tl.textContent = t('tl.' + p.tl);
      c.appendChild(tl);
    }
    if (p.pr) {
      var pr = el('span', 'price');
      pr.setAttribute('data-v', p.pr);
      pr.textContent = t('price.tag') + ' ' + p.pr;
      c.appendChild(pr);
    }
    return c;
  }

  function renderGrid(reset) {
    var host = $('grid');
    if (!host) return;
    var lm = document.getElementById('gridLoad');
    if (lm && lm.parentNode) lm.parentNode.removeChild(lm);
    if (reset) {
      if (cardObserver) cardObserver.disconnect();
      host.innerHTML = ''; shown = 0;
    }
    var to = Math.min(shown + BATCH, current.length);
    var frag = document.createDocumentFragment();
    for (var i = shown; i < to; i++) {
      var c = cardEl(current[i]);
      c.style.setProperty('--motion-delay', Math.min(300, (i - shown) * 18) + 'ms');
      frag.appendChild(c);
    }
    host.appendChild(frag);
    observeMotionCards(document);
    shown = to;
    if (!current.length) {
      var em = el('div', 'grid-msg empty');
      var ep = el('p');
      ep.textContent = t('grid.empty');
      em.appendChild(ep);
      host.appendChild(em);
    }
    var more = $('moreBtn');
    if (more) {
      var left = current.length - to;
      more.hidden = left <= 0;
      more.textContent = left > 0 ? fmt('shop.moreN', { n: left }) : t('shop.more');
    }
    var note = $('shopNote');
    if (note) {
      if (!current.length) { note.innerHTML = bdi(t('shop.none')); }
      else { note.innerHTML = bdi(t('note.' + ({ all: 'all', clothes: 'clothes', makeup: 'makeup', accessories: 'acc', electronics: 'elec' }[dept] || 'all'))) + ' <span class="muted">' + fmt('shop.showing', { a: shown, b: current.length }) + '</span>'; }
    }
  }

  function counts() {
    var base = PIECES.filter(function (p) { return inMode(p); });
    var c = { all: base.length, clothes: 0, makeup: 0, accessories: 0, electronics: 0 };
    base.forEach(function (p) {
      if (p.d === 'cameras' || p.d === 'electronics') c.electronics++;
      else if (c[p.d] !== undefined) c[p.d]++;
    });
    var modes = { all: PIECES.length, instant: 0, order: 0 };
    PIECES.forEach(function (p) { if (p.sec === 'acc') modes.instant++; else modes.order++; });
    document.querySelectorAll('[data-count]').forEach(function (n) { n.textContent = modes[n.getAttribute('data-count')] || 0; });
    document.querySelectorAll('[data-count-dept]').forEach(function (n) {
      n.textContent = c[n.getAttribute('data-count-dept')] || 0;
    });
  }

  /* the shelf header and the first cards move when the shelf changes */
  var reduceMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function shelfMotion() {
    if (reduceMotion && reduceMotion.matches) return;
    var nodes = [];
    document.querySelectorAll('.depts .chip').forEach(function (n) { nodes.push(n); });
    var sd = $('subDepts');
    if (sd && !sd.hidden) { sd.querySelectorAll('.chip').forEach(function (n) { nodes.push(n); }); }
    var note = $('shopNote');
    if (note) nodes.push(note);
    var cards = document.querySelectorAll('#grid .card');
    for (var c = 0; c < cards.length && c < 12; c++) nodes.push(cards[c]);
    nodes.forEach(function (n) { n.classList.remove('is-anim'); });
    void document.body.offsetWidth;
    nodes.forEach(function (n, i) { n.style.setProperty('--i', i); n.classList.add('is-anim'); });
  }

  function refreshCardWords() {
    var cards = document.querySelectorAll('#grid .card');
    for (var i = 0; i < cards.length; i++) {
      var b = cards[i].querySelector('.badge');
      if (b) b.textContent = t('badge.instant');
      var pr = cards[i].querySelector('.price');
      if (pr) pr.textContent = t('price.tag') + ' ' + pr.getAttribute('data-v');
      var tl = cards[i].querySelector('.tlabel');
      if (tl) tl.textContent = t('tl.' + tl.getAttribute('data-tl'));
    }
  }

  function paint(keepGrid) {
    counts();
    current = filtered();
    if (keepGrid && document.querySelectorAll('#grid .card').length) refreshCardWords();
    else renderGrid(true);
    var stripCount = $('stripCount');
    if (stripCount) {
      var inst = PIECES.filter(function (p) { return p.sec === 'acc'; }).length;
      stripCount.textContent = fmt('strip.count', { n: inst });
    }
    document.querySelectorAll('[data-mode]').forEach(function (b) {
      var on = b.getAttribute('data-mode') === mode;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    document.querySelectorAll('[data-dept]').forEach(function (b) {
      b.classList.toggle('is-on', b.getAttribute('data-dept') === dept);
    });
    document.querySelectorAll('[data-sub]').forEach(function (b) {
      b.classList.toggle('is-on', b.getAttribute('data-sub') === sub);
    });
    var sd = $('subDepts');
    if (sd) sd.hidden = dept !== 'electronics';
    writeShelf();
    shelfMotion();
  }

  /* the shelf lives in the URL, so a shared link opens on the same shelf and Back works */
  var shelfFirst = true;
  function shelfHash() {
    if (mode === 'all' && dept === 'all' && sub === 'all') return '';
    return '#s=' + (mode !== 'all' ? mode + ':' : '') + dept + (sub !== 'all' ? '.' + sub : '');
  }
  function writeShelf() {
    var h = shelfHash(), cur = location.hash || '';
    if (h === cur) { shelfFirst = false; return; }
    if (h === '' && cur.indexOf('#s=') !== 0) { shelfFirst = false; return; }
    try {
      var url = location.pathname + location.search + h;
      if (shelfFirst) history.replaceState(null, '', url); else history.pushState(null, '', url);
    } catch (e) {}
    shelfFirst = false;
  }
  function readShelf() {
    var m = /^#s=(?:([a-z]+):)?([a-z]+)(?:\.([a-z]+))?$/.exec(location.hash || '');
    if (!m) return false;
    if (m[1] === 'instant' || m[1] === 'order') mode = m[1]; else mode = 'all';
    dept = m[2] || 'all';
    sub = m[3] || 'all';
    return true;
  }
  window.addEventListener('popstate', function () { shelfFirst = true; if (readShelf()) paint(); });

  function wireShop() {
    document.querySelectorAll('[data-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        mode = b.getAttribute('data-mode');
        if (mode !== 'all' && dept === 'makeup' && mode === 'instant') { dept = 'all'; sub = 'all'; }
        paint();
      });
    });
    document.querySelectorAll('[data-dept]').forEach(function (b) {
      b.addEventListener('click', function () {
        dept = b.getAttribute('data-dept');
        sub = 'all';
        paint();
      });
    });
    document.querySelectorAll('[data-sub]').forEach(function (b) {
      b.addEventListener('click', function () {
        /* a sub-chip always means a sub-shelf of Electronics, wherever it is tapped */
        dept = 'electronics';
        sub = b.getAttribute('data-sub');
        paint();
      });
    });
    var more = $('moreBtn');
    if (more) more.addEventListener('click', function () { renderGrid(false); });

    document.querySelectorAll('[data-shop-tab]').forEach(function (a) {
      a.addEventListener('click', function () {
        var tab = a.getAttribute('data-shop-tab');
        mode = tab === 'instant' ? 'instant' : (tab === 'order' ? 'order' : 'all');
        dept = 'all'; sub = 'all';
        paint();
      });
    });
    document.querySelectorAll('[data-shop-dept]').forEach(function (a) {
      a.addEventListener('click', function () {
        mode = 'all'; dept = a.getAttribute('data-shop-dept'); sub = 'all';
        paint();
      });
    });
  }

  /* ---------------- instant strip ---------------- */
  function strip() {
    var rail = $('stripRail');
    if (!rail) return;
    var inst = PIECES.filter(function (p) { return p.sec === 'acc'; }).slice(0, 14);
    inst.forEach(function (p, i) {
      var c = el('a', 'strip-card');
      c.href = p.url; c.target = '_blank'; c.rel = 'noopener';
      c.setAttribute('aria-label', t('aria.ig'));
      if (p.img) {
        var im2 = el('img');
        softenImage(im2);
        im2.alt = p.t || ''; im2.loading = 'lazy'; im2.decoding = 'async'; im2.src = p.img;
        c.appendChild(im2);
      } else {
        var ph = el('div', 'ph');
        ph.setAttribute('role', 'img');
        ph.setAttribute('aria-label', p.t || 'Brillique');
        ph.setAttribute('data-c', p.sp[0]);
        ph.setAttribute('data-t', p.sp[1]);
        c.appendChild(ph);
        watchPh(ph);
      }
      c.style.setProperty('--motion-delay', Math.min(320, i * 42) + 'ms');
      rail.appendChild(c);
    });
    observeMotionCards(rail);
  }

  /* ---------------- gate ---------------- */
  function gate() {
    var btn = $('gateBtn');
    var doors = document.querySelector('.gate-doors');
    if (!btn || !doors) return;
    btn.addEventListener('click', function () {
      var open = doors.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }


  /* ---------------- the floating order button steps out of the way ------------- */
  function fabGuard() {
    var fab = document.querySelector('.fab');
    if (!fab) return;
    var off = false;
    var risky = 'p,li,a,button,h1,h2,h3,img,svg,.chip,.card,.mode,.term,.step,.strip-card,.contact-row a,.depts,.subdepts,.terms-grid';
    function check() {
      var r = fab.getBoundingClientRect();
      var els = document.elementsFromPoint(r.left + r.width / 2, r.top + r.height / 2) || [];
      var over = els.some(function (e) {
        if (e === fab || fab.contains(e)) return false;
        return !!(e.closest && e.closest(risky));
      });
      if (over !== off) { off = over; fab.classList.toggle('fab--off', off); }
    }
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    setTimeout(check, 400);
    check();
  }

  /* ---------------- boot ---------------- */
  document.addEventListener('DOMContentLoaded', function () {});
  softenExistingImages(document);
  petals();
  reveal();
  strip();
  readShelf();
  wireShop();
  gate();
  applyLang();
  fabGuard();
})();
