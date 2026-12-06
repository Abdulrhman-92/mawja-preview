/**
 * main-en.js — Section Loader (English)
 * The English twin of js/main.js. Three path rules, and nothing else differs:
 *
 *   1. sections   → sections-en/…            (resolved against en/*.html)
 *   2. components → ../components/…          (the two English twins)
 *   3. scripts    → ../js/…                  (shared behaviour, no duplicate)
 *
 * A patch element's innerHTML is resolved against the PAGE's URL, not against
 * the fragment's location, so every path below is written from design/v1/en/.
 * That is also why the asset paths inside sections-en/ start with ../assets/.
 */
(function () {
  'use strict';

  /* Sections: slot + HTML file + its own JS (optional) */
  var sections = [
    { slot: 'slot-header', file: '../components/header-en.html', js: '../js/header.js' },
    { slot: 'slot-hero',   file: 'sections-en/hero/hero.html',  js: '../js/hero.js'   },
    { slot: 'slot-about',      file: 'sections-en/about/about.html',              js: '../js/about.js'      },
    { slot: 'slot-services',   file: 'sections-en/services/services.html',       js: null                  },
    { slot: 'slot-why-choose', file: 'sections-en/why-choose/why-choose.html', js: '../js/why-choose.js' },
    { slot: 'slot-booking',    file: 'sections-en/booking/booking.html',      js: null                    },
    { slot: 'slot-why-us',     file: 'sections-en/why-us/why-us.html',         js: '../js/why-us.js'      },
    { slot: 'slot-offers',     file: 'sections-en/offers/offers.html',        js: '../js/offers.js'      },
    { slot: 'slot-faq',        file: 'sections-en/faq/faq.html',              js: '../js/faq.js'         },
    /* Workshop detail page */
    { slot: 'slot-workshop-hero',     file: 'sections-en/workshop-hero/workshop-hero.html',           js: null },
    { slot: 'slot-workshop-program',  file: 'sections-en/workshop-program/workshop-program.html',     js: null },
    { slot: 'slot-workshop-outcomes', file: 'sections-en/workshop-outcomes/workshop-outcomes.html',   js: null },
    { slot: 'slot-workshop-faq',      file: 'sections-en/workshop-faq/workshop-faq.html',             js: null },
    /* Workshops index page */
    { slot: 'slot-workshops-hero',    file: 'sections-en/workshops-hero/workshops-hero.html',         js: null },
    { slot: 'slot-workshops-grid',    file: 'sections-en/workshops-grid/workshops-grid.html',         js: null },
    { slot: 'slot-footer',     file: '../components/footer-en.html',              js: null               },
  ];

  /* Inject the HTML into its container, then run the JS bound to it */
  function loadSection(slot, file, jsFile) {
    /* Pages do not carry every section: skip before sending a request */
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
      .catch(function (e) { console.warn('[main-en.js]', e.message); });
  }

  /* After injection the hash target exists; restoring the position makes
     index.html#services valid when arriving from another page (legal.html) */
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

    /* Sections arrive after the load event, so the native hash jump is lost */
    restoreHash();
    window.addEventListener('load', restoreHash);
  });
}());
