/**
 * auth.js — Lightweight front-end access lock for SNAD TECH AI Handbook
 */
(function () {
  'use strict';

  const ACCESS_PASSWORD = 'solviktech';
  const SESSION_KEY = 'snad_ai_unlocked';

  document.addEventListener('DOMContentLoaded', initAuth);

  function initAuth() {
    const authScreen = document.getElementById('auth-screen');
    const appShell = document.getElementById('app-shell');
    const form = document.getElementById('auth-form');
    const passwordInput = document.getElementById('auth-password');
    const error = document.getElementById('auth-error');
    const lockButton = document.getElementById('lock-page');

    if (!authScreen || !appShell) return;

    if (isUnlocked()) {
      unlock(authScreen, appShell);
    } else {
      passwordInput?.focus();
    }

    form?.addEventListener('submit', event => {
      event.preventDefault();
      const value = passwordInput ? passwordInput.value : '';

      if (value === ACCESS_PASSWORD) {
        try { sessionStorage.setItem(SESSION_KEY, 'true'); } catch (e) {}
        if (error) error.textContent = '';
        unlock(authScreen, appShell);
        return;
      }

      if (error) error.textContent = 'Incorrect password. Please try again.';
      if (passwordInput) {
        passwordInput.value = '';
        passwordInput.focus();
      }
    });

    lockButton?.addEventListener('click', lock);
    window.lockSnadHandbook = lock;
  }

  function isUnlocked() {
    try {
      return sessionStorage.getItem(SESSION_KEY) === 'true';
    } catch (e) {
      return false;
    }
  }

  function unlock(authScreen, appShell) {
    authScreen.classList.add('hidden');
    appShell.classList.remove('locked');
    appShell.removeAttribute('aria-hidden');
    document.body.classList.add('is-unlocked');

    if (typeof window.initHandbook === 'function') {
      window.initHandbook();
    }
  }

  function lock() {
    try { sessionStorage.removeItem(SESSION_KEY); } catch (e) {}
    window.location.reload();
  }
})();
