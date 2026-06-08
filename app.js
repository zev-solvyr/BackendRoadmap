/**
 * Backend Engineer Transition Roadmap — Application Logic
 */

const STORAGE_KEY = 'backend-roadmap-progress-v1';

// ===== State Management =====
let state = loadState();

function defaultTopicState() {
  return {
    explain: false,
    handsOn: false,
    interviewReady: false,
    status: 'not-started',
    notes: '',
    completionDate: '',
    updatedAt: null
  };
}

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.warn('Could not load saved progress', e);
  }
  return { topics: {}, handsOn: {}, projects: {}, collapsedPhases: {} };
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    showToast('Could not save progress — storage may be full');
  }
}

function getTopicState(topicId) {
  if (!state.topics[topicId]) {
    state.topics[topicId] = defaultTopicState();
  }
  return state.topics[topicId];
}

function updateTopic(topicId, updates) {
  const ts = getTopicState(topicId);
  Object.assign(ts, updates, { updatedAt: Date.now() });
  saveState();
  refreshAll();
}

// ===== Progress Calculations =====
function getTopicProgress(topicId) {
  const ts = getTopicState(topicId);
  let score = 0;
  if (ts.explain) score += 25;
  if (ts.handsOn) score += 25;
  if (ts.interviewReady) score += 25;
  if (ts.status === 'interview-ready') score += 25;
  else if (ts.status === 'practicing') score += 15;
  else if (ts.status === 'learning') score += 8;
  return Math.min(score, 100);
}

function isTopicComplete(topicId) {
  const ts = getTopicState(topicId);
  return ts.explain && ts.handsOn && ts.interviewReady && ts.status === 'interview-ready';
}

function getAllTopicsList() {
  return getAllTopics();
}

function computeStats() {
  const topics = getAllTopicsList();
  const total = topics.length;
  let completed = 0;
  let interviewReadyCount = 0;
  let totalProgress = 0;
  let interviewScore = 0;

  topics.forEach(t => {
    const ts = getTopicState(t.id);
    const prog = getTopicProgress(t.id);
    totalProgress += prog;
    if (isTopicComplete(t.id)) completed++;
    if (ts.status === 'interview-ready') interviewReadyCount++;
    if (ts.interviewReady) interviewScore++;
  });

  const overallCompletion = total ? Math.round(totalProgress / total) : 0;
  const interviewReadiness = total ? Math.round((interviewScore / total) * 100) : 0;

  // Backend readiness: weighted — phases 1-5 count more
  const phaseWeights = {
    'phase-1': 1.4, 'phase-2': 1.2, 'phase-3': 1.3, 'phase-4': 1.1,
    'phase-5': 1.2, 'phase-6': 0.8, 'phase-7': 0.9, 'phase-8': 1.0, 'phase-9': 0.7
  };
  let weightedSum = 0, weightTotal = 0;
  topics.forEach(t => {
    const w = phaseWeights[t.phaseId] || 1;
    weightedSum += getTopicProgress(t.id) * w;
    weightTotal += w;
  });
  const backendReadiness = weightTotal ? Math.round(weightedSum / weightTotal) : 0;

  return {
    total,
    completed,
    remaining: total - completed,
    overallCompletion,
    interviewReadiness,
    backendReadiness,
    interviewReadyCount
  };
}

function getPhaseProgress(phaseId) {
  const phase = PHASES.find(p => p.id === phaseId);
  if (!phase) return 0;
  const sum = phase.topics.reduce((acc, t) => acc + getTopicProgress(t.id), 0);
  return Math.round(sum / phase.topics.length);
}

function getReadinessLabel(pct) {
  if (pct >= 90) return 'Interview Ready';
  if (pct >= 70) return 'Strong Progress';
  if (pct >= 50) return 'On Track';
  if (pct >= 25) return 'Building Foundation';
  return 'Getting Started';
}

