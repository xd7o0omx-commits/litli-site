/* Header + icon sprite for the secondary pages (cart, checkout, info, 404). */
(function () {
  var L = Litli.L;
  var sprite = '<svg width="0" height="0" style="position:absolute" aria-hidden="true">' +
    '<symbol id="i-cart" viewBox="0 0 24 24"><path d="M3 4h2l2.4 12.4a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L21 8H6"/><circle cx="9" cy="21" r="1"/><circle cx="18" cy="21" r="1"/></symbol>' +
    '<symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-9.6-9A5.4 5.4 0 0 1 12 6.2 5.4 5.4 0 0 1 21.6 11c-2.1 4.4-9.6 9-9.6 9z"/></symbol>' +
    '<symbol id="i-pump" viewBox="0 0 24 24"><path d="M9 3h6v5H9z"/><path d="M12 8v6"/><ellipse cx="12" cy="17" rx="5" ry="4"/></symbol>' +
    '<symbol id="i-moon" viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></symbol>' +
    '<symbol id="i-bag" viewBox="0 0 24 24"><path d="M6 8h12l-1 12H7z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></symbol>' +
    '<symbol id="i-sterilize" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12l3 3 5-6"/></symbol>' +
    '<symbol id="i-mom" viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-9.6-9A5.4 5.4 0 0 1 12 6.2 5.4 5.4 0 0 1 21.6 11c-2.1 4.4-9.6 9-9.6 9z"/></symbol>' +
    '<symbol id="i-bottle" viewBox="0 0 24 24"><path d="M10 2h4v3l1.5 1.5V21a1.5 1.5 0 0 1-1.5 1.5h-4A1.5 1.5 0 0 1 8.5 21V6.5L10 5z"/><path d="M8.5 11h7"/></symbol>' +
    '<symbol id="i-pacifier" viewBox="0 0 24 24"><circle cx="12" cy="9" r="5"/><path d="M9.5 9a2.5 2.5 0 0 1 5 0"/><path d="M12 14v3a2 2 0 1 0 3-1.7"/></symbol>' +
    '<symbol id="i-wrap" viewBox="0 0 24 24"><path d="M4 6c4 6 12 6 16 0M4 18c4-6 12-6 16 0"/></symbol>' +
    '<symbol id="i-boy" viewBox="0 0 24 24"><circle cx="12" cy="7" r="4"/><path d="M5 21v-3a7 7 0 0 1 14 0v3"/></symbol>' +
    '<symbol id="i-girl" viewBox="0 0 24 24"><circle cx="12" cy="6" r="3.4"/><path d="M12 9.4v4M8.5 13.4h7l-1.4 7h-4.2z"/></symbol>' +
    '<symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></symbol>' +
    '</svg>';
  var logo = '<svg class="brand-mark" viewBox="0 0 1000 405" aria-hidden="true">' +
    '<path fill="#191C1B" d="M76 32H126V292C126 328 138 343 166 343C178 343 188 341 198 338L202 365C188 369 175 371 159 371C103 371 76 344 76 296Z"/>' +
    '<rect x="276" y="140" width="50" height="231" fill="#191C1B"/>' +
    '<path d="M31 0C13 3 0 18 0 36C0 55 15 70 34 70C52 70 66 58 70 41L52 0Z" transform="translate(266 32)" fill="#B85A3A"/>' +
    '<path fill="#191C1B" d="M476 32H526V292C526 328 538 343 566 343C578 343 588 341 598 338L602 365C588 369 575 371 559 371C503 371 476 344 476 296Z"/>' +
    '<rect x="438" y="170" width="126" height="7" rx="3.5" fill="#191C1B"/>' +
    '<path fill="#191C1B" d="M676 32H726V292C726 328 738 343 766 343C778 343 788 341 798 338L802 365C788 369 775 371 759 371C703 371 676 344 676 296Z"/>' +
    '<rect x="876" y="170" width="50" height="201" fill="#191C1B"/>' +
    '<path d="M31 0C13 3 0 18 0 36C0 55 15 70 34 70C52 70 66 58 70 41L52 0Z" transform="translate(872 91) scale(.82)" fill="#C97449"/></svg>';

  document.documentElement.lang = Litli.getLang();
  document.documentElement.dir = Litli.getLang() === 'ar' ? 'rtl' : 'ltr';

  window.LitliChrome = {
    sprite: sprite,
    mount: function () {
      var h = document.getElementById('litli-header');
      var s = document.createElement('div'); s.innerHTML = sprite; document.body.insertBefore(s.firstChild, document.body.firstChild);
      h.outerHTML = '<header class="lh"><div class="nav-wrap">' +
        '<a href="index.html" aria-label="Litli">' + logo + '</a>' +
        '<nav class="nav-links"><a href="shop.html?cat=all">' + L('المتجر', 'Shop') + '</a><a href="index.html#best">' + L('الأكثر مبيعاً', 'Best sellers') + '</a><a href="info.html?p=about">' + L('قصتنا', 'Our story') + '</a><a href="info.html?p=contact">' + L('تواصلي معنا', 'Contact') + '</a></nav>' +
        '<div class="nav-actions">' +
        '<a class="nav-icon-btn" href="cart.html?tab=wish" aria-label="' + L('المفضلة', 'Wishlist') + '"><svg class="icon"><use href="#i-heart"/></svg><span class="badge" data-wish-badge>0</span></a>' +
        '<a class="nav-icon-btn" href="cart.html" aria-label="' + L('السلة', 'Bag') + '"><svg class="icon"><use href="#i-cart"/></svg><span class="badge" data-cart-badge>0</span></a>' +
        '<button class="lang-switch" id="langBtn">' + (Litli.getLang() === 'ar' ? 'EN' : 'عربي') + '</button></div></div></header>';
      document.getElementById('langBtn').addEventListener('click', function () { Litli.setLang(Litli.getLang() === 'ar' ? 'en' : 'ar'); location.reload(); });
      Litli.updateBadges();
    }
  };
})();
