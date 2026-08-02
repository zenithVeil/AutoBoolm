document.addEventListener('DOMContentLoaded', () => {
  const profile = AutiBloom.requireProfileOrRedirect();
  if (!profile) return;

  AutiBloom.initTopbar('chat');

  const messagesEl = document.getElementById('chatMessages');
  const inputEl = document.getElementById('userInput');
  const calmBtn = document.getElementById('calmToggle');
  const nameEl = document.getElementById('displayBabyName');
  const ageEl = document.getElementById('displayBabyAge');

  if (nameEl) nameEl.textContent = profile.babyName || 'Baby';
  if (ageEl) ageEl.textContent = AutiBloom.babyAgeLabel(profile.babyAge);

  const startedCalm = AutiBloom.applyCalmModePreference();
  if (calmBtn) calmBtn.setAttribute('aria-pressed', String(startedCalm));

  window.toggleCalmMode = function () {
    const isCalm = AutiBloom.toggleCalmMode();
    if (calmBtn) calmBtn.setAttribute('aria-pressed', String(isCalm));
  };

  function addMessage(html, sender, danger) {
    const div = document.createElement('div');
    div.className = `message ${sender}${danger ? ' danger' : ''}`;
    div.innerHTML = html;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return div;
  }

  function addUserMessage(text) {
    const div = document.createElement('div');
    div.textContent = text;
    addMessage(div.innerHTML, 'user');
  }

  let stepListCounter = 0;

  function renderTopic(topicKey, topic) {
    const paras = topic.lines.map(l => `<p>${escapeHtml(l)}</p>`).join('');
    let extra = '';

    if (topic.isCheckin) {
      const buttons = Object.keys(AutiBloomResponses.MOOD_LABELS).map(mood =>
        `<button data-mood="${mood}">${escapeHtml(AutiBloomResponses.MOOD_LABELS[mood])}</button>`
      ).join('');
      extra = `<div class="mood-buttons">${buttons}</div>`;
    } else if (topic.steps && topic.steps.length) {
      const listId = `steps-${topicKey}-${++stepListCounter}`;
      const state = AutiBloomChecklists.getState(topicKey, topic.steps.length);
      const items = topic.steps.map((step, i) => {
        const checked = state[i];
        return `<li class="${checked ? 'checked' : ''}">
          <input type="checkbox" id="${listId}-${i}" data-topic="${topicKey}" data-index="${i}" data-total="${topic.steps.length}" ${checked ? 'checked' : ''}>
          <label for="${listId}-${i}">${escapeHtml(step)}</label>
        </li>`;
      }).join('');
      const doneCount = state.filter(Boolean).length;
      extra = `<ul class="step-list" data-listid="${listId}">${items}</ul>
        <div class="step-progress" data-progress-for="${listId}">${doneCount}/${topic.steps.length} steps done today</div>`;

      if (topicKey === 'routine') {
        const schedule = AutiBloomResponses.getScheduleForAge(profile.babyAge);
        if (schedule) {
          const rows = schedule.items.map(i => `<p>${escapeHtml(i)}</p>`).join('');
          extra += `<p style="margin-top:14px;"><strong>${escapeHtml(schedule.label)}</strong></p>${rows}
            <p class="muted" style="margin-top:6px;font-size:0.82rem;">A starting point, not a rule — drift is normal.</p>`;
        }
      }
    }

    const div = addMessage(`<span class="topic-title">${escapeHtml(topic.title)}</span>${paras}${extra}`, 'bot', !!topic.danger);
    AutiBloom.logEvent('topic', topic.title);

    if (topic.isCheckin) {
      div.querySelectorAll('.mood-buttons button').forEach(btn => {
        btn.addEventListener('click', () => handleMoodPick(btn.dataset.mood, btn.textContent));
      });
    } else if (topic.steps && topic.steps.length) {
      div.querySelectorAll('.step-list input[type="checkbox"]').forEach(cb => {
        cb.addEventListener('change', () => {
          const tKey = cb.dataset.topic;
          const idx = Number(cb.dataset.index);
          const total = Number(cb.dataset.total);
          AutiBloomChecklists.setStepChecked(tKey, idx, cb.checked, total);
          cb.closest('li').classList.toggle('checked', cb.checked);
          const list = div.querySelector('.step-list');
          const doneCount = list.querySelectorAll('input[type="checkbox"]:checked').length;
          const progressEl = div.querySelector('[data-progress-for]');
          if (progressEl) progressEl.textContent = `${doneCount}/${total} steps done today`;
        });
      });
    }
  }

  function handleMoodPick(mood, label) {
    addUserMessage(label.replace(/^\S+\s/, '')); // strip emoji for the user bubble
    const response = AutiBloomResponses.getMoodResponse(mood);
    const typingEl = showTyping();
    setTimeout(() => {
      typingEl.remove();
      addMessage(`<p>${escapeHtml(response)}</p>`, 'bot');
      AutiBloom.logEvent('checkin', label);
    }, 380 + Math.random() * 260);
  }

  function showTyping() {
    const div = document.createElement('div');
    div.className = 'message bot';
    div.innerHTML = '<span class="typing-dots"><span></span><span></span><span></span></span>';
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return div;
  }

  function escapeHtml(s) {
    const d = document.createElement('div');
    d.textContent = s;
    return d.innerHTML;
  }

  function respondWithTopic(key, topic) {
    const typingEl = showTyping();
    const delay = 380 + Math.random() * 260;
    setTimeout(() => {
      typingEl.remove();
      renderTopic(key, topic);
    }, delay);
  }

  window.quickAction = function (key) {
    const topic = AutiBloomResponses.getTopic(key);
    if (!topic) return;
    addUserMessage(topic.title);
    respondWithTopic(key, topic);
  };

  window.sendMessage = function () {
    const text = inputEl.value.trim();
    if (!text) return;
    addUserMessage(text);
    inputEl.value = '';

    const matched = AutiBloomResponses.matchFreeText(text);
    const typingEl = showTyping();
    setTimeout(() => {
      typingEl.remove();
      if (matched) {
        renderTopic(matched.key, matched.topic);
      } else {
        addMessage(`<p>${escapeHtml(AutiBloomResponses.randomFallback())}</p>`, 'bot');
      }
    }, 380 + Math.random() * 260);
  };

  inputEl.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') window.sendMessage();
  });
});
