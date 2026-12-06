/* ===================== OFFERS ACCORDION ===================== */
(function () {
  'use strict';

  var list = document.getElementById('offersList');
  if (!list) return;

  list.addEventListener('click', function (e) {
    var header = e.target.closest('.offer-header');
    if (!header) return;

    var item = header.closest('.offer-item');
    if (!item) return;

    var isOpen = item.classList.contains('open');

    /* close all */
    list.querySelectorAll('.offer-item.open').forEach(function (el) {
      el.classList.remove('open');
      var btn = el.querySelector('.offer-toggle');
      if (btn) btn.setAttribute('aria-expanded', 'false');
      var imgs = el.querySelector('.offer-images');
      if (imgs) imgs.setAttribute('aria-hidden', 'true');
    });

    /* open clicked if it was closed */
    if (!isOpen) {
      item.classList.add('open');
      var btn = item.querySelector('.offer-toggle');
      if (btn) btn.setAttribute('aria-expanded', 'true');
      var imgs = item.querySelector('.offer-images');
      if (imgs) imgs.setAttribute('aria-hidden', 'false');
    }
  });

}());
