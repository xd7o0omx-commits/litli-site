/* Litli shared layer — cart, wishlist, language, demo notice, order hand-off.
   Loaded by every page. Works on any real website (localStorage), no backend needed for the demo. */
(function () {
  'use strict';

  /* ---------- storage (falls back to memory if the browser blocks localStorage) ---------- */
  var mem = {};
  var S = {
    get: function (k, d) {
      try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; }
      catch (e) { return (k in mem) ? mem[k] : d; }
    },
    set: function (k, v) {
      try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { mem[k] = v; }
    }
  };

  /* ---------- DEMO catalog (all products are fictional) ---------- */
  var catalog = [
    { id: 1,  need: 'feeding',  icon: 'i-pump',      price: 429, old: 520,  tag: { ar: 'الأكثر مبيعاً', en: 'Bestseller' }, ar: 'شفاط الحليب الذكي',      en: 'Smart Breast Pump',        arCat: 'أدوات الرضاعة', enCat: 'Feeding' },
    { id: 2,  need: 'feeding',  icon: 'i-bottle',    price: 139, old: null, tag: null,                                   ar: 'علب حفظ الحليب',         en: 'Milk Storage Set',         arCat: 'تنظيم وحفظ',    enCat: 'Storage' },
    { id: 3,  need: 'sleep',    icon: 'i-pacifier',  price: 39,  old: 49,   tag: { ar: 'عرض', en: 'Offer' },             ar: 'مصاصة تهدئة للنوم',      en: 'Sleep Soother',            arCat: 'نوم هانئ',      enCat: 'Sleep' },
    { id: 4,  need: 'onthego',  icon: 'i-bag',       price: 349, old: 399,  tag: { ar: 'جديد', en: 'New' },              ar: 'شنطة التنقل العصرية',    en: 'Diaper Bag',               arCat: 'التنقّل اليومي', enCat: 'On the Go' },
    { id: 5,  need: 'care',     icon: 'i-sterilize', price: 189, old: null, tag: null,                                   ar: 'حقيبة تعقيم متنقلة',     en: 'Travel Sterilizer Pouch',  arCat: 'نظافة وتعقيم',  enCat: 'Care' },
    { id: 6,  need: 'formom',   icon: 'i-wrap',      price: 165, old: null, tag: null,                                   ar: 'لفة راحة للأم',          en: 'Mom Comfort Wrap',         arCat: 'لحظات الراحة',  enCat: 'For Mom' },
    { id: 7,  need: 'sleep',    icon: 'i-wrap',      price: 99,  old: null, tag: { ar: 'جديد', en: 'New' },              ar: 'بطانية لف قطنية',        en: 'Cotton Swaddle Blanket',   arCat: 'نوم هانئ',      enCat: 'Sleep' },
    { id: 8,  need: 'onthego',  icon: 'i-bag',       price: 89,  old: null, tag: null,                                   ar: 'مظلة عربة قابلة للطي',   en: 'Stroller Sun Shade',       arCat: 'التنقّل اليومي', enCat: 'On the Go' },
    { id: 9,  need: 'care',     icon: 'i-bottle',    price: 59,  old: 69,   tag: { ar: 'عرض', en: 'Offer' },             ar: 'طقم فرش تنظيف الرضّاعات', en: 'Bottle Cleaning Brush Set', arCat: 'نظافة وتعقيم', enCat: 'Care' },
    { id: 10, need: 'formom',   icon: 'i-wrap',      price: 179, old: null, tag: null,                                   ar: 'وسادة رضاعة مريحة',      en: 'Nursing Pillow',           arCat: 'لحظات الراحة',  enCat: 'For Mom' },
    { id: 11, need: 'forhim',   icon: 'i-pacifier',  price: 129, old: null, tag: null,                                   ar: 'طقم قطني لصغيرك',        en: 'Cotton Baby Set (Boy)',    arCat: 'ملابس',          enCat: 'Clothing' },
    { id: 12, need: 'forher',   icon: 'i-pacifier',  price: 129, old: null, tag: null,                                   ar: 'طقم قطني لصغيرتك',       en: 'Cotton Baby Set (Girl)',   arCat: 'ملابس',          enCat: 'Clothing' }
  ];
  var cats = {
    feeding: { ar: 'الرضاعة والأكل',   en: 'Feeding',        icon: 'i-pump' },
    sleep:   { ar: 'النوم',            en: 'Sleep',          icon: 'i-moon' },
    onthego: { ar: 'الخروج والتنقل',   en: 'On the Go',      icon: 'i-bag' },
    care:    { ar: 'النظافة والعناية', en: 'Care & Hygiene', icon: 'i-sterilize' },
    formom:  { ar: 'لراحتك',           en: 'For Mom',        icon: 'i-mom' },
    forhim:  { ar: 'له',               en: 'For Him',        icon: 'i-boy' },
    forher:  { ar: 'لها',              en: 'For Her',        icon: 'i-girl' }
  };
  function byId(id) { id = +id; for (var i = 0; i < catalog.length; i++) if (catalog[i].id === id) return catalog[i]; return null; }

  /* ---------- language ---------- */
  function getLang() { var l = S.get('litli-lang', 'ar'); return l === 'en' ? 'en' : 'ar'; }
  function setLang(l) { S.set('litli-lang', l === 'en' ? 'en' : 'ar'); }
  function L(ar, en) { return getLang() === 'en' ? en : ar; }
  function money(n) { return getLang() === 'en' ? 'SAR ' + n : n + ' ر.س'; }

  /* ---------- cart & wishlist ---------- */
  function getCart() { var c = S.get('litli-cart', []); return Array.isArray(c) ? c : []; }
  function setCart(c) { S.set('litli-cart', c); updateBadges(); }
  function getWish() { var w = S.get('litli-wishlist', []); return Array.isArray(w) ? w : []; }
  function setWish(w) { S.set('litli-wishlist', w); updateBadges(); }
  function cartCount() { return getCart().reduce(function (s, i) { return s + (i.qty || 0); }, 0); }
  function addToCart(id, qty, variantLabel, key) {
    var p = byId(id); if (!p) return;
    var c = getCart(); key = key || (p.id + '-0-0');
    var ex = c.filter(function (i) { return i.key === key; })[0];
    if (ex) ex.qty += (qty || 1);
    else c.push({ key: key, id: p.id, ar: p.ar, en: p.en, icon: p.icon, price: p.price, qty: qty || 1, variant: variantLabel || null });
    setCart(c);
  }
  function toggleWish(id) {
    var w = getWish(), i = w.indexOf(+id);
    if (i > -1) w.splice(i, 1); else w.push(+id);
    setWish(w); return i === -1;
  }

  /* totals — prices already include 15% VAT; shipping is a demo rule */
  var FREE_SHIP_FROM = 200, SHIP_FEE = 25;
  function totals(cart) {
    cart = cart || getCart();
    var sub = cart.reduce(function (s, i) { return s + i.price * i.qty; }, 0);
    var ship = (sub === 0 || sub >= FREE_SHIP_FROM) ? 0 : SHIP_FEE;
    var total = sub + ship;
    var vat = Math.round((total - total / 1.15) * 100) / 100;
    return { sub: sub, ship: ship, total: total, vat: vat };
  }

  function updateBadges() {
    var c = cartCount(), w = getWish().length;
    [].forEach.call(document.querySelectorAll('[data-cart-badge]'), function (el) {
      el.textContent = c; el.style.display = c > 0 ? 'flex' : 'none';
    });
    [].forEach.call(document.querySelectorAll('[data-wish-badge]'), function (el) {
      el.textContent = w; el.style.display = w > 0 ? 'flex' : 'none';
    });
  }

  /* ---------- ORDER HAND-OFF ----------
     Today: the demo order is stored in the browser only.
     Later: set ORDER_ENDPOINT to the real order API / webhook receiver and the SAME order object
     (see Litli.buildOrder) is POSTed. Nothing else on the site has to change. */
  var ORDER_ENDPOINT = null; // e.g. '/api/orders'
  function buildOrder(customer, cart) {
    cart = cart || getCart();
    var t = totals(cart);
    var n = String(Date.now()).slice(-6);
    return {
      order_id: 'LT-DEMO-' + n,
      created_at: new Date().toISOString(),
      status: 'new',
      demo: true,
      currency: 'SAR',
      customer: customer,
      items: cart.map(function (i) { return { product_id: i.id, sku: 'LT-' + i.id, name_ar: i.ar, name_en: i.en, variant: i.variant || null, qty: i.qty, unit_price: i.price }; }),
      totals: t,
      payment: { method: 'demo', status: 'not_charged' },
      history: [{ at: new Date().toISOString(), status: 'new' }]
    };
  }
  function submitOrder(order) {
    var all = S.get('litli-orders', []); all.unshift(order); S.set('litli-orders', all.slice(0, 20));
    if (ORDER_ENDPOINT) {
      try { fetch(ORDER_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(order) }); } catch (e) {}
    }
    S.set('litli-cart', []); updateBadges();
    return order;
  }
  function getOrders() { return S.get('litli-orders', []); }
  function updateOrder(o) { var all = getOrders().map(function (x) { return x.order_id === o.order_id ? o : x; }); S.set('litli-orders', all); }

  /* ---------- toast ---------- */
  function toast(msg) {
    var el = document.getElementById('litli-toast');
    if (!el) {
      el = document.createElement('div'); el.id = 'litli-toast';
      el.style.cssText = 'position:fixed;bottom:84px;left:50%;transform:translateX(-50%) translateY(20px);background:#191C1B;color:#fff;padding:11px 22px;border-radius:100px;font-size:13.5px;opacity:0;pointer-events:none;transition:all .3s;z-index:9999;max-width:90vw;text-align:center';
      document.body.appendChild(el);
    }
    el.textContent = msg; el.style.opacity = 1; el.style.transform = 'translateX(-50%) translateY(0)';
    clearTimeout(el._t); el._t = setTimeout(function () { el.style.opacity = 0; el.style.transform = 'translateX(-50%) translateY(20px)'; }, 1900);
  }

  /* ---------- demo notice (every page) ---------- */
  function demoBar() {
    if (document.getElementById('litli-demo')) return;
    var b = document.createElement('div'); b.id = 'litli-demo';
    b.style.cssText = 'background:#293C36;color:#F4EFE7;font:500 12px/1.5 Almarai,Inter,sans-serif;text-align:center;padding:7px 14px;letter-spacing:.2px';
    b.textContent = L('نسخة تجريبية — المنتجات والأسعار والطلبات وهمية ولا يتم أي خصم أو شحن حقيقي', 'Demo version — products, prices and orders are fictional; nothing is charged or shipped');
    document.body.insertBefore(b, document.body.firstChild);
  }

  /* ---------- shared footer (links every info page) ---------- */
  function footer(targetId) {
    var t = document.getElementById(targetId || 'litli-footer'); if (!t) return;
    var a = function (h, ar, en) { return '<a href="' + h + '">' + L(ar, en) + '</a>'; };
    t.innerHTML =
      '<div class="lf-grid">' +
      '<div><h5>' + L('تسوّقي', 'Shop') + '</h5>' + a('shop.html?cat=all', 'المجموعة كاملة', 'Full collection') + a('shop.html?cat=feeding', 'الرضاعة والأكل', 'Feeding') + a('shop.html?cat=sleep', 'النوم', 'Sleep') + a('shop.html?cat=formom', 'لراحتك', 'For Mom') + '</div>' +
      '<div><h5>' + L('الخدمة', 'Service') + '</h5>' + a('info.html?p=shipping', 'الشحن والتوصيل', 'Shipping') + a('info.html?p=returns', 'الاسترجاع والاستبدال', 'Returns') + a('info.html?p=track', 'تتبّع الطلب', 'Track order') + a('info.html?p=faq', 'الأسئلة الشائعة', 'FAQ') + '</div>' +
      '<div><h5>Litli</h5>' + a('info.html?p=about', 'قصتنا', 'Our story') + a('info.html?p=safety', 'السلامة والجودة', 'Safety & quality') + a('info.html?p=contact', 'تواصلي معنا', 'Contact') + '</div>' +
      '<div><h5>' + L('السياسات', 'Policies') + '</h5>' + a('info.html?p=privacy', 'الخصوصية', 'Privacy') + a('info.html?p=terms', 'الشروط والأحكام', 'Terms') + a('cart.html?tab=wish', 'المفضلة', 'Wishlist') + a('cart.html', 'السلة', 'Bag') + '</div>' +
      '</div><div class="lf-bot">© 2026 Litli · my little baby</div>';
  }

  /* run on every page */
  function boot() {
    demoBar(); updateBadges(); footer();
    if (!document.querySelector('meta[name=robots]')) {
      var m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex,nofollow'; document.head.appendChild(m);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  window.Litli = {
    catalog: catalog, cats: cats, byId: byId,
    getLang: getLang, setLang: setLang, L: L, money: money,
    getCart: getCart, setCart: setCart, getWish: getWish, setWish: setWish, cartCount: cartCount,
    addToCart: addToCart, toggleWish: toggleWish, totals: totals, FREE_SHIP_FROM: FREE_SHIP_FROM, SHIP_FEE: SHIP_FEE,
    updateBadges: updateBadges, buildOrder: buildOrder, submitOrder: submitOrder, getOrders: getOrders, updateOrder: updateOrder,
    toast: toast, footer: footer, store: S
  };
})();
