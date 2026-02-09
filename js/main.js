/* ============================
   NCU MIBRS - Main JavaScript
   ============================ */

(function () {
  'use strict';

  // --- Language Toggle ---
  const LANG_KEY = 'ncumibrs-lang';

  function setLanguage(lang) {
    document.body.classList.toggle('lang-en', lang === 'en');
    localStorage.setItem(LANG_KEY, lang);

    document.querySelectorAll('.lang-switcher .btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-TW';
  }

  function initLanguage() {
    var saved = localStorage.getItem(LANG_KEY) || 'zh';
    setLanguage(saved);

    document.querySelectorAll('.lang-switcher .btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLanguage(this.dataset.lang);
      });
    });
  }

  // --- Navbar Scroll Effect ---
  function initNavbarScroll() {
    var navbar = document.querySelector('.navbar');
    if (!navbar) return;

    window.addEventListener('scroll', function () {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  // --- Back to Top Button ---
  function initBackToTop() {
    var btn = document.querySelector('.back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', function () {
      btn.classList.toggle('show', window.scrollY > 400);
    });

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --- Scroll Animations ---
  function initScrollAnimations() {
    var elements = document.querySelectorAll('.fade-in');
    if (!elements.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  // --- Close mobile nav on link click ---
  function initMobileNavClose() {
    var navLinks = document.querySelectorAll('.navbar-nav .nav-link:not(.dropdown-toggle)');
    var navCollapse = document.querySelector('.navbar-collapse');
    if (!navCollapse) return;

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        if (navCollapse.classList.contains('show')) {
          var toggler = document.querySelector('.navbar-toggler');
          if (toggler) toggler.click();
        }
      });
    });
  }

  // --- Init ---
  document.addEventListener('DOMContentLoaded', function () {
    initLanguage();
    initNavbarScroll();
    initBackToTop();
    initScrollAnimations();
    initMobileNavClose();
  });
})();
