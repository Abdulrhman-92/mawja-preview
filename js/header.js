/* ==================== HEADER JS ==================== */
(function () {
  /* ==================== LANGUAGE SWITCH ====================
     The header is one shared fragment, so both locales are in it. Only the
     link that leads to the OTHER locale is shown, and both hrefs are derived
     from location.pathname, so the control works from any page at any depth:
       /design/v1/index.html     → en/index.html
       /design/v1/en/index.html  → ../index.html
     The four pages share their file names across the two folders, so the
     reader lands on the same page in the other language. */
  (function langSwitch() {
    var page = location.pathname.split('/').pop();
    if (!page || page.indexOf('.') === -1) page = 'index.html';

    var dir = location.pathname.slice(0, location.pathname.length - page.length);
    var inArabic = /\/ar\/$/.test(dir);
    var lang = (document.documentElement.getAttribute('lang') || 'ar').toLowerCase();

    var hrefs = inArabic
      ? { ar: page, en: '../' + page }
      : { ar: 'ar/' + page, en: page };

    var links = document.querySelectorAll('[data-lang-link]');
    for (var i = 0; i < links.length; i++) {
      var target = links[i].getAttribute('data-lang-link');
      if (hrefs[target]) links[i].setAttribute('href', hrefs[target]);
      if (target === lang) links[i].setAttribute('hidden', '');
      else links[i].removeAttribute('hidden');
    }
  }());

  var header       = document.getElementById('site-header');
  var hamburgerBtn = document.getElementById('hamburger-btn');
  var mobileMenu   = document.getElementById('mobile-menu');

  if (!header || !hamburgerBtn || !mobileMenu) return;

  /* aria-current is page-aware: the header is one shared fragment, so the
     hard-coded attribute only covers the home page. The workshop pages share
     the الورشة link; legal and any future page keep no current item. */
  function markCurrentPage() {
    var page = location.pathname.split('/').pop() || 'index.html';
    var currentHref = null;

    if (page === 'index.html') {
      currentHref = 'index.html';
    } else if (page === 'workshops.html' || page === 'workshop.html') {
      currentHref = 'workshops.html';
    }

    var links = document.querySelectorAll('.header-nav .nav-link, #mobile-menu .mobile-nav-link');
    for (var i = 0; i < links.length; i++) {
      if (currentHref && links[i].getAttribute('href') === currentHref) {
        links[i].setAttribute('aria-current', 'page');
      } else {
        links[i].removeAttribute('aria-current');
      }
    }
  }

  markCurrentPage();

  function setMenu(isOpen) {
    mobileMenu.classList.toggle('open', isOpen);
    hamburgerBtn.classList.toggle('open', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  window.addEventListener('scroll', function () {
    header.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });
  header.classList.toggle('scrolled', window.scrollY > 50);

  hamburgerBtn.addEventListener('click', function () {
    setMenu(!mobileMenu.classList.contains('open'));
  });

  document.addEventListener('click', function (e) {
    if (!header.contains(e.target) && !mobileMenu.contains(e.target) && mobileMenu.classList.contains('open')) {
      setMenu(false);
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth >= 768 && mobileMenu.classList.contains('open')) {
      setMenu(false);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
      setMenu(false);
      hamburgerBtn.focus();
    }
  });

  /* closing the drawer after a navigation keeps the target visible; links now
     point at index.html#… so they may be cross-page as well as same-page */
  mobileMenu.addEventListener('click', function (e) {
    if (e.target.closest('a[href]')) setMenu(false);
  });
}());
