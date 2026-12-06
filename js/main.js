/**
 * main.js — Section Loader
 * يحمّل HTML كل قسم في الـ slot المخصص له، ثم يشغّل JS الخاص به
 */
(function () {
  'use strict';

  /* قائمة الأقسام: slot + ملف HTML + ملف JS خاص (اختياري) */
  var sections = [
    { slot: 'slot-header', file: 'components/header.html', js: 'js/header.js' },
    { slot: 'slot-hero',   file: 'sections/hero/hero.html',  js: 'js/hero.js'   },
    { slot: 'slot-about',      file: 'sections/about/about.html',              js: 'js/about.js'      },
    { slot: 'slot-services',   file: 'sections/services/services.html',       js: null               },
    { slot: 'slot-why-choose', file: 'sections/why-choose/why-choose.html', js: 'js/why-choose.js' },
    { slot: 'slot-booking',    file: 'sections/booking/booking.html',      js: null               },
    { slot: 'slot-why-us',     file: 'sections/why-us/why-us.html',         js: 'js/why-us.js'     },
    { slot: 'slot-offers',     file: 'sections/offers/offers.html',        js: 'js/offers.js'     },
    { slot: 'slot-faq',        file: 'sections/faq/faq.html',              js: 'js/faq.js'        },
    /* صفحة الورشة (تفاصيل) */
    { slot: 'slot-workshop-hero',     file: 'sections/workshop-hero/workshop-hero.html',           js: null },
    { slot: 'slot-workshop-program',  file: 'sections/workshop-program/workshop-program.html',     js: null },
    { slot: 'slot-workshop-outcomes', file: 'sections/workshop-outcomes/workshop-outcomes.html',   js: null },
    { slot: 'slot-workshop-faq',      file: 'sections/workshop-faq/workshop-faq.html',             js: null },
    /* صفحة الورش (القائمة) */
    { slot: 'slot-workshops-hero',    file: 'sections/workshops-hero/workshops-hero.html',         js: null },
    { slot: 'slot-workshops-grid',    file: 'sections/workshops-grid/workshops-grid.html',         js: null },
    /* صفحات مستقلة */
    { slot: 'slot-about-page',        file: 'sections/about-page/about-page.html',                 js: null },
    { slot: 'slot-contact-page',      file: 'sections/contact-page/contact-page.html',             js: null },
    { slot: 'slot-risk-page',         file: 'sections/risk-page/risk-page.html',                   js: null },
    { slot: 'slot-footer',     file: 'components/footer.html',              js: null               },
  ];

  /* يضخّ HTML في container ثم يشغّل الـ JS المرتبط */
  function loadSection(slot, file, jsFile) {
    /* صفحات لا تحتوي كل الأقسام: تخطَّ القسم قبل إرسال أي طلب */
    var el = document.getElementById(slot);
    if (!el) return Promise.resolve();

    return fetch(file + '?v=23')
      .then(function (res) {
        if (!res.ok) throw new Error('Failed: ' + file);
        return res.text();
      })
      .then(function (html) {
        el.innerHTML = html; // trusted local files only
        if (jsFile) {
          var s = document.createElement('script');
          s.src = jsFile + '?v=2';
          document.body.appendChild(s);
        }
      })
      .catch(function (e) { console.warn('[main.js]', e.message); });
  }

  /* بعد حقن الأقسام يصبح هدف الـ hash موجودًا؛ استعادة الموضع تجعل
     index.html#services صالحًا قادمًا من صفحة أخرى (مثل legal.html) */
  function restoreHash() {
    if (!location.hash) return;
    var id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) { return; }
    var el = document.getElementById(id);
    if (el) el.scrollIntoView();
  }

  Promise.all(sections.map(function (s) {
    return loadSection(s.slot, s.file, s.js);
  })).then(function () {

    /* Init WOW.js */
    if (typeof WOW !== 'undefined') {
      new WOW({ boxClass: 'wow', animateClass: 'animated', offset: 0, mobile: true, live: true }).init();
    }

    /* الأقسام تُحقن بعد تحميل الصفحة، فالانتقال الأصلي للـ hash يضيع */
    restoreHash();
    window.addEventListener('load', restoreHash);
  });
}());
