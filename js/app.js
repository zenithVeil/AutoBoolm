/* ============================================================
   AutiBloom — shared app logic
   Everything is stored on-device (localStorage). No servers,
   no accounts, no data leaving the browser. That's a deliberate
   privacy choice, not a limitation to apologize for.
   ============================================================ */

const AutiBloom = (() => {
  const PROFILE_KEY = 'autibloom_profile';
  const CALM_KEY = 'autibloom_calm_mode';
  const LOG_KEY = 'autibloom_log';

  function getProfile() {
    try {
      const raw = localStorage.getItem(PROFILE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  }

  function saveProfile(profile) {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  }

  function clearProfile() {
    localStorage.removeItem(PROFILE_KEY);
  }

  function requireProfileOrRedirect() {
    const p = getProfile();
    if (!p) {
      window.location.href = 'login.html';
      return null;
    }
    return p;
  }

  function babyAgeLabel(ageInMonths) {
    const n = Number(ageInMonths);
    if (!n && n !== 0) return 'your baby';
    if (n < 1) return 'newborn';
    if (n === 1) return '1 month old';
    if (n < 24) return `${n} months old`;
    const years = Math.floor(n / 12);
    return years === 1 ? '1 year old' : `${years} years old`;
  }

  function applyCalmModePreference() {
    const isCalm = localStorage.getItem(CALM_KEY) === 'true';
    document.body.classList.toggle('calm-mode', isCalm);
    return isCalm;
  }

  function toggleCalmMode() {
    const isCalm = !document.body.classList.contains('calm-mode');
    document.body.classList.toggle('calm-mode', isCalm);
    localStorage.setItem(CALM_KEY, String(isCalm));
    return isCalm;
  }

  function logEvent(type, note) {
    try {
      const raw = localStorage.getItem(LOG_KEY);
      const log = raw ? JSON.parse(raw) : [];
      log.unshift({ type, note: note || '', at: new Date().toISOString() });
      localStorage.setItem(LOG_KEY, JSON.stringify(log.slice(0, 50)));
    } catch { /* storage full or unavailable — fail silently, non-critical */ }
  }

  function getLog() {
    try {
      const raw = localStorage.getItem(LOG_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  }

  function initTopbar(activePage) {
    document.querySelectorAll('nav.topnav a').forEach(a => {
      if (a.dataset.page === activePage) a.classList.add('active');
    });
    const profile = getProfile();
    const nameEl = document.querySelector('[data-profile-name]');
    if (nameEl && profile) nameEl.textContent = profile.parentName || 'friend';
  }

  const BREATH_PHASES = [
    { label: 'Breathe in…', ms: 4000 },
    { label: 'Hold…', ms: 1600 },
    { label: 'Breathe out…', ms: 4000 },
    { label: 'Rest…', ms: 1600 },
  ];

  function startBreathingCycle(labelEl) {
    if (!labelEl) return () => {};
    let i = 0;
    let stopped = false;
    function tick() {
      if (stopped) return;
      labelEl.textContent = BREATH_PHASES[i].label;
      const ms = BREATH_PHASES[i].ms;
      i = (i + 1) % BREATH_PHASES.length;
      setTimeout(tick, ms);
    }
    tick();
    return () => { stopped = true; };
  }

  return {
    getProfile, saveProfile, clearProfile, requireProfileOrRedirect,
    babyAgeLabel, applyCalmModePreference, toggleCalmMode,
    logEvent, getLog, initTopbar, startBreathingCycle,
  };
})();

document.addEventListener('DOMContentLoaded', () => {
  AutiBloom.applyCalmModePreference();
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {
      /* offline support is a nice-to-have — never block the app on it */
    });
  });
}
