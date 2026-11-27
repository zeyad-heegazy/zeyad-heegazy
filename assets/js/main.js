/* main.js — language switch, mobile menu, scroll-spy, hero typing, copy button.
   Plain script (no modules) so the site also works when opened from disk. */
(function () {
  'use strict';

  var STORAGE_KEY = 'portfolio-lang';
  var DEFAULT_LANG = 'en';
  var SUPPORTED = ['en', 'ar'];

  var root = document.documentElement;
  var dict = window.I18N || {};
  var lang = DEFAULT_LANG;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- Storage (safe) ---------- */
  function readSaved() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function save(value) {
    try { localStorage.setItem(STORAGE_KEY, value); } catch (e) { /* ignore */ }
  }

  /* ---------- i18n ---------- */
  function t(key) {
    var cur = dict[lang] && dict[lang][key];
    if (cur !== undefined) return cur;
    var fallback = dict[DEFAULT_LANG] && dict[DEFAULT_LANG][key];
    return fallback !== undefined ? fallback : key;
  }

  var nav = $('#site-nav');
  var menuBtn = $('#menu-toggle');
  var menuLabel = $('#menu-label');
  var langBtn = $('#lang-toggle');

  function updateMenuLabel() {
    var open = nav.classList.contains('is-open');
    menuLabel.textContent = t(open ? 'menu.close' : 'menu.open');
    menuBtn.setAttribute('aria-expanded', String(open));
  }

  function applyLanguage(next) {
    if (SUPPORTED.indexOf(next) === -1) next = DEFAULT_LANG;
    lang = next;

    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';

    $$('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });

    // data-i18n-attr="aria-label:nav.label;alt:hero.portrait"
    $$('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var parts = pair.split(':');
        if (parts.length === 2) el.setAttribute(parts[0].trim(), t(parts[1].trim()));
      });
    });

    document.title = t('meta.title');
    var desc = $('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta.description'));

    // the toggle text is written in the *other* language
    var toggleText = $('[data-i18n="lang.toggle"]', langBtn);
    if (toggleText) toggleText.setAttribute('lang', lang === 'ar' ? 'en' : 'ar');

    updateMenuLabel();
    save(lang);
  }

  langBtn.addEventListener('click', function () {
    applyLanguage(lang === 'en' ? 'ar' : 'en');
  });

  /* ---------- Mobile menu ---------- */
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    updateMenuLabel();
  }

  menuBtn.addEventListener('click', function () {
    setMenu(!nav.classList.contains('is-open'));
  });
  $$('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () { setMenu(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      setMenu(false);
      menuBtn.focus();
    }
  });
  window.matchMedia('(min-width: 901px)').addEventListener('change', function (e) {
    if (e.matches) setMenu(false);
  });

  /* ---------- Scroll-spy ---------- */
  (function initSpy() {
    if (!('IntersectionObserver' in window)) return;
    var links = $$('.nav-link');
    var byId = {};
    links.forEach(function (l) { byId[l.getAttribute('href').slice(1)] = l; });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (l) { l.removeAttribute('aria-current'); });
        if (byId[entry.target.id]) byId[entry.target.id].setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    $$('main section[id]').forEach(function (s) { io.observe(s); });
  })();

  /* ---------- Copy email ---------- */
  $$('[data-copy]').forEach(function (btn) {
    var timer;
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var done = function () {
        btn.textContent = t('contact.copied');
        clearTimeout(timer);
        timer = setTimeout(function () { btn.textContent = t('contact.copy'); }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else {
        fallback();
      }
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); } catch (e) { /* ignore */ }
        document.body.removeChild(ta);
      }
    });
  });

  /* ---------- Hero: typed terminal commands ---------- */
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  async function runHero() {
    var steps = $$('.step[data-step]');
    var idle = $('.step[data-idle]');
    var caret = document.createElement('span');
    caret.className = 'caret';
    caret.setAttribute('aria-hidden', 'true');

    function showAll() {
      steps.forEach(function (s) { s.classList.add('is-done'); });
      idle.classList.add('is-active');
      $('.cmd', idle).appendChild(caret);
    }

    if (reduceMotion.matches) { showAll(); return; }

    var skipped = false;
    function skip() { skipped = true; }
    window.addEventListener('pointerdown', skip, { once: true });
    window.addEventListener('keydown', skip, { once: true });

    await sleep(350);

    for (var i = 0; i < steps.length; i++) {
      var step = steps[i];
      var cmd = $('.cmd', step);
      var target = $('.cmd-text', step);
      var text = target.textContent;

      target.textContent = '';
      step.classList.add('is-active');
      cmd.appendChild(caret);

      for (var c = 0; c < text.length; c++) {
        if (skipped) { target.textContent = text; break; }
        target.textContent += text.charAt(c);
        await sleep(45 + Math.random() * 45);
      }

      if (!skipped) await sleep(220);
      step.classList.add('is-done');
      if (!skipped) await sleep(260);
    }

    idle.classList.add('is-active');
    $('.cmd', idle).appendChild(caret);
  }

  /* ---------- Init ---------- */
  var saved = readSaved();
  applyLanguage(SUPPORTED.indexOf(saved) !== -1 ? saved : DEFAULT_LANG);
  runHero();
})();
