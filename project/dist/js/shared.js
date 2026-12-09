/* Builds the shared header, footer and page body for inner pages, and
   re-renders page content when the language changes. Runs before main.js. */
(function () {
  "use strict";

  var ICONS = {
    football:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 7.5 16.2 10.6 14.6 15.6 9.4 15.6 7.8 10.6Z"/><path d="M12 3v4.5M20.6 9.2l-4.4 1.4M17.8 19.9l-3.2-4.3M6.2 19.9l3.2-4.3M3.4 9.2l4.4 1.4"/></svg>',
    reading:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 6.5c-1.8-1.6-4.4-2-7-2v13c2.6 0 5.2.4 7 2 1.8-1.6 4.4-2 7-2v-13c-2.6 0-5.2.4-7 2Z"/><path d="M12 6.5v13"/></svg>',
    dancing:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="4.5" r="2"/><path d="M12 6.5v5"/><path d="M7.5 10.5 12 11.5l4.5-1"/><path d="M12 11.5 9.5 16l-2 4.5"/><path d="M12 11.5 14.5 16l2.5 4"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none"/></svg>',
  };

  function esc(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function icon(name) {
    return '<span class="icon-badge" aria-hidden="true">' + ICONS[name] + "</span>";
  }

  function headerHtml(dict) {
    return (
      '<a class="skip-link" href="#main" data-i18n="a11y.skip">' + esc(dict.a11y.skip) + "</a>" +
      '<header class="site-header">' +
      '<div class="header-inner">' +
      '<a class="brand" href="../index.html" data-i18n="siteName">' + esc(dict.siteName) + "</a>" +
      '<nav id="site-nav" class="site-nav" data-i18n-attr="aria-label:nav.ariaLabel" aria-label="Навигация">' +
      '<ul class="nav-list">' +
      '<li><a href="../pages/about.html" data-nav="about" data-i18n="nav.about">' + esc(dict.nav.about) + "</a></li>" +
      '<li><a href="../pages/interests.html" data-nav="interests" data-i18n="nav.interests">' + esc(dict.nav.interests) + "</a></li>" +
      '<li><a href="../pages/plans.html" data-nav="plans" data-i18n="nav.plans">' + esc(dict.nav.plans) + "</a></li>" +
      '<li><a href="../pages/contact.html" data-nav="contact" data-i18n="nav.contact">' + esc(dict.nav.contact) + "</a></li>" +
      "</ul></nav>" +
      '<div class="lang-switch" role="group" data-i18n-attr="aria-label:language">' +
      '<button type="button" class="lang-btn" data-lang="kk" aria-pressed="false">KK</button>' +
      '<button type="button" class="lang-btn" data-lang="ru" aria-pressed="false">RU</button>' +
      '<button type="button" class="lang-btn" data-lang="en" aria-pressed="false">EN</button>' +
      "</div>" +
      '<button type="button" class="theme-toggle">' +
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>' +
      "</button>" +
      '<button type="button" class="nav-toggle" aria-expanded="false" aria-controls="site-nav" data-i18n-attr="aria-label:menuOpen" aria-label="Меню">' +
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16"/></svg>' +
      "</button>" +
      "</div></header>"
    );
  }

  function footerHtml(dict) {
    return (
      '<footer class="site-footer"><div class="footer-inner">' +
      '<div class="footer-grid">' +
      "<div>" +
      '<p class="footer-brand" data-i18n="siteName">' + esc(dict.siteName) + "</p>" +
      '<p class="footer-note" data-i18n="footer.tagline">' + esc(dict.footer.tagline) + "</p>" +
      "</div>" +
      "<div>" +
      '<p class="footer-heading" data-i18n="footer.nav">' + esc(dict.footer.nav) + "</p>" +
      "<ul>" +
      '<li><a href="../pages/about.html" data-i18n="nav.about">' + esc(dict.nav.about) + "</a></li>" +
      '<li><a href="../pages/interests.html" data-i18n="nav.interests">' + esc(dict.nav.interests) + "</a></li>" +
      '<li><a href="../pages/plans.html" data-i18n="nav.plans">' + esc(dict.nav.plans) + "</a></li>" +
      '<li><a href="../pages/contact.html" data-i18n="nav.contact">' + esc(dict.nav.contact) + "</a></li>" +
      "</ul></div>" +
      "<div>" +
      '<p class="footer-heading" data-i18n="footer.lang">' + esc(dict.footer.lang) + "</p>" +
      '<div class="lang-switch">' +
      '<button type="button" class="lang-btn" data-lang="kk" aria-pressed="false">KK</button>' +
      '<button type="button" class="lang-btn" data-lang="ru" aria-pressed="false">RU</button>' +
      '<button type="button" class="lang-btn" data-lang="en" aria-pressed="false">EN</button>' +
      "</div></div>" +
      "</div>" +
      '<p class="footer-note" data-i18n="footer.privacyNote">' + esc(dict.footer.privacyNote) + "</p>" +
      '<p class="footer-note" data-i18n="footer.madeNote">' + esc(dict.footer.madeNote) + "</p>" +
      "</div></footer>"
    );
  }

  function pageHtml(page, dict) {
    if (page === "about") {
      return (
        '<section class="section">' +
        "<h1>" + esc(dict.about.title) + "</h1>" +
        '<p class="section-lead">' + esc(dict.about.lead) + "</p>" +
        "<h2>" + esc(dict.about.timelineTitle) + "</h2>" +
        '<ol class="timeline">' +
        "<li class=\"reveal\"><span class=\"period\">" + esc(dict.about.kbtu.period) + "</span>" +
        "<h3>" + esc(dict.about.kbtu.title) + "</h3><p>" + esc(dict.about.kbtu.text) + "</p></li>" +
        "<li class=\"reveal\"><span class=\"period\">" + esc(dict.about.school.period) + "</span>" +
        "<h3>" + esc(dict.about.school.title) + "</h3><p>" + esc(dict.about.school.text) + "</p></li>" +
        "</ol>" +
        "<h2>" + esc(dict.subjects.title) + "</h2>" +
        "<ul class=\"subject-list\">" +
        "<li class=\"reveal\"><h3>" + esc(dict.subjects.list.programming.title) + "</h3><p>" + esc(dict.subjects.list.programming.text) + "</p></li>" +
        "<li class=\"reveal\"><h3>" + esc(dict.subjects.list.algebra.title) + "</h3><p>" + esc(dict.subjects.list.algebra.text) + "</p></li>" +
        "<li class=\"reveal\"><h3>" + esc(dict.subjects.list.history.title) + "</h3><p>" + esc(dict.subjects.list.history.text) + "</p></li>" +
        "</ul></section>"
      );
    }
    if (page === "interests") {
      return (
        '<section class="section">' +
        "<h1>" + esc(dict.interests.title) + "</h1>" +
        '<p class="section-lead">' + esc(dict.interests.lead) + "</p>" +
        '<div class="interest-grid">' +
        '<article class="interest-card reveal">' + icon("football") +
        "<h2>" + esc(dict.interests.football.title) + "</h2><p>" + esc(dict.interests.football.text) + "</p></article>" +
        '<article class="interest-card reveal">' + icon("reading") +
        "<h2>" + esc(dict.interests.reading.title) + "</h2><p>" + esc(dict.interests.reading.text) + "</p></article>" +
        '<article class="interest-card reveal">' + icon("dancing") +
        "<h2>" + esc(dict.interests.dancing.title) + "</h2><p>" + esc(dict.interests.dancing.text) + "</p></article>" +
        "</div></section>"
      );
    }
    if (page === "plans") {
      return (
        '<section class="section">' +
        "<h1>" + esc(dict.plans.title) + "</h1>" +
        '<p class="section-lead">' + esc(dict.plans.lead) + "</p>" +
        '<div class="steps">' +
        '<article class="step-card reveal"><span class="step-num" aria-hidden="true">1</span>' +
        "<h2>" + esc(dict.plans.now.title) + "</h2><p>" + esc(dict.plans.now.text) + "</p></article>" +
        '<article class="step-card reveal"><span class="step-num" aria-hidden="true">2</span>' +
        "<h2>" + esc(dict.plans.soon.title) + "</h2><p>" + esc(dict.plans.soon.text) + "</p></article>" +
        '<article class="step-card reveal"><span class="step-num" aria-hidden="true">3</span>' +
        "<h2>" + esc(dict.plans.dream.title) + "</h2><p>" + esc(dict.plans.dream.text) + "</p></article>" +
        "</div>" +
        '<blockquote class="pull-quote reveal"><p>' + esc(dict.plans.quote) + "</p></blockquote>" +
        "</section>"
      );
    }
    if (page === "contact") {
      return (
        '<section class="section">' +
        "<h1>" + esc(dict.contact.title) + "</h1>" +
        '<p class="section-lead">' + esc(dict.contact.lead) + "</p>" +
        '<div class="contact-card reveal">' +
        icon("instagram") +
        "<h2>" + esc(dict.contact.instagram.title) + "</h2>" +
        "<p>" + esc(dict.contact.instagram.text) + "</p>" +
        '<a class="btn btn-primary" href="https://instagram.com/rvuvunuly" rel="noopener noreferrer" target="_blank">' +
        esc(dict.contact.instagram.button) + "</a>" +
        "</div>" +
        '<div class="privacy-block reveal">' +
        "<h2>" + esc(dict.contact.privacy.title) + "</h2>" +
        "<p>" + esc(dict.contact.privacy.p1) + "</p>" +
        "<p>" + esc(dict.contact.privacy.p2) + "</p>" +
        "</div></section>"
      );
    }
    if (page === "notfound") {
      return (
        '<section class="section error-page">' +
        '<p class="error-code" aria-hidden="true">' + esc(dict.notFound.code) + "</p>" +
        "<h1>" + esc(dict.notFound.title) + "</h1>" +
        '<p class="section-lead">' + esc(dict.notFound.text) + "</p>" +
        '<a class="btn btn-primary" href="../index.html" data-go-home>' + esc(dict.notFound.back) + "</a>" +
        "</section>"
      );
    }
    return "";
  }

  function render() {
    var page = document.body.getAttribute("data-page");
    if (!page || page === "home") return;
    var dict = window.TRANSLATIONS[document.documentElement.lang] || window.TRANSLATIONS.kk;

    var headerTarget = document.getElementById("site-header-root");
    if (headerTarget) {
      headerTarget.innerHTML = headerHtml(dict);
      headerTarget.id = "";
    }
    var footerTarget = document.getElementById("site-footer-root");
    if (footerTarget) {
      footerTarget.innerHTML = footerHtml(dict);
      footerTarget.id = "";
    }
    var content = document.getElementById("page-content");
    if (content) content.innerHTML = pageHtml(page, dict);
  }

  render();
  document.addEventListener("langchange", render);
})();
