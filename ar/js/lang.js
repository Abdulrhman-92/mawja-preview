/* MAWJA — bilingual switch (preview only, no build step)
   Resolution order: ?lang=  →  localStorage  →  ar.
   Contract: [data-lang-set="ar|en"] is the only markup hook; aria-pressed is
   the only state. No copy lives in this file — every string stays in HTML. */
(function () {
  "use strict";

  var STORE_KEY = "mawja.lang";
  var root = document.documentElement;

  function safeGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function safeSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {}
  }

  function fromUrl() {
    var match = /[?&]lang=(ar|en)\b/i.exec(window.location.search);
    return match ? match[1].toLowerCase() : null;
  }

  function syncToggle(lang) {
    var buttons = document.querySelectorAll("[data-lang-set]");
    for (var i = 0; i < buttons.length; i++) {
      var isActive = buttons[i].getAttribute("data-lang-set") === lang;
      buttons[i].setAttribute("aria-pressed", isActive ? "true" : "false");
    }
  }

  function syncMeta(lang) {
    var body = document.body;
    if (!body) return;

    var title = body.getAttribute("data-title-" + lang);
    if (title) document.title = title;

    var desc = document.querySelector('meta[name="description"]');
    var descText = body.getAttribute("data-desc-" + lang);
    if (desc && descText) desc.setAttribute("content", descText);
  }

  function apply(lang, persist) {
    lang = lang === "en" ? "en" : "ar";
    root.setAttribute("lang", lang);
    root.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    syncToggle(lang);
    syncMeta(lang);
    if (persist) safeSet(STORE_KEY, lang);

    // Keep ?lang= in the URL so a shared link opens in the same language.
    try {
      var url = new URL(window.location.href);
      if (url.searchParams.get("lang") !== lang) {
        url.searchParams.set("lang", lang);
        window.history.replaceState(null, "", url.toString());
      }
    } catch (error) {}
  }

  document.addEventListener("click", function (event) {
    var trigger = event.target.closest ? event.target.closest("[data-lang-set]") : null;
    if (!trigger) return;
    event.preventDefault();
    apply(trigger.getAttribute("data-lang-set"), true);
  });

  var initial = fromUrl() || safeGet(STORE_KEY) || "ar";
  apply(initial, false);
})();
