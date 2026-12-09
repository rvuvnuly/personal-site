/* Language switching: URL ?lang=  ->  localStorage  ->  default Kazakh. */
(function () {
  var SUPPORTED = ['kk', 'ru', 'en'];
  var DEFAULT = 'kk';
  var T = window.TRANSLATIONS;
  var page = document.body.getAttribute('data-page');

  function getLang() {
    var q = new URLSearchParams(window.location.search).get('lang');
    if (SUPPORTED.indexOf(q) !== -1) return q;
    try {
      var s = localStorage.getItem('lang');
      if (SUPPORTED.indexOf(s) !== -1) return s;
    } catch (e) { /* storage blocked: use default */ }
    return DEFAULT;
  }

  function setLanguage(lang) {
    var dict = T[lang] || T[DEFAULT];
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n')];
      if (v !== undefined) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-label]').forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n-label')];
      if (v !== undefined) el.setAttribute('aria-label', v);
    });

    document.title = dict['t.' + page];
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', dict['d.' + page]);

    document.querySelectorAll('.lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    document.querySelectorAll('a[data-page-link]').forEach(function (a) {
      a.setAttribute('href', a.getAttribute('data-page-link') + '?lang=' + lang);
    });

    try { localStorage.setItem('lang', lang); } catch (e) { /* ignore */ }
    if (window.history && history.replaceState) {
      history.replaceState(null, '', window.location.pathname + '?lang=' + lang);
    }
  }

  function init() {
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.addEventListener('click', function () { setLanguage(b.getAttribute('data-lang')); });
    });
    setLanguage(getLang());
  }
  window.setLanguage = setLanguage;
  init();
})();
