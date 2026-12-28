(function () {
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

  var IG_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.4" y="3.4" width="17.2" height="17.2" rx="5"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.1" cy="6.9" r="1.1" class="fill"/></svg>';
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
      'wa.order': 'Order on WhatsApp', 'wa.short': 'Order',
      'door.shein': 'SHEIN Saudi Arabia',
      'brand': 'Brillique',
      'brand.tag': 'clothes on order · accessories in hand',
      'terms.head': 'The three rules',
      'term.1t': 'Delivery in 30 to 35 days',
      'term.1p': 'Everything on order is placed with SHEIN Saudi Arabia or SHEGLAM and reaches you in 30 to 35 days.',
      'term.2t': 'No exchange, no refund',
      'term.2p': 'Once a piece is ordered it is yours. Ask about size, colour and fit before it goes in.',
      'term.3t': 'Ask me anything, anytime',
      'term.3p': 'Sizes, colours, whether something suits you. Message the shop on WhatsApp and you get an answer.',
      'nav.how': 'How it works', 'nav.shop': 'The shop', 'nav.instant': 'In hand today',
      'nav.elec': 'Electronics', 'nav.owner': 'The owner',
      'hero.eyebrow': 'Two shelves, one shop', 'hero.sub': 'the pink shop',
      'hero.lede': 'Clothes that arrive in a month. Accessories you can hold today. You send the cart, we bring it home.',
      'hero.cta1': 'Start an order', 'hero.cta2': 'Take something today',
      'pledge.1': 'Ordered pieces arrive in 30 to 35 days',
      'pledge.2': 'No exchange, no refund',
      'pledge.3': 'Ask me anything, anytime',
      'strip.kicker': 'In hand right now',
      'strip.title': 'You do not have to wait a month for everything.',
      'strip.lede': 'These are already here, in the shop. Pick one today and it leaves with you today.',
      'strip.cta': 'See everything in hand',
      'strip.count': '{n} pieces in hand right now',
      'band.1': 'Order anything', 'band.2': 'Your cart, your choice', 'band.3': 'We handle the rest',
      'how.kicker': '01 — How it works',
      'how.title': 'Order anything<br>you want.',
      'how.lede': 'The catalogue here is only a taste. If you find something else on SHEIN Saudi Arabia or SHEGLAM, that works too. The shop is not limited to what is posted.',
      'step.1t': 'Open SHEIN Saudi Arabia or SHEGLAM',
      'step.1p': 'Pick whichever store has what you want.',
      'step.2t': 'Fill your cart', 'step.2p': 'Anything you like, in your size. Nothing is off limits.',
      'step.3t': 'Copy the cart', 'step.3p': 'Copy the cart link, or screenshot the cart. Whichever is easier.',
      'step.4t': 'Send it on WhatsApp', 'step.4p': 'We confirm the price, order it, and it reaches you in 30 to 35 days.',
      'ask.t': 'Or just ask',
      'ask.p': 'Not sure about a size, a colour, or whether a piece suits you? Ask me. You can message me on WhatsApp, from this site, from the Instagram pages, or in the Facebook group. Ask about anything at all, even if you have not decided yet.',
      'gate.btn': 'I have my cart', 'gate.note': 'Then pick the store you ordered from.',
      'shop.kicker': '02 — The shop',
      'shop.title': 'Everything, sorted.',
      'shop.lede': 'Two ways to buy: pieces already here that leave with you today, and pieces ordered from SHEIN Saudi Arabia or SHEGLAM that arrive in a month. Inside each, the shelves are split by what the thing actually is.',
      'mode.all': 'Everything', 'mode.all.sub': 'Both shelves together',
      'mode.instant': 'In hand today', 'mode.instant.sub': 'Leaves with you the same day',
      'mode.order': 'By order', 'mode.order.sub': '30 to 35 days from SHEIN Saudi Arabia',
      'dept.all': 'All', 'dept.clothes': 'Clothes', 'dept.makeup': 'Makeup',
      'dept.acc': 'Accessories', 'dept.elec': 'Electronics',
      'sub.all': 'All electronics', 'sub.cam': 'Cameras', 'sub.other': 'Other electronics',
      'shop.more': 'Show more',
      'shop.moreN': 'Show more ({n})',
      'shop.none': 'Nothing on this shelf yet.',
      'shop.showing': 'Showing {a} of {b}',
      'note.clothes': 'Clothes come from SHEIN Saudi Arabia and arrive in 30 to 35 days. Sizes are in the post; if you cannot find yours, ask me and I will check.',
      'note.makeup': 'The makeup shelf is small because the feed only has a few SHEGLAM posts. Anything from SHEGLAM can still be ordered the same way, posted here or not.',
      'note.acc': 'Accessories are the heart of the shop. The ones marked in hand leave with you today; the rest are ordered like everything else.',
      'note.elec': 'Electronics is a new shelf: cameras in their own place, everything else beside them. Ask me about any camera or gadget you see on SHEIN Saudi Arabia and I will price it for you.',
      'note.all': 'Everything the shop has posted, in one place. Pieces marked in hand leave with you today; the rest are ordered and arrive in 30 to 35 days.',
      'owner.kicker': '03 — The owner',
      'owner.role': 'Owner, Brillique',
      'owner.story.t': 'Where the name came from',
      'owner.story.1': 'The shop began with accessories, and with two words that would not sit still: <em>Bright</em> and <em>Chic</em>.',
      'owner.story.2': 'Take the first half of one, the last half of the other, and they lock together: <bdi dir="ltr"><span class="spell">Bril<em>l</em>ique</span></bdi>. The L in the middle is not there to mean anything. It is there for the sound of it, the small turn that makes the word feel like a name instead of a description.',
      'owner.story.3': 'A bright, chic thing you can hold. That is still the whole idea, whether it arrives in a month or leaves with you today.',
      'owner.story.4': 'Later she found out the word already existed, printed on a medicine box. She had it first.',
      'foot.line': 'Clothes on order, accessories in hand.',
      'badge.instant': 'In hand',
      'aria.ig': 'Open this piece on Instagram',
      'aria.wa': 'Order this on WhatsApp',
      'intro.skip': 'Skip',
      'lang.next': 'AR'
    },
    ar: {
      'wa.order': 'اطلبي على واتساب', 'wa.short': 'اطلبي',
      'door.shein': 'شي ان السعودية',
      'brand': 'بريليك',
      'brand.tag': 'هدوم بالأوردر · إكسسوارز في إيدك',
      'terms.head': 'الشروط التلاتة',
      'term.1t': 'التوصيل في ٣٠ لـ ٣٥ يوم',
      'term.1p': 'كل حاجة بالأوردر بتتطلب من شي ان السعودية أو SHEGLAM وبتوصلك في ٣٠ لـ ٣٥ يوم.',
      'term.2t': 'مفيش استبدال ولا استرجاع',
      'term.2p': 'القطعة اللي بتتطلب بتبقى ليكي. اسألي عن المقاس واللون قبل ما تطلب.',
      'term.3t': 'اسأليني أي وقت',
      'term.3p': 'مقاسات، ألوان، حاجة تناسبك ولا لأ. ابعتيلنا على واتساب وهتلاقي رد.',
      'nav.how': 'إزاي بنشتغل', 'nav.shop': 'المتجر', 'nav.instant': 'متوفر النهاردة',
      'nav.elec': 'إلكترونيات', 'nav.owner': 'صاحبة المتجر',
      'hero.eyebrow': 'رفين، متجر واحد', 'hero.sub': 'المحل اللي كله بمبي',
      'hero.lede': 'هدوم بتوصلك في شهر، وإكسسوارز في إيدك النهاردة. إنت بتحطي الأوردر وإحنا بنجيبه لحد بابك.',
      'hero.cta1': 'ابدئي أوردر', 'hero.cta2': 'خدي حاجة النهاردة',
      'pledge.1': 'الطلب بيوصل في ٣٠ لـ ٣٥ يوم',
      'pledge.2': 'مفيش استبدال ولا استرجاع',
      'pledge.3': 'اسأليني عن أي حاجة، في أي وقت',
      'strip.kicker': 'موجود في إيدينا دلوقتي',
      'strip.title': 'مش كل حاجة لازم تستنيها شهر.',
      'strip.lede': 'الحاجات دي موجودة عندنا في المتجر. تختاري اللي يعجبك، وتخرج معاكي النهاردة.',
      'strip.cta': 'شوفي كل المتوفر',
      'strip.count': '{n} قطعة متوفرة دلوقتي',
      'band.1': 'اطلبي أي حاجة', 'band.2': 'عربيتك، اختيارك', 'band.3': 'وإحنا الباقي',
      'how.kicker': '٠١ — إزاي بنشتغل',
      'how.title': 'اطلبي أي حاجة<br>إنتي عايزاها.',
      'how.lede': 'اللي هنا مجرد عينة. لو لقيتي حاجة تانية على شي ان السعودية أو SHEGLAM، ينفع برضه. المتجر مش محدود باللي اتنشر.',
      'step.1t': 'افتحي شي ان السعودية أو SHEGLAM',
      'step.1p': 'اختاري المتجر اللي فيه اللي عايزاه.',
      'step.2t': 'املا العربية', 'step.2p': 'أي حاجة تعجبك، بمقاسك. مفيش حاجة ممنوعة.',
      'step.3t': 'كوبي العربية', 'step.3p': 'كوبي لينك العربية، أو سكرين شوت. اللي أسهل عليكي.',
      'step.4t': 'ابعتيها على واتساب', 'step.4p': 'بنأكد السعر، بنطلبها، وبتوصلك في ٣٠ لـ ٣٥ يوم.',
      'ask.t': 'أو اسأليني',
      'ask.p': 'مش متأكدة من مقاس، أو لون، أو حاجة تناسبك؟ اسأليني. تقدري تكلميني على واتساب، من الموقع ده، من صفحات الإنستجرام، أو في جروب الفيسبوك. اسألي عن أي حاجة، حتى لو لسه مش قررتي.',
      'gate.btn': 'عندي العربية', 'gate.note': 'بعد كده اختاري المتجر اللي طلبتي منه.',
      'shop.kicker': '٠٢ — المتجر',
      'shop.title': 'كل حاجة، مرتبة.',
      'shop.lede': 'طريقتين للشراء: حاجات موجودة عندنا وتخرج معاكي النهاردة، وحاجات بنطلبها من شي ان السعودية أو SHEGLAM وتوصل في شهر. وجوه كل رف، الحاجات مقسومة حسب نوعها.',
      'mode.all': 'كل حاجة', 'mode.all.sub': 'الرفين مع بعض',
      'mode.instant': 'متوفر النهاردة', 'mode.instant.sub': 'بيخرج معاكي نفس اليوم',
      'mode.order': 'بالأوردر', 'mode.order.sub': '٣٠ لـ ٣٥ يوم من شي ان السعودية',
      'dept.all': 'الكل', 'dept.clothes': 'هدوم', 'dept.makeup': 'ميكب',
      'dept.acc': 'إكسسوارز', 'dept.elec': 'إلكترونيات',
      'sub.all': 'كل الإلكترونيات', 'sub.cam': 'كاميرات', 'sub.other': 'إلكترونيات تانية',
      'shop.more': 'شوفي أكتر',
      'shop.moreN': 'شوفي أكتر ({n})',
      'shop.none': 'مفيش حاجة على الرف ده لسه.',
      'shop.showing': 'بتبين {a} من {b}',
      'note.clothes': 'الهدوم من شي ان السعودية وبتوصل في ٣٠ لـ ٣٥ يوم. المقاسات مكتوبة في البوست؛ لو مقاسك مش موجود، اسأليني وأنا أتأكد.',
      'note.makeup': 'رف الميكب صغير لأن الفيد فيه بوستات SHEGLAM قليلة. أي حاجة من SHEGLAM ينفع تتعمل بالأوردر زي أي حاجة، اتنشرت هنا أو لأ.',
      'note.acc': 'الإكسسوارز قلب المتجر. اللي مكتوب عليه «متوفر» بيخرج معاكي النهاردة، والباقي بيتطلب زي أي حاجة.',
      'note.elec': 'الإلكترونيات رف جديد: الكاميرات في مكان لوحدها، والباقي جانبها. اسأليني عن أي كاميرا أو جهاز تشوفيه على شي ان السعودية وأنا أقولك سعره.',
      'note.all': 'كل اللي المتجر نشره، في مكان واحد. اللي مكتوب عليه «متوفر» بيخرج معاكي النهاردة، والباقي بيتطلب وبيوصل في ٣٠ لـ ٣٥ يوم.',
      'owner.kicker': '٠٣ — صاحبة المتجر',
      'owner.role': 'صاحبة بريليك',
      'owner.story.t': 'الاسم جاي منين',
      'owner.story.1': 'المتجر بدأ بالإكسسوارز، وبكلمتين مش عارفين يقعدوا في مكانهم: <em>Bright</em> و <em>Chic</em>.',
      'owner.story.2': 'خدي أول نص من واحدة، وآخر نص من التانية، وهتلاقيهم قفلوا على بعض: <bdi dir="ltr"><span class="spell">Bril<em>l</em>ique</span></bdi>. الـ L اللي في النص مش معناها حاجة. هي بس عشان نغمة الكلمة، اللفة الصغيرة اللي بتخلي الكلمة اسم، مش وصف.',
      'owner.story.3': 'حاجة bright و chic تقدري تمسكيها في إيدك. ودي الفكرة كلها، سواء وصلتك في شهر أو خرجت معاكي النهاردة.',
      'owner.story.4': 'بعدين عرفت إن الكلمة موجودة أصلا، مطبوعة على علبة دوا. هي اللي سبقت.',
      'foot.line': 'هدوم بالأوردر، وإكسسوارز في إيدك.',
      'badge.instant': 'متوفر',
      'aria.ig': 'افتحي القطعة على إنستجرام',
      'aria.wa': 'اطلبيها على واتساب',
      'intro.skip': 'تخطي',
      'lang.next': 'EN'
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
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) nodes[i].innerHTML = th(nodes[i].getAttribute('data-i18n'));
    var htmls = document.querySelectorAll('[data-i18n-html]');
    for (var j = 0; j < htmls.length; j++) htmls[j].innerHTML = bdi(t(htmls[j].getAttribute('data-i18n-html')));
    var lb = $('langLabel');
    if (lb) lb.textContent = t('lang.next');
    var skip = $('skip');
    if (skip) skip.textContent = t('intro.skip');
    paint();
  }

  var langBtn = $('langBtn');
  if (langBtn) langBtn.addEventListener('click', function () {
    lang = lang === 'ar' ? 'en' : 'ar';
    try { localStorage.setItem('brillique-lang', lang); } catch (e) {}
    applyLang();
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
    setTimeout(function () { if (intro && intro.parentNode) intro.parentNode.removeChild(intro); }, 900);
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
      setTimeout(endIntro, 1600);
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
    if (!('IntersectionObserver' in window)) {
      for (var i = 0; i < nodes.length; i++) nodes[i].classList.add('in');
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '90px' });
    for (var j = 0; j < nodes.length; j++) io.observe(nodes[j]);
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
      im.src = p.img; im.alt = p.t || ''; im.loading = 'lazy'; im.decoding = 'async';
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
    return c;
  }

  function renderGrid(reset) {
    var host = $('grid');
    if (!host) return;
    if (reset) { host.innerHTML = ''; shown = 0; }
    var to = Math.min(shown + BATCH, current.length);
    var frag = document.createDocumentFragment();
    for (var i = shown; i < to; i++) {
      var c = cardEl(current[i]);
      c.style.animationDelay = Math.min(300, (i - shown) * 18) + 'ms';
      frag.appendChild(c);
    }
    host.appendChild(frag);
    shown = to;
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

  function paint() {
    counts();
    current = filtered();
    renderGrid(true);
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
  }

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
        im2.src = p.img; im2.alt = p.t || ''; im2.loading = 'lazy'; im2.decoding = 'async';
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
      c.style.animation = 'cardIn .6s var(--ease) both';
      c.style.animationDelay = (i * 45) + 'ms';
      rail.appendChild(c);
    });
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

  /* ---------------- boot ---------------- */
  document.addEventListener('DOMContentLoaded', function () {});
  petals();
  reveal();
  strip();
  wireShop();
  gate();
  applyLang();
})();
