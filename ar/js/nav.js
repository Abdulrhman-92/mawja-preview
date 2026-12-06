/* MAWJA — header behaviour (preview only, no build step)
   Scope: the mobile drawer and the header's single scrolled state.
   The open drawer makes the header one modal region: the bar sits above the
   panel and stays visible, so its controls are part of the focus cycle.
   Everything else the header needs is CSS. No reveal, no scroll effects. */
(function () {
  "use strict";

  var FOCUSABLE =
    'a[href], button:not([disabled]), input:not([disabled]), ' +
    'select:not([disabled]), textarea:not([disabled]), ' +
    '[tabindex]:not([tabindex="-1"])';

  var header = document.querySelector(".s-site-header");
  if (!header) return;

  var drawer = header.querySelector(".s-site-header__drawer");
  var openBtn = header.querySelector("[data-nav-open]");
  var closeBtn = header.querySelector("[data-nav-close]");
  var main = document.getElementById("main");
  var supportsInert = !!main && "inert" in main;
  var returnFocus = null;

  function isOpen() {
    return !!drawer && drawer.classList.contains("is-open");
  }

  // Second layer: the content behind the region cannot take focus or clicks.
  // The trap below works without it.
  function setPageInert(lock) {
    if (!supportsInert) return;
    if (lock) main.setAttribute("inert", "");
    else main.removeAttribute("inert");
  }

  // One region = the header (brand, language, toggle) followed by the panel
  // that opens under it. Filtering by client rects drops what CSS has hidden
  // at this width — the desktop nav links, the bar action, nothing else.
  function focusables() {
    var nodes = header.querySelectorAll(FOCUSABLE);
    return Array.prototype.slice.call(nodes).filter(function (el) {
      return !el.disabled && el.getClientRects().length > 0;
    });
  }

  function trapTab(event) {
    if (event.key !== "Tab") return;

    var items = focusables();
    if (!items.length) return;

    // Cycle explicitly instead of relying on native order: Safari tabs only
    // through text fields by default, so a boundary-only guard lets focus
    // reach the browser chrome between two presses.
    event.preventDefault();

    var index = items.indexOf(document.activeElement);
    var next;

    if (event.shiftKey) {
      next = index <= 0 ? items.length - 1 : index - 1;
    } else {
      next = index === -1 || index === items.length - 1 ? 0 : index + 1;
    }

    items[next].focus();
  }

  function setDrawer(open) {
    if (!drawer) return;

    if (open) {
      var active = document.activeElement;
      returnFocus = active && active !== document.body ? active : openBtn;
    }

    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.classList.toggle("is-nav-locked", open);
    setPageInert(open);

    if (openBtn) openBtn.setAttribute("aria-expanded", open ? "true" : "false");

    if (open) {
      document.addEventListener("keydown", trapTab);
      if (closeBtn) closeBtn.focus();
    } else {
      document.removeEventListener("keydown", trapTab);
      var target = returnFocus || openBtn;
      if (target && typeof target.focus === "function") target.focus();
      returnFocus = null;
    }
  }

  if (openBtn) {
    openBtn.addEventListener("click", function () {
      // The trigger is a disclosure, so a second press closes the panel.
      setDrawer(!isOpen());
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      setDrawer(false);
    });
  }

  if (drawer) {
    // A link is a destination: close on the way out.
    drawer.addEventListener("click", function (event) {
      if (event.target.closest("a")) setDrawer(false);
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isOpen()) setDrawer(false);
  });

  // The drawer only exists below 1024. If the viewport grows while it is
  // open, close it so the page never keeps a scroll lock with no visible panel.
  var wide = window.matchMedia("(min-width: 1024px)");
  function closeOnWide(event) {
    if (event.matches && isOpen()) {
      returnFocus = null;
      setDrawer(false);
    }
  }
  if (wide.addEventListener) {
    wide.addEventListener("change", closeOnWide);
  } else if (wide.addListener) {
    wide.addListener(closeOnWide);
  }

  // One state, one rule: the header's bottom rule firms after the first pixel.
  // A 1px sentinel at the document origin replaces the old scroll listener:
  // the motion budget forbids scroll handlers, and an observer is cheaper than
  // a callback that runs on every frame.
  if ("IntersectionObserver" in window) {
    var sentinel = document.createElement("span");
    sentinel.setAttribute("aria-hidden", "true");
    sentinel.style.cssText =
      "position:absolute;top:0;left:0;width:1px;height:1px;pointer-events:none";
    document.body.insertBefore(sentinel, document.body.firstChild);

    new IntersectionObserver(function (entries) {
      header.classList.toggle("is-scrolled", !entries[0].isIntersecting);
    }, { threshold: 0 }).observe(sentinel);
  }
})();