function getHandsOnProgress(item) {
  const phase = PHASES.find(p => p.id === item.phaseId);
  if (!phase) return 0;
  let topics = phase.topics;
  if (item.topicFilter) {
    topics = topics.filter(t => item.topicFilter.includes(t.id));
  }
  if (!topics.length) return 0;
  const sum = topics.reduce((acc, t) => acc + getTopicProgress(t.id), 0);
  return Math.round(sum / topics.length);
}

// ===== DOM Helpers =====
function $(sel) { return document.querySelector(sel); }
function $$(sel) { return document.querySelectorAll(sel); }

function showToast(msg) {
  const toast = $('#toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ===== Navigation =====
function initNavigation() {
  const navItems = $$('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', e => {
      e.preventDefault();
      const section = item.dataset.section;
      navigateTo(section);
      closeSidebar();
    });
  });

  $('#menuBtn').addEventListener('click', () => {
    $('#sidebar').classList.add('open');
    $('#sidebarOverlay').classList.add('open');
  });

  $('#sidebarClose').addEventListener('click', closeSidebar);
  $('#sidebarOverlay').addEventListener('click', closeSidebar);
}

function closeSidebar() {
  $('#sidebar').classList.remove('open');
  $('#sidebarOverlay').classList.remove('open');
}

function navigateTo(sectionId) {
  $$('.section').forEach(s => s.classList.remove('active'));
  $$('.nav-item').forEach(n => n.classList.remove('active'));
  const section = document.getElementById(sectionId);
  if (section) section.classList.add('active');
  const nav = document.querySelector(`[data-section="${sectionId}"]`);
  if (nav) nav.classList.add('active');
}

// ===== Search =====
function initSearch() {
  const input = $('#searchInput');
  input.addEventListener('input', () => applyFilters());
  document.addEventListener('keydown', e => {
    if (e.key === '/' && document.activeElement !== input) {
      e.preventDefault();
      input.focus();
    }
  });
}

function getSearchQuery() {
  return ($('#searchInput').value || '').trim().toLowerCase();
}

function topicMatchesSearch(topic, phase, query) {
  if (!query) return true;
  const ts = getTopicState(topic.id);
  return (
    topic.name.toLowerCase().includes(query) ||
    phase.title.toLowerCase().includes(query) ||
    (ts.notes && ts.notes.toLowerCase().includes(query))
  );
}

// ===== Dashboard =====
function renderDashboard() {
  const stats = computeStats();

  $('#overallCompletion').textContent = stats.overallCompletion + '%';
  $('#overallBar').style.width = stats.overallCompletion + '%';
  $('#topicsCompleted').textContent = stats.completed;
  $('#totalTopics').textContent = stats.total;
  $('#topicsRemaining').textContent = stats.remaining;
  $('#interviewScore').textContent = stats.interviewReadiness + '%';
  $('#interviewBar').style.width = stats.interviewReadiness + '%';
  $('#backendReadiness').textContent = stats.backendReadiness + '%';
  $('#backendBar').style.width = stats.backendReadiness + '%';
  $('#readinessBadge').textContent = getReadinessLabel(stats.backendReadiness);
  $('#sidebarReadiness').textContent = stats.backendReadiness + '%';

  // Phase progress
  const phaseList = $('#phaseProgressList');
  phaseList.innerHTML = PHASES.map(phase => {
    const pct = getPhaseProgress(phase.id);
    return `
      <div class="phase-progress-item">
        <div class="phase-progress-header">
          <span>${phase.icon} Phase ${phase.number}: ${phase.title}</span>
          <span>${pct}%</span>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>`;
  }).join('');

  // Current focus — in-progress topics
  const focusList = $('#currentFocus');
  const inProgress = getAllTopicsList()
    .filter(t => {
      const ts = getTopicState(t.id);
      return ts.status === 'learning' || ts.status === 'practicing';
    })
    .slice(0, 6);

  focusList.innerHTML = inProgress.length
    ? inProgress.map(t => {
        const ts = getTopicState(t.id);
        const statusOpt = STATUS_OPTIONS.find(s => s.value === ts.status);
        return `<div class="focus-item">
          <span>${escapeHtml(t.name)}</span>
          <span class="status-dot" style="background:${statusOpt?.color || '#64748b'}"></span>
        </div>`;
      }).join('')
    : '<div class="empty-state">Mark topics as Learning or Practicing to see focus items here.</div>';

  // Recent activity
  const recent = getAllTopicsList()
    .filter(t => getTopicState(t.id).updatedAt)
    .sort((a, b) => getTopicState(b.id).updatedAt - getTopicState(a.id).updatedAt)
    .slice(0, 5);

  $('#recentActivity').innerHTML = recent.length
    ? recent.map(t => {
        const ts = getTopicState(t.id);
        const ago = formatRelativeTime(ts.updatedAt);
        return `<div class="activity-item">
          <span>${escapeHtml(t.name)}</span>
          <span style="color:var(--text-muted);font-size:0.75rem">${ago}</span>
        </div>`;
      }).join('')
    : '<div class="empty-state">Updates will appear here as you track progress.</div>';
}

