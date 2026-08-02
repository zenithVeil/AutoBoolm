/* ============================================================
   AutiBloom — checklist state
   Tracks which steps are ticked, per topic, per day.
   Stored on-device only, keyed by date so each day starts fresh.
   ============================================================ */

const AutiBloomChecklists = (() => {
  const STORE_KEY = 'autibloom_checklists';

  function todayKey() {
    return new Date().toISOString().slice(0, 10); // YYYY-MM-DD
  }

  function readStore() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch { return {}; }
  }

  function writeStore(store) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch { /* ignore */ }
  }

  // Returns an array of booleans matching stepCount, for topicKey today.
  function getState(topicKey, stepCount) {
    const store = readStore();
    const day = store[todayKey()] || {};
    const saved = day[topicKey] || [];
    const state = new Array(stepCount).fill(false);
    for (let i = 0; i < Math.min(stepCount, saved.length); i++) state[i] = !!saved[i];
    return state;
  }

  function setStepChecked(topicKey, index, checked, stepCount) {
    const store = readStore();
    const key = todayKey();
    if (!store[key]) store[key] = {};
    const state = getState(topicKey, stepCount);
    state[index] = checked;
    store[key][topicKey] = state;
    writeStore(store);
    return state;
  }

  // Summary across all topics for today: [{ topicKey, done, total }]
  function getTodaySummary(topicDefs) {
    const store = readStore();
    const day = store[todayKey()] || {};
    return Object.keys(topicDefs).map((key) => {
      const total = (topicDefs[key].steps || []).length;
      if (!total) return null;
      const saved = day[key] || [];
      const done = saved.filter(Boolean).length;
      return { topicKey: key, title: topicDefs[key].title, done, total };
    }).filter(Boolean);
  }

  return { getState, setStepChecked, getTodaySummary, todayKey };
})();
