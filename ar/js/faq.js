/* ===================== FAQ ACCORDION ===================== */
(function () {
  'use strict';

  var items = document.querySelectorAll('.faq-item');

  items.forEach(function (item) {
    var btn = item.querySelector('.faq-q');
    if (!btn) return;

    btn.addEventListener('click', function () {
      var isOpen = item.classList.contains('faq-open');

      /* close all */
      items.forEach(function (i) {
        i.classList.remove('faq-open');
        i.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
        var icon = i.querySelector('.faq-icon i');
        if (icon) { icon.className = 'fas fa-plus'; }
      });

      /* open clicked (unless it was already open) */
      if (!isOpen) {
        item.classList.add('faq-open');
        btn.setAttribute('aria-expanded', 'true');
        var icon = btn.querySelector('.faq-icon i');
        if (icon) { icon.className = 'fas fa-xmark'; }
      }
    });
  });

}());