function formatRelativeTime(ts) {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

// ===== Roadmap =====
function initFilters() {
  const phaseFilter = $('#phaseFilter');
  PHASES.forEach(p => {
    const opt = document.createElement('option');
    opt.value = p.id;
    opt.textContent = `Phase ${p.number}: ${p.title}`;
    phaseFilter.appendChild(opt);
  });
  phaseFilter.addEventListener('change', applyFilters);
  $('#statusFilter').addEventListener('change', applyFilters);
}

function renderRoadmap() {
  const container = $('#roadmapContainer');
  const query = getSearchQuery();
  const phaseFilterVal = $('#phaseFilter')?.value || 'all';
  const statusFilterVal = $('#statusFilter')?.value || 'all';

  container.innerHTML = PHASES.map(phase => {
    if (phaseFilterVal !== 'all' && phase.id !== phaseFilterVal) return '';

    const collapsed = state.collapsedPhases[phase.id];
    const phasePct = getPhaseProgress(phase.id);
    const completedInPhase = phase.topics.filter(t => isTopicComplete(t.id)).length;

    const topicsHtml = phase.topics.map(topic => {
      const ts = getTopicState(topic.id);
      const matchesSearch = topicMatchesSearch(topic, phase, query);
      const matchesStatus = statusFilterVal === 'all' || ts.status === statusFilterVal;
      const hidden = !matchesSearch || !matchesStatus;
      const prog = getTopicProgress(topic.id);
      const statusOpt = STATUS_OPTIONS.find(s => s.value === ts.status);

      const checkBadges = [
        ts.explain ? '<span class="badge badge-check">Explain ✓</span>' : '',
        ts.handsOn ? '<span class="badge badge-check">Hands-On ✓</span>' : '',
        ts.interviewReady ? '<span class="badge badge-check">Interview ✓</span>' : ''
      ].filter(Boolean).join('');

      return `
        <div class="topic-card ${hidden ? 'hidden' : ''}" data-topic-id="${topic.id}">
          <div class="topic-header" data-toggle-topic="${topic.id}">
            <span class="topic-name">${escapeHtml(topic.name)}</span>
            <div class="topic-badges">${checkBadges}</div>
            <span class="badge" style="background:${statusOpt?.color}22;color:${statusOpt?.color};border:1px solid ${statusOpt?.color}44">${statusOpt?.label}</span>
            <span class="chevron">▼</span>
          </div>
          <div class="topic-body">
            <div class="learn-grid">
              <div class="learn-item"><h4>What is it?</h4><p>${escapeHtml(topic.learn.what)}</p></div>
              <div class="learn-item"><h4>Why was it introduced?</h4><p>${escapeHtml(topic.learn.why)}</p></div>
              <div class="learn-item"><h4>How does it work internally?</h4><p>${escapeHtml(topic.learn.how)}</p></div>
              <div class="learn-item"><h4>When should I use it?</h4><p>${escapeHtml(topic.learn.when)}</p></div>
              <div class="learn-item"><h4>Alternatives?</h4><p>${escapeHtml(topic.learn.alternatives)}</p></div>
            </div>

            <div class="checklist-group">
              <label class="check-item ${ts.explain ? 'checked' : ''}">
                <input type="checkbox" data-field="explain" data-topic="${topic.id}" ${ts.explain ? 'checked' : ''}>
                <span>Can I explain this to an interviewer for 2 minutes?</span>
              </label>
              <label class="check-item ${ts.handsOn ? 'checked' : ''}">
                <input type="checkbox" data-field="handsOn" data-topic="${topic.id}" ${ts.handsOn ? 'checked' : ''}>
                <span>Have I built something using this concept?</span>
              </label>
              <label class="check-item ${ts.interviewReady ? 'checked' : ''}">
                <input type="checkbox" data-field="interviewReady" data-topic="${topic.id}" ${ts.interviewReady ? 'checked' : ''}>
                <span>Can I answer common interview questions?</span>
              </label>
            </div>

            <div class="topic-progress-wrap">
              <div class="topic-progress-label"><span>Topic Progress</span><span>${prog}%</span></div>
              <div class="progress-bar"><div class="progress-fill green" style="width:${prog}%"></div></div>
            </div>

            <div class="topic-controls">
              <div class="control-group">
                <label>Status</label>
                <select data-field="status" data-topic="${topic.id}">
                  ${STATUS_OPTIONS.map(s => `<option value="${s.value}" ${ts.status === s.value ? 'selected' : ''}>${s.label}</option>`).join('')}
                </select>
              </div>
              <div class="control-group">
                <label>Completion Date</label>
                <input type="date" data-field="completionDate" data-topic="${topic.id}" value="${ts.completionDate || ''}">
              </div>
              <div class="control-group full">
                <label>Notes</label>
                <textarea data-field="notes" data-topic="${topic.id}" placeholder="Add personal notes, resources, interview questions...">${escapeHtml(ts.notes || '')}</textarea>
              </div>
            </div>
          </div>
        </div>`;
    }).join('');

    const visibleTopics = phase.topics.filter(t => {
      const ts = getTopicState(t.id);
      const ms = topicMatchesSearch(t, phase, query);
      const mst = statusFilterVal === 'all' || ts.status === statusFilterVal;
      return ms && mst;
    });

    if (phaseFilterVal === 'all' && visibleTopics.length === 0 && query) return '';

    return `
      <div class="phase-block ${collapsed ? 'collapsed' : ''}" data-phase-id="${phase.id}">
        <div class="phase-header" data-toggle-phase="${phase.id}">
          <div class="phase-header-left">
            <span class="phase-icon">${phase.icon}</span>
            <div>
              <div class="phase-title">Phase ${phase.number}: ${phase.title}</div>
              <div class="phase-meta">${completedInPhase}/${phase.topics.length} complete · ${phase.topics.length} topics</div>
            </div>
          </div>
          <div class="phase-header-right">
            <span class="phase-pct">${phasePct}%</span>
            <span class="chevron">▼</span>
          </div>
        </div>
        <div class="phase-topics">${topicsHtml}</div>
      </div>`;
  }).join('');

  bindRoadmapEvents();
}

function bindRoadmapEvents() {
  $$('[data-toggle-phase]').forEach(el => {
    el.addEventListener('click', () => {
      const phaseId = el.dataset.togglePhase;
      state.collapsedPhases[phaseId] = !state.collapsedPhases[phaseId];
      saveState();
      renderRoadmap();
    });
  });

  $$('[data-toggle-topic]').forEach(el => {
    el.addEventListener('click', () => {
      const card = el.closest('.topic-card');
      card.classList.toggle('expanded');
    });
  });

  $$('[data-field]').forEach(el => {
    const handler = () => {
      const topicId = el.dataset.topic;
      const field = el.dataset.field;
      let value;
      if (el.type === 'checkbox') value = el.checked;
      else value = el.value;

      const updates = { [field]: value };

      if (field === 'status' && value === 'interview-ready' && !getTopicState(topicId).completionDate) {
        updates.completionDate = new Date().toISOString().split('T')[0];
      }

      updateTopic(topicId, updates);

      if (el.type === 'checkbox') {
        el.closest('.check-item').classList.toggle('checked', el.checked);
      }
    };

    if (el.type === 'checkbox' || el.tagName === 'SELECT') {
      el.addEventListener('change', handler);
    } else {
      el.addEventListener('blur', handler);
    }
  });
}

function applyFilters() {
  renderRoadmap();
  renderInterview();
}

// ===== Hands-On =====
function renderHandsOn() {
  const mandatory = $('#mandatoryHandsOn');
  mandatory.innerHTML = MANDATORY_HANDS_ON.map(item => {
    const checked = state.handsOn[item.id] || false;
    const prog = getHandsOnProgress(item);
    return `
      <label class="ho-item ${checked ? 'done' : ''}">
        <input type="checkbox" data-ho="${item.id}" ${checked ? 'checked' : ''}>
        <span class="ho-label">${escapeHtml(item.label)}</span>
        <span class="ho-progress">${prog}%</span>
      </label>`;
  }).join('');

  const theory = $('#theoryFocus');
  theory.innerHTML = THEORY_FOCUS.map(item => {
    const checked = state.handsOn[item.id] || false;
    const prog = getHandsOnProgress(item);
    return `
      <label class="ho-item ${checked ? 'done' : ''}">
        <input type="checkbox" data-ho="${item.id}" ${checked ? 'checked' : ''}>
        <span class="ho-label">${escapeHtml(item.label)}</span>
        <span class="ho-progress">${prog}%</span>
      </label>`;
  }).join('');

  $$('[data-ho]').forEach(el => {
    el.addEventListener('change', () => {
      state.handsOn[el.dataset.ho] = el.checked;
      saveState();
      renderHandsOn();
    });
  });
}

// ===== Projects =====
function renderProjects() {
  const container = $('#projectsContainer');
  container.innerHTML = PROJECTS.map(project => {
    if (!state.projects[project.id]) state.projects[project.id] = {};
    const projState = state.projects[project.id];
    const doneCount = project.milestones.filter(m => projState[m.id]).length;
    const pct = Math.round((doneCount / project.milestones.length) * 100);

    const featuresHtml = project.features
      ? `<div class="project-section"><h3>Features</h3><div class="feature-tags">${project.features.map(f => `<span class="feature-tag">${escapeHtml(f)}</span>`).join('')}</div></div>`
      : '';

    const servicesHtml = project.services
      ? `<div class="project-section"><h3>Services</h3><div class="feature-tags">${project.services.map(s => `<span class="feature-tag">${escapeHtml(s)}</span>`).join('')}</div></div>`
      : '';

    const additionsHtml = project.additions
      ? `<div class="project-section"><h3>Add</h3><div class="feature-tags">${project.additions.map(a => `<span class="feature-tag">${escapeHtml(a)}</span>`).join('')}</div></div>`
      : '';

    const milestonesHtml = project.milestones.map(m => `
      <label class="milestone-item ${projState[m.id] ? 'done' : ''}">
        <input type="checkbox" data-project="${project.id}" data-milestone="${m.id}" ${projState[m.id] ? 'checked' : ''}>
        <span>${escapeHtml(m.label)}</span>
      </label>`).join('');

    return `
      <div class="project-card glass">
        <h2>${escapeHtml(project.title)}</h2>
        <p class="project-subtitle">${escapeHtml(project.subtitle)}</p>
        ${featuresHtml}${servicesHtml}${additionsHtml}
        <div class="project-section"><h3>Milestones</h3><div class="milestone-list">${milestonesHtml}</div></div>
        <div class="project-progress">
          <div class="topic-progress-label"><span>Project Progress</span><span>${pct}%</span></div>
          <div class="progress-bar"><div class="progress-fill blue" style="width:${pct}%"></div></div>
        </div>
      </div>`;
  }).join('');

  $$('[data-milestone]').forEach(el => {
    el.addEventListener('change', () => {
      const projId = el.dataset.project;
      const msId = el.dataset.milestone;
      if (!state.projects[projId]) state.projects[projId] = {};
      state.projects[projId][msId] = el.checked;
      saveState();
      renderProjects();
      showToast('Project milestone updated');
    });
  });
}

// ===== Interview Prep =====
function renderInterview() {
  const stats = computeStats();
  const statusCounts = { 'not-started': 0, learning: 0, practicing: 0, 'interview-ready': 0 };
  getAllTopicsList().forEach(t => {
    statusCounts[getTopicState(t.id).status]++;
  });

  $('#interviewStats').innerHTML = STATUS_OPTIONS.map(s => `
    <div class="interview-stat glass">
      <div class="count" style="color:${s.color}">${statusCounts[s.value]}</div>
      <div class="label">${s.label}</div>
    </div>`).join('');

  const query = getSearchQuery();
  const container = $('#interviewContainer');
  const topics = getAllTopicsList();

  container.innerHTML = `
    <div class="interview-row header">
      <span>Topic</span><span>Status</span><span>Progress</span><span>Completed</span><span>Notes</span>
    </div>
    ${topics.map(t => {
      const ts = getTopicState(t.id);
      const hidden = query && !topicMatchesSearch(t, { title: t.phaseTitle }, query);
      const prog = getTopicProgress(t.id);
      const statusOpt = STATUS_OPTIONS.find(s => s.value === ts.status);
      return `
        <div class="interview-row ${hidden ? 'hidden' : ''}" data-interview-topic="${t.id}">
          <div>
            <div class="interview-topic">${escapeHtml(t.name)}</div>
            <div class="interview-phase">Phase ${t.phaseNumber}: ${escapeHtml(t.phaseTitle)}</div>
          </div>
          <div>
            <select class="status-select" data-interview-status="${t.id}" style="border-color:${statusOpt?.color}44">
              ${STATUS_OPTIONS.map(s => `<option value="${s.value}" ${ts.status === s.value ? 'selected' : ''}>${s.label}</option>`).join('')}
            </select>
          </div>
          <div>
            <div class="progress-bar"><div class="progress-fill" style="width:${prog}%;background:${statusOpt?.color}"></div></div>
            <span style="font-size:0.75rem;color:var(--text-muted)">${prog}%</span>
          </div>
          <div style="font-size:0.8rem;color:var(--text-muted)">${ts.completionDate || '—'}</div>
          <div>
            <button class="notes-btn ${ts.notes ? 'has-notes' : ''}" data-notes="${t.id}">${ts.notes ? '📝 Notes' : '+ Notes'}</button>
          </div>
        </div>`;
    }).join('')}`;

  $$('[data-interview-status]').forEach(el => {
    el.addEventListener('change', () => {
      const updates = { status: el.value };
      if (el.value === 'interview-ready' && !getTopicState(el.dataset.interviewStatus).completionDate) {
        updates.completionDate = new Date().toISOString().split('T')[0];
      }
      updateTopic(el.dataset.interviewStatus, updates);
    });
  });

  $$('[data-notes]').forEach(el => {
    el.addEventListener('click', () => openNotesModal(el.dataset.notes));
  });
}

function openNotesModal(topicId) {
  const topic = getAllTopicsList().find(t => t.id === topicId);
  const ts = getTopicState(topicId);

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal">
      <h3>${escapeHtml(topic?.name || 'Topic')} — Notes</h3>
      <p>Phase ${topic?.phaseNumber}: ${escapeHtml(topic?.phaseTitle || '')}</p>
      <textarea id="modalNotes">${escapeHtml(ts.notes || '')}</textarea>
      <div class="modal-actions">
        <button class="btn btn-ghost" id="modalCancel">Cancel</button>
        <button class="btn btn-primary" id="modalSave">Save Notes</button>
      </div>
    </div>`;

  document.body.appendChild(overlay);

  overlay.querySelector('#modalCancel').addEventListener('click', () => overlay.remove());
  overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
  overlay.querySelector('#modalSave').addEventListener('click', () => {
    const notes = overlay.querySelector('#modalNotes').value;
    updateTopic(topicId, { notes });
    overlay.remove();
    showToast('Notes saved');
  });
}

// ===== Monthly Plan =====
function renderMonthly() {
  const container = $('#monthlyContainer');
  container.innerHTML = MONTHLY_PLAN.map((month, idx) => {
    const phaseMap = {
      'Core Java': 'phase-1', 'Collections': 'phase-1', 'Java 8': 'phase-1',
      'Multithreading': 'phase-1', 'SQL': 'phase-2', 'Spring Boot': 'phase-3',
      'REST APIs': 'phase-4', 'JPA/Hibernate': 'phase-5', 'Microservices': 'phase-6',
      'Spring Cloud': 'phase-7', 'Docker': 'phase-8'
    };

    let monthProgress = 0;
    if (idx < 3) {
      const relevantPhases = [...new Set(month.topics.map(t => phaseMap[t]).filter(Boolean))];
      if (relevantPhases.length) {
        monthProgress = Math.round(
          relevantPhases.reduce((acc, pid) => acc + getPhaseProgress(pid), 0) / relevantPhases.length
        );
      }
    } else {
      const proj1 = state.projects['project-1'] || {};
      const proj2 = state.projects['project-2'] || {};
      const p1Total = PROJECTS[0].milestones.length;
      const p2Total = PROJECTS[1].milestones.length;
      const p1Done = PROJECTS[0].milestones.filter(m => proj1[m.id]).length;
      const p2Done = PROJECTS[1].milestones.filter(m => proj2[m.id]).length;
      monthProgress = Math.round(((p1Done / p1Total) + (p2Done / p2Total)) / 2 * 100);
    }

    return `
      <div class="month-card glass">
        <div class="month-number">${month.title}</div>
        <div class="month-focus">${escapeHtml(month.focus)}</div>
        <div class="month-topics">
          ${month.topics.map(t => `<span class="month-topic-tag">${escapeHtml(t)}</span>`).join('')}
        </div>
        <ul class="month-goals">
          ${month.goals.map(g => `<li>${escapeHtml(g)}</li>`).join('')}
        </ul>
        <div class="month-progress">
          <div class="topic-progress-label"><span>Estimated Progress</span><span>${monthProgress}%</span></div>
          <div class="progress-bar"><div class="progress-fill" style="width:${monthProgress}%"></div></div>
        </div>
      </div>`;
  }).join('');
}

// ===== Export / Reset =====
function initActions() {
  $('#exportBtn').addEventListener('click', () => {
    const data = {
      exportedAt: new Date().toISOString(),
      stats: computeStats(),
      state
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backend-roadmap-progress-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Progress exported');
  });

  $('#resetBtn').addEventListener('click', () => {
    if (confirm('Reset ALL progress? This cannot be undone.')) {
      state = { topics: {}, handsOn: {}, projects: {}, collapsedPhases: {} };
      saveState();
      refreshAll();
      showToast('Progress reset');
    }
  });
}

function refreshAll() {
  renderDashboard();
  renderRoadmap();
  renderHandsOn();
  renderProjects();
  renderInterview();
  renderMonthly();
}

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initSearch();
  initFilters();
  initActions();
  refreshAll();
});
