document.addEventListener('DOMContentLoaded', () => {
  const profile = AutiBloom.requireProfileOrRedirect();
  if (!profile) return;
  AutiBloom.initTopbar('growth');

  const GROWTH_KEY = 'autibloom_growth_log';
  const CHECKUP_KEY = 'autibloom_checkups';

  function read(key) {
    try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : []; }
    catch { return []; }
  }
  function write(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* ignore */ }
  }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function escapeHtml(s) {
    const d = document.createElement('div'); d.textContent = s == null ? '' : String(s); return d.innerHTML;
  }
  function fmtDate(iso) {
    if (!iso) return '';
    const d = new Date(iso + 'T00:00:00');
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  }

  /* ---------- Growth log ---------- */
  const growthForm = document.getElementById('growthForm');
  const growthTableBody = document.getElementById('growthTableBody');
  const growthEmpty = document.getElementById('growthEmpty');

  function renderGrowth() {
    const entries = read(GROWTH_KEY).sort((a, b) => b.date.localeCompare(a.date));
    growthEmpty.style.display = entries.length ? 'none' : 'block';
    growthTableBody.innerHTML = entries.map(e => `
      <tr>
        <td>${escapeHtml(fmtDate(e.date))}</td>
        <td>${e.weight ? escapeHtml(e.weight) + ' kg' : '—'}</td>
        <td>${e.height ? escapeHtml(e.height) + ' cm' : '—'}</td>
        <td>${e.head ? escapeHtml(e.head) + ' cm' : '—'}</td>
        <td>${escapeHtml(e.notes || '')}</td>
        <td><button class="btn btn-ghost btn-sm" data-delete-growth="${e.id}">Delete</button></td>
      </tr>
    `).join('');
  }

  growthForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const date = document.getElementById('growthDate').value;
    if (!date) return;
    const entry = {
      id: uid(),
      date,
      weight: document.getElementById('growthWeight').value.trim(),
      height: document.getElementById('growthHeight').value.trim(),
      head: document.getElementById('growthHead').value.trim(),
      notes: document.getElementById('growthNotes').value.trim(),
    };
    const entries = read(GROWTH_KEY);
    entries.push(entry);
    write(GROWTH_KEY, entries);
    AutiBloom.logEvent('growth', `Growth entry added (${fmtDate(date)})`);
    growthForm.reset();
    setDefaultDates();
    renderGrowth();
  });

  growthTableBody.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-delete-growth]');
    if (!btn) return;
    const id = btn.dataset.deleteGrowth;
    write(GROWTH_KEY, read(GROWTH_KEY).filter(x => x.id !== id));
    renderGrowth();
  });

  /* ---------- Checkups ---------- */
  const checkupForm = document.getElementById('checkupForm');
  const checkupList = document.getElementById('checkupList');
  const checkupEmpty = document.getElementById('checkupEmpty');

  function renderCheckups() {
    const items = read(CHECKUP_KEY).sort((a, b) => a.date.localeCompare(b.date));
    checkupEmpty.style.display = items.length ? 'none' : 'block';
    checkupList.innerHTML = items.map(c => `
      <li class="checkup-item ${c.done ? 'done' : ''}">
        <label class="checkup-check">
          <input type="checkbox" data-toggle-checkup="${c.id}" ${c.done ? 'checked' : ''}>
          <span>
            <strong>${escapeHtml(c.name)}</strong>
            <span class="muted"> · ${escapeHtml(fmtDate(c.date))}</span>
            ${c.notes ? `<br><span class="muted">${escapeHtml(c.notes)}</span>` : ''}
          </span>
        </label>
        <button class="btn btn-ghost btn-sm" data-delete-checkup="${c.id}">Delete</button>
      </li>
    `).join('');
  }

  checkupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const date = document.getElementById('checkupDate').value;
    const name = document.getElementById('checkupName').value.trim();
    if (!date || !name) return;
    const entry = {
      id: uid(),
      name,
      date,
      notes: document.getElementById('checkupNotes').value.trim(),
      done: false,
    };
    const items = read(CHECKUP_KEY);
    items.push(entry);
    write(CHECKUP_KEY, items);
    AutiBloom.logEvent('checkup', `Checkup scheduled: ${name}`);
    checkupForm.reset();
    setDefaultDates();
    renderCheckups();
  });

  checkupList.addEventListener('click', (e) => {
    const del = e.target.closest('[data-delete-checkup]');
    if (del) {
      write(CHECKUP_KEY, read(CHECKUP_KEY).filter(x => x.id !== del.dataset.deleteCheckup));
      renderCheckups();
      return;
    }
    const toggle = e.target.closest('[data-toggle-checkup]');
    if (toggle) {
      const items = read(CHECKUP_KEY);
      const item = items.find(x => x.id === toggle.dataset.toggleCheckup);
      if (item) { item.done = toggle.checked; write(CHECKUP_KEY, items); renderCheckups(); }
    }
  });

  function setDefaultDates() {
    const today = new Date().toISOString().slice(0, 10);
    const gd = document.getElementById('growthDate');
    const cd = document.getElementById('checkupDate');
    if (gd && !gd.value) gd.value = today;
    if (cd && !cd.value) cd.value = today;
  }

  setDefaultDates();
  renderGrowth();
  renderCheckups();
});
