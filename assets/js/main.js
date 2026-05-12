/**
 * main.js — Interactive functionality for SNAD TECH AI Handbook
 */
(function () {
  'use strict';

  let initialized = false;

  async function init() {
    if (initialized) return;
    initialized = true;

    setupLangSwitcher();
    setupNavScroll();
    setupHamburger();
    setupProgressBar();
    setupBackToTop();
    setupSmoothScroll();

    // Load initial language (saved or default: ar)
    let savedLang = 'ar';
    try { savedLang = localStorage.getItem('snad_lang') || 'ar'; } catch(e) {}
    await I18N.apply(savedLang);
    setLockButtonLabel(savedLang);
    setupSectionObserver();
  }

  window.initHandbook = init;

  // ---- Language Switcher ----
  function setupLangSwitcher() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const lang = btn.dataset.lang;
        if (lang) {
          I18N.apply(lang).then(() => setLockButtonLabel(lang));
        }
      });
    });
  }

  function setLockButtonLabel(lang) {
    const lockButton = document.getElementById('lock-page');
    if (!lockButton) return;
    lockButton.textContent = lang === 'ar' ? 'قفل' : lang === 'zh' ? '锁定' : 'Lock';
  }

  // ---- Navbar Scroll Effect ----
  function setupNavScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          navbar.classList.toggle('scrolled', window.scrollY > 40);
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  // ---- Hamburger / Mobile Nav ----
  function setupHamburger() {
    const btn = document.querySelector('.hamburger');
    const nav = document.getElementById('mobile-nav');
    if (!btn || !nav) return;
    btn.addEventListener('click', () => {
      btn.classList.toggle('open');
      nav.classList.toggle('open');
    });
    // Close on outside click
    document.addEventListener('click', e => {
      if (!btn.contains(e.target) && !nav.contains(e.target)) {
        btn.classList.remove('open');
        nav.classList.remove('open');
      }
    });
  }

  // ---- Reading Progress Bar ----
  function setupProgressBar() {
    const bar = document.getElementById('progress-bar');
    if (!bar) return;
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = progress + '%';
    }, { passive: true });
  }

  // ---- Back to Top ----
  function setupBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;
    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 600);
    }, { passive: true });
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---- Active Nav Link (Intersection Observer) ----
  function setupSectionObserver() {
    const sections = document.querySelectorAll('section[id], div[id]');
    const navLinks = document.querySelectorAll('#nav-links a');
    if (!navLinks.length) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(a => {
            a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { rootMargin: '-60px 0px -70% 0px' });

    sections.forEach(s => observer.observe(s));
  }

  // ---- Smooth Scroll for anchor links ----
  function setupSmoothScroll() {
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        const offset = 72;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  }

})();
