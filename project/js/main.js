/* Shared behaviour: i18n, per-page titles, language-aware links, mobile nav, theme, reveal-on-scroll. */
(function () {
  "use strict";

  var SUPPORTED = ["kk", "ru", "en"];
  var DEFAULT_LANG = "kk";
  var STORAGE_KEY = "lang";
  var THEME_KEY = "theme";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function readHash() {
    var m = window.location.hash.match(/lang=(kk|ru|en)/i);
    return m ? m[1].toLowerCase() : null;
  }

  function readQuery() {
    var m = window.location.search.match(/[?&]lang=(kk|ru|en)/i);
    return m ? m[1].toLowerCase() : null;
  }

  function stored() {
    try {
      var v = window.localStorage.getItem(STORAGE_KEY);
      return SUPPORTED.indexOf(v) !== -1 ? v : null;
    } catch (err) {
      return null;
    }
  }

  function save(value) {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch (err) {
      /* private mode — language just won't persist */
    }
  }

  function initialLang() {
    return readHash() || readQuery() || stored() || DEFAULT_LANG;
  }

  function currentPage() {
    return document.body.getAttribute("data-page") || "home";
  }

  function setAttributes(dict) {
    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      var key = node.getAttribute("data-i18n");
      if (dict[key] !== undefined) node.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (node) {
      var spec = node.getAttribute("data-i18n-attr");
      var sep = spec.indexOf(":");
      if (sep === -1) return;
      var attr = spec.slice(0, sep);
      var key = spec.slice(sep + 1);
      if (dict[key] !== undefined) node.setAttribute(attr, dict[key]);
    });
  }

  /* Rewrite same-site links to carry the chosen language, e.g. about.html#lang=ru */
  function updateLinks(lang) {
    document.querySelectorAll('a[href]:not([href^="http"]):not([href^="mailto:"]):not([href^="#"])').forEach(function (link) {
      var raw = link.getAttribute("href");
      if (!raw || raw.indexOf("lang=") !== -1) return;
      var base = raw.split("#")[0];
      link.setAttribute("href", base + "#lang=" + lang);
    });
  }

  function applyTitle(dict) {
    var doc = dict.doc || {};
    var key = currentPage() + "Title";
    var descKey = currentPage() + "Desc";
    var title = doc[key] || doc.homeTitle;
    var desc = doc[descKey] || doc.homeDesc;
    if (title) document.title = title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta && desc) meta.setAttribute("content", desc);
  }

  function apply(lang, initial) {
    var dict = window.TRANSLATIONS && window.TRANSLATIONS[lang];
    if (!dict) return;
    document.documentElement.lang = dict.htmlLang;
    applyTitle(dict);
    setAttributes(dict);
    save(lang);
    updateLinks(lang);
    try {
      if (!initial) {
        window.location.hash = "lang=" + lang;
      } else if (!readHash()) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search + "#lang=" + lang);
      }
    } catch (err) {
      /* ignore */
    }
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.dataset.lang === lang ? "true" : "false");
    });
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang } }));
  }

  /* ---------- theme (dark/light) ---------- */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch (err) {
      /* ignore */
    }
  }

  function initTheme() {
    var storedTheme = null;
    try {
      storedTheme = window.localStorage.getItem(THEME_KEY);
    } catch (err) {
      /* ignore */
    }
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(
      storedTheme === "dark" || storedTheme === "light" ? storedTheme : prefersDark ? "dark" : "light"
    );
    document.querySelectorAll(".theme-toggle").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next =
          document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
      });
    });
  }

  /* ---------- nav ---------- */
  function initNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      var dict = window.TRANSLATIONS[document.documentElement.lang];
      if (dict) toggle.setAttribute("aria-label", open ? dict.menuClose : dict.menuOpen);
      if (!open) toggle.blur();
    }
    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) setOpen(false);
    });
    document.addEventListener("click", function (event) {
      if (!nav.classList.contains("is-open")) return;
      if (!nav.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
    });
    document.addEventListener("langchange", function () {
      if (nav.classList.contains("is-open")) setOpen(true);
    });

    var page = currentPage();
    document.querySelectorAll(".nav-list a").forEach(function (link) {
      if (link.getAttribute("data-nav") === page) link.setAttribute("aria-current", "page");
    });
  }

  /* ---------- reveal on scroll ---------- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (reduceMotion.matches || !("IntersectionObserver" in window)) {
      items.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    var lang = initialLang();
    apply(lang, true);

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        apply(btn.dataset.lang, false);
      });
    });

    initNav();
    initReveal();
  });
})();
