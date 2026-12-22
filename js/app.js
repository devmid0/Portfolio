import { PROFILE, METRICS, PROJECTS, SKILL_CATEGORIES, RECRUITER_ROLES, UI_TEXT } from './data.js';
import { sound } from './sound.js';
import { DemoController } from './demos.js';
import { initCaseStudies } from './case-studies.js';

const ICONS = {
  search: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  wifiOff: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/></svg>',
  volume2: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
  volumeX: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>',
  sun: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
  moon: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
  mapPin: '<svg class="svg-icon" style="width:14px;height:14px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  clock: '<svg class="svg-icon" style="width:14px;height:14px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  play: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
  printer: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/></svg>',
  mail: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
  messageCircle: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>',
  copy: '<svg class="svg-icon" style="width:14px;height:14px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  arrowUpRight: '<svg class="svg-icon" style="width:14px;height:14px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>',
  bookOpen: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
  workflow: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/></svg>',
  building: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>',
  briefcase: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
  wallet: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>',
  layers: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
  checkSquare: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
  dumbbell: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m6.5 6.5 11 11"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/><path d="m18 22 4-4"/><path d="m2 6 4-4"/><path d="m3 10 7-7"/><path d="m14 21 7-7"/></svg>'
};

const state = {
  lang: 'en',
  theme: localStorage.getItem('devmido_theme_v4') || 'dark',
  activeProject: 'mehrab',
  phoneProject: 'mehrab',
  selectedSkill: null,
  activeRole: 'frontend',
  offlineSim: false,
  cmdOpen: false,
  cmdQuery: '',
  cmdIndex: 0
};

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

const demos = new DemoController(showToast);

function t(key) {
  return UI_TEXT[state.lang][key] || key;
}

function applyDocumentMeta() {
  document.documentElement.lang = 'en';
  document.documentElement.dir = 'ltr';
  document.documentElement.dataset.theme = state.theme;
  document.body.classList.toggle('offline-sim-on', state.offlineSim);
}

function updateEgyptClock() {
  const el = document.getElementById('egypt-clock');
  if (!el) return;
  try {
    const now = new Date();
    const formatted = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Cairo',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).format(now);
    el.textContent = `${formatted} EET`;
  } catch {
    el.textContent = new Date().toTimeString().slice(0, 8);
  }
}

function renderTopbar() {
  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setText('offline-banner-text', t('offlineActive'));
  setText('offline-banner-exit', 'Exit Offline Mode');

  setText('nav-lab', t('navLab'));
  setText('nav-skills', t('navSkills'));
  setText('nav-recruiter', t('navRecruiter'));
  setText('nav-contact', t('navHire'));

  document.getElementById('cmd-btn-icon').innerHTML = ICONS.search;
  document.getElementById('cmd-btn-label').textContent = t('cmdHint');

  const themeBtn = document.getElementById('btn-theme');
  themeBtn.innerHTML = state.theme === 'dark' ? ICONS.sun : ICONS.moon;
  themeBtn.title = state.theme === 'dark' ? t('themeLight') : t('themeDark');

  const soundBtn = document.getElementById('btn-sound');
  soundBtn.innerHTML = sound.enabled ? ICONS.volume2 : ICONS.volumeX;
  soundBtn.title = sound.enabled ? t('soundOn') : t('soundOff');
  soundBtn.classList.toggle('active', sound.enabled);

  const offBtn = document.getElementById('btn-offline');
  offBtn.innerHTML = `${ICONS.wifiOff}<span>${state.offlineSim ? 'Offline ON' : t('offlineSim')}</span>`;
  offBtn.classList.toggle('offline-on', state.offlineSim);
}

function renderHero() {
  document.getElementById('hero-status-text').textContent = t('statusBadge');
  document.getElementById('hero-loc-icon').innerHTML = ICONS.mapPin;
  document.getElementById('hero-loc-label').textContent = PROFILE.location.en;
  document.getElementById('hero-clock-icon').innerHTML = ICONS.clock;
  document.getElementById('hero-kicker').textContent = t('heroKicker');
  document.getElementById('hero-name').innerHTML = `${PROFILE.name.en} <span class="hero-handle">${PROFILE.handle}</span>`;
  document.getElementById('hero-headline').innerHTML = `${t('heroLeadPrefix')} <span class="hero-italic">${t('heroLeadHighlight')}</span>`;
  document.getElementById('hero-bio').textContent = PROFILE.bio.en;

  document.getElementById('cta-lab').innerHTML = `${ICONS.play}<span>${t('heroCtaLab')}</span>`;
  document.getElementById('cta-hire').textContent = t('heroCtaHire');
  document.getElementById('cta-print').innerHTML = `${ICONS.printer}<span>${t('heroCtaPrint')}</span>`;

  document.getElementById('phone-caption').textContent = t('phoneHint');
  renderPhoneSimulator();

  const strip = document.getElementById('metrics-strip');
  strip.innerHTML = METRICS.map((m) => `
    <div class="metric-card">
      <div class="metric-value">${m.value}${m.suffix}</div>
      <div class="metric-label">${m.label.en}</div>
      <div class="metric-sub">${m.sub.en}</div>
    </div>
  `).join('');

  const quick = document.getElementById('hero-quick-links');
  quick.innerHTML = `
    <a class="quick-chip" href="${PROFILE.github}" target="_blank" rel="noopener">
      <span class="mono">GitHub</span> · ${PROFILE.githubDisplay} ${ICONS.arrowUpRight}
    </a>
    <a class="quick-chip" href="${PROFILE.playStore}" target="_blank" rel="noopener">
      <span class="mono">Google Play</span> · Mehrab (${PROFILE.playDeveloper}) ${ICONS.arrowUpRight}
    </a>
    <button type="button" class="quick-chip" data-copy-email>
      ${ICONS.mail}<span>${PROFILE.email}</span>
    </button>
  `;
  quick.querySelector('[data-copy-email]')?.addEventListener('click', () => {
    sound.playPulse();
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    showToast(`${t('copySuccess')}: ${PROFILE.email}`);
  });
}

function renderPhoneSimulator() {
  const icons = {
    mehrab: ICONS.bookOpen,
    centerpro: ICONS.building,
    nabdcrm: ICONS.briefcase,
    masroufy: ICONS.wallet,
    devaa: ICONS.layers,
    sadqa: ICONS.workflow,
    tarteeb: ICONS.checkSquare,
    fitnessawy: ICONS.dumbbell
  };

  const active = PROJECTS.find((p) => p.id === state.phoneProject) || PROJECTS[0];
  document.getElementById('phone-os-title').textContent = 'Shipped Apps';
  document.getElementById('phone-os-sub').textContent = '8 projects ready to test';

  const grid = document.getElementById('phone-app-grid');
  grid.innerHTML = PROJECTS.map((p) => `
    <button type="button" class="phone-app-tile ${p.id === state.phoneProject ? 'active' : ''}" data-phone-app="${p.id}">
      <span class="phone-app-icon">${icons[p.id] || ICONS.bookOpen}</span>
      <span class="phone-app-name">${p.shortName.en}</span>
    </button>
  `).join('');

  grid.querySelectorAll('[data-phone-app]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playClick();
      state.phoneProject = btn.dataset.phoneApp;
      renderPhoneSimulator();
    });
  });

  document.getElementById('phone-mini-title').textContent = active.shortName.en;
  document.getElementById('phone-mini-badge').textContent = active.index;
  document.getElementById('phone-mini-text').textContent = active.tagline.en;
  const launchBtn = document.getElementById('phone-launch-btn');
  launchBtn.textContent = `Open ${active.shortName.en} Interactive Demo`;
  launchBtn.onclick = () => {
    sound.playChime();
    selectLabProject(active.id, true);
  };
}

async function selectLabProject(projectId, scroll = false) {
  state.activeProject = projectId;
  state.phoneProject = projectId;
  renderPhoneSimulator();
  await renderLab();
  if (scroll) {
    document.getElementById('lab-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

async function renderLab() {
  document.getElementById('lab-title').textContent = t('labTitle');
  document.getElementById('lab-subtitle').textContent = t('labSubtitle');

  const tabsEl = document.getElementById('lab-tabs');
  tabsEl.innerHTML = PROJECTS.map((p) => `
    <button type="button" class="lab-tab ${p.id === state.activeProject ? 'active' : ''}" data-lab-tab="${p.id}">
      <span class="lab-tab-idx">${p.index}</span>
      <span class="lab-tab-name">${p.shortName.en}</span>
      <span class="lab-tab-sub">${p.badge.en}</span>
    </button>
  `).join('');

  tabsEl.querySelectorAll('[data-lab-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playClick();
      selectLabProject(btn.dataset.labTab, false);
    });
  });

  const active = PROJECTS.find((p) => p.id === state.activeProject) || PROJECTS[0];
  const infoEl = document.getElementById('lab-info-card');
  infoEl.innerHTML = `
    <span class="lab-badge">${active.badge.en}</span>
    <h3 class="lab-project-title">${active.name.en}</h3>
    <p class="lab-project-tagline">${active.tagline.en}</p>
    <h4 class="lab-highlights-title">${t('keyAchievements')}</h4>
    <ul class="lab-highlights">
      ${active.highlights.en.map((h) => `<li>${h}</li>`).join('')}
    </ul>
    <div class="lab-skill-tags">
      ${active.skills.map((s) => `<span class="pill-tag">${s}</span>`).join('')}
    </div>
    <div class="lab-info-footer">
      <a class="btn btn-secondary" href="${active.url}" target="_blank" rel="noopener">
        <span>${t('openExternal')} (${active.urlLabel})</span>
        ${ICONS.arrowUpRight}
      </a>
      <span class="mono" style="font-size:0.74rem;color:var(--text-faint);">${active.index} / 08</span>
    </div>
  `;

  document.getElementById('sandbox-label').textContent = `sandbox/${active.id}`;
  document.getElementById('sandbox-state').textContent = active.id === 'tarteeb' ? 'Live IndexedDB' : 'Interactive preview';
  const stageEl = document.getElementById('sandbox-stage');
  await demos.render(active.id, stageEl);
}

function renderSkills() {
  document.getElementById('skills-title').textContent = t('skillsTitle');
  document.getElementById('skills-subtitle').textContent = t('skillsSubtitle');

  const grid = document.getElementById('skills-grid');
  grid.innerHTML = SKILL_CATEGORIES.map((cat) => `
    <div class="skill-pillar">
      <div class="skill-pillar-head">
        <span class="pillar-dot" style="background:${cat.color};"></span>
        <span>${cat.title.en}</span>
      </div>
      <div class="skill-nodes">
        ${cat.items.map((item) => `
          <button type="button" class="skill-node ${state.selectedSkill?.key === item.key ? 'selected' : ''}" data-skill-key="${item.key}">
            <span>${item.label.en}</span>
            <span class="skill-count">${item.projects.length}</span>
          </button>
        `).join('')}
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('[data-skill-key]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playClick();
      const key = btn.dataset.skillKey;
      let found = null;
      for (const cat of SKILL_CATEGORIES) {
        const hit = cat.items.find((i) => i.key === key);
        if (hit) { found = hit; break; }
      }
      state.selectedSkill = state.selectedSkill?.key === key ? null : found;
      renderSkills();
    });
  });

  const drawer = document.getElementById('skill-proof-drawer');
  if (!state.selectedSkill) {
    drawer.classList.remove('visible');
    return;
  }

  drawer.classList.add('visible');
  const matchedProjects = state.selectedSkill.projects
    .map((pid) => PROJECTS.find((p) => p.id === pid))
    .filter(Boolean);

  drawer.innerHTML = `
    <div>
      <strong style="color:var(--accent);">${state.selectedSkill.label.en}</strong>
      <span style="color:var(--text-muted);font-size:0.86rem;margin-inline-start:0.5rem;">${t('skillsMatched')}</span>
    </div>
    <div class="proof-project-chips">
      ${matchedProjects.map((p) => `
        <button type="button" class="mini-btn primary" data-jump-proj="${p.id}">
          ${ICONS.play}<span>${p.shortName.en}</span>
        </button>
      `).join('')}
      <button type="button" class="mini-btn" data-clear-skill>${t('skillsClear')}</button>
    </div>
  `;

  drawer.querySelectorAll('[data-jump-proj]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playChime();
      selectLabProject(b.dataset.jumpProj, true);
    });
  });
  drawer.querySelector('[data-clear-skill]')?.addEventListener('click', () => {
    sound.playClick();
    state.selectedSkill = null;
    renderSkills();
  });
}

function renderRecruiter() {
  document.getElementById('recruiter-title').textContent = t('recruiterTitle');
  document.getElementById('recruiter-subtitle').textContent = t('recruiterSubtitle');

  const btnWrap = document.getElementById('role-buttons');
  btnWrap.innerHTML = RECRUITER_ROLES.map((r) => `
    <button type="button" class="role-btn ${r.id === state.activeRole ? 'active' : ''}" data-role-id="${r.id}">
      <span>${r.title.en}</span>
      <span class="role-focus-sub">${r.focusTag}</span>
    </button>
  `).join('');

  btnWrap.querySelectorAll('[data-role-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playClick();
      state.activeRole = btn.dataset.roleId;
      renderRecruiter();
    });
  });

  const role = RECRUITER_ROLES.find((r) => r.id === state.activeRole) || RECRUITER_ROLES[0];
  const matched = role.topProjects.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean);

  const detail = document.getElementById('role-detail-card');
  detail.innerHTML = `
    <div class="role-detail-header">
      <h3 class="role-detail-title">${role.title.en}</h3>
      <span class="pill-tag">${role.focusTag}</span>
    </div>
    <p style="margin:0 0 1rem;color:var(--text-muted);">${role.summary.en}</p>
    <ul class="lab-highlights">
      ${role.proofPoints.en.map((pt) => `<li>${pt}</li>`).join('')}
    </ul>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;margin-top:1.15rem;padding-top:1rem;border-top:1px solid var(--border);">
      <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
        ${matched.map((p) => `
          <button type="button" class="mini-btn" data-role-proj="${p.id}">
            ${ICONS.play}<span>Try ${p.shortName.en}</span>
          </button>
        `).join('')}
      </div>
      <button type="button" class="btn btn-primary" data-copy-brief>
        ${ICONS.copy}<span>${t('copyBrief')}</span>
      </button>
    </div>
  `;

  detail.querySelectorAll('[data-role-proj]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playChime();
      selectLabProject(b.dataset.roleProj, true);
    });
  });

  detail.querySelector('[data-copy-brief]')?.addEventListener('click', () => {
    sound.playChime();
    const brief = [
      `Candidate: Ahmed Elalfy (Devmido) — ${PROFILE.role.en}`,
      `Role Focus: ${role.title.en} (${role.focusTag})`,
      `Summary: ${role.summary.en}`,
      `Proof Points:`,
      ...role.proofPoints.en.map((p) => `- ${p}`),
      `Portfolio: https://devmid0.github.io/Portofolio/`,
      `Links: ${PROFILE.github} | ${PROFILE.playStore}`,
      `Contact: ${PROFILE.email} | WhatsApp: 01206546960`
    ].join('\n');
    navigator.clipboard?.writeText(brief).catch(() => {});
    showToast(t('copiedBrief'));
  });
}

function renderCredentialsAndContact() {
  document.getElementById('edu-section-title').textContent = t('eduTitle');
  document.getElementById('edu-card').innerHTML = `
    <div class="section-eyebrow mono">${t('eduLabel')}</div>
    <h3 class="cred-title">${PROFILE.education.school.en}</h3>
    <div style="color:var(--accent);font-weight:600;font-size:0.9rem;margin-bottom:0.4rem;">${PROFILE.education.detail.en}</div>
    <div style="color:var(--text-muted);font-size:0.88rem;display:flex;align-items:center;gap:0.35rem;">
      ${ICONS.mapPin}<span>${PROFILE.education.location.en}</span>
    </div>
    <div style="margin-top:1rem;padding-top:0.9rem;border-top:1px solid var(--border);display:flex;gap:0.5rem;flex-wrap:wrap;">
      <span class="pill-tag">Age: ${PROFILE.age}</span>
      <span class="pill-tag">Self-Taught</span>
      <span class="pill-tag">Google Play: Alfy Labs</span>
    </div>
  `;

  document.getElementById('lang-card').innerHTML = `
    <div class="section-eyebrow mono">${t('langLabel')}</div>
    <h3 class="cred-title">Languages &amp; Collaboration</h3>
    ${PROFILE.languages.map((l) => `
      <div class="lang-row">
        <div class="lang-meta">
          <span>${l.name.en}</span>
          <span style="color:var(--accent);">${l.level.en}</span>
        </div>
        <div class="lang-track"><div class="lang-fill" style="width:${l.pct}%;"></div></div>
      </div>
    `).join('')}
  `;

  document.getElementById('contact-title').textContent = t('contactTitle');
  document.getElementById('contact-subtitle').textContent = t('contactSubtitle');
  document.getElementById('composer-title').textContent = t('quickMessageTitle');
  document.getElementById('lbl-name').textContent = t('msgName');
  document.getElementById('lbl-role').textContent = t('msgRole');
  document.getElementById('lbl-body').textContent = t('msgBody');
  document.getElementById('btn-send-email').innerHTML = `${ICONS.mail}<span>${t('sendEmail')}</span>`;
  document.getElementById('btn-send-wa').innerHTML = `${ICONS.messageCircle}<span>${t('sendWhatsapp')}</span>`;

  const contactCards = document.getElementById('contact-cards');
  contactCards.innerHTML = `
    <div class="contact-item">
      <div>
        <div class="contact-item-label">Email</div>
        <div class="contact-item-val mono">${PROFILE.email}</div>
      </div>
      <button type="button" class="mini-btn" data-copy-val="${PROFILE.email}">${ICONS.copy}<span>Copy</span></button>
    </div>
    <div class="contact-item">
      <div>
        <div class="contact-item-label">Phone / WhatsApp</div>
        <div class="contact-item-val mono">${PROFILE.phones.join(' / ')}</div>
      </div>
      <button type="button" class="mini-btn" data-copy-val="${PROFILE.phones[1]}">${ICONS.copy}<span>Copy</span></button>
    </div>
    <div class="contact-item">
      <div>
        <div class="contact-item-label">GitHub</div>
        <div class="contact-item-val mono">${PROFILE.githubDisplay}</div>
      </div>
      <a class="mini-btn primary" href="${PROFILE.github}" target="_blank" rel="noopener"><span>Open</span>${ICONS.arrowUpRight}</a>
    </div>
    <div class="contact-item">
      <div>
        <div class="contact-item-label">Google Play Publisher</div>
        <div class="contact-item-val">${PROFILE.playDeveloper} (Mehrab · 100+ installs)</div>
      </div>
      <a class="mini-btn emerald" href="${PROFILE.playStore}" target="_blank" rel="noopener"><span>Play Store</span>${ICONS.arrowUpRight}</a>
    </div>
  `;

  contactCards.querySelectorAll('[data-copy-val]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playPulse();
      navigator.clipboard?.writeText(btn.dataset.copyVal).catch(() => {});
      showToast(`${t('copySuccess')}: ${btn.dataset.copyVal}`);
    });
  });

  document.getElementById('footer-note').textContent = t('footerNote');
}

function renderPrintCV() {
  const sheet = document.getElementById('print-cv-sheet');
  if (!sheet) return;
  sheet.innerHTML = `
    <h1>AHMED ELALFY <span style="font-family:var(--font-mono);color:#1d4ed8;font-size:10.5pt;font-weight:500;">(Devmido)</span></h1>
    <div style="font-weight:700;margin:1px 0 3px;">${PROFILE.role.en}</div>
    <div style="font-family:var(--font-mono);font-size:7.6pt;color:#52524e;margin-bottom:5px;">
      ${PROFILE.location.en} | ${PROFILE.email} | ${PROFILE.phones.join(' / ')} | ${PROFILE.githubDisplay} | devmid0.github.io/Portofolio | Google Play: ${PROFILE.playDeveloper}
    </div>
    <h2>Profile</h2>
    <p>${PROFILE.bio.en}</p>
    <h2>Skills</h2>
    ${SKILL_CATEGORIES.map((c) => `<p><strong>${c.title.en}:</strong> ${c.items.map((i) => i.key).join(', ')}</p>`).join('')}
    <h2>Projects</h2>
    ${PROJECTS.map((p) => `
      <div class="print-project-head">
        <span>${p.name.en}</span>
        <span style="font-family:var(--font-mono);font-size:7.4pt;color:#1d4ed8;">${p.badge.en}</span>
      </div>
      ${p.id === 'mehrab' ? `<div style="font-family:var(--font-mono);color:#52524e;font-size:7.3pt;margin-bottom:1.5px;">${p.url}</div>` : ''}
      <p style="margin:0 0 2.5px;padding-left:8px;">${p.tagline.en}</p>
    `).join('')}
    <div class="print-bottom-grid">
      <div>
        <h2>Education</h2>
        <p><strong>${PROFILE.education.school.en}</strong> — ${PROFILE.education.location.en}<br>${PROFILE.education.detail.en}</p>
      </div>
      <div>
        <h2>Languages</h2>
        <p>Arabic (native) | English (good)</p>
      </div>
    </div>
  `;
}

// ==========================================================================
// COMMAND PALETTE (CTRL+K)
// ==========================================================================
function getCommands() {
  const list = [
    {
      id: 'jump-case-studies',
      label: 'Jump to Architecture Case Studies & Simulations',
      cat: 'SECTION',
      run: () => document.getElementById('flagship-section')?.scrollIntoView({ behavior: 'smooth' })
    },
    {
      id: 'jump-principles',
      label: 'Jump to Engineering Principles & Trade-offs',
      cat: 'SECTION',
      run: () => document.getElementById('principles-section')?.scrollIntoView({ behavior: 'smooth' })
    },
    ...PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      label: `Open Interactive Demo: ${p.name.en}`,
      cat: 'PROJECTS',
      run: () => selectLabProject(p.id, true)
    })),
    {
      id: 'toggle-theme',
      label: 'Toggle Theme (Daylight Paper / Dark Ink)',
      cat: 'VIEW',
      run: () => toggleTheme()
    },
    {
      id: 'toggle-offline',
      label: 'Toggle Offline Mode Simulation',
      cat: 'OFFLINE',
      run: () => toggleOfflineSim()
    },
    {
      id: 'toggle-sound',
      label: 'Toggle Click Audio Feedback',
      cat: 'AUDIO',
      run: () => { sound.toggle(); renderTopbar(); }
    },
    {
      id: 'print-cv',
      label: 'Download / Open 1-Page Resume PDF',
      cat: 'RESUME',
      run: () => window.open('./Ahmed_Elalfy_CV.pdf', '_blank', 'noopener')
    },
    {
      id: 'copy-email',
      label: `Copy Email: ${PROFILE.email}`,
      cat: 'CONTACT',
      run: () => {
        navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
        showToast(`${t('copySuccess')}: ${PROFILE.email}`);
      }
    },
    {
      id: 'open-github',
      label: `GitHub (${PROFILE.githubDisplay})`,
      cat: 'LINK',
      run: () => window.open(PROFILE.github, '_blank', 'noopener')
    }
  ];
  const q = state.cmdQuery.trim().toLowerCase();
  if (!q) return list;
  return list.filter((c) => c.label.toLowerCase().includes(q) || c.cat.toLowerCase().includes(q));
}

function renderCommandPalette() {
  const backdrop = document.getElementById('cmd-backdrop');
  backdrop.classList.toggle('open', state.cmdOpen);
  if (!state.cmdOpen) return;

  const input = document.getElementById('cmd-input');
  input.placeholder = t('cmdPlaceholder');

  const items = getCommands();
  if (state.cmdIndex >= items.length) state.cmdIndex = 0;

  const listEl = document.getElementById('cmd-list');
  if (items.length === 0) {
    listEl.innerHTML = `<div style="padding:1rem;color:var(--text-muted);text-align:center;">${t('cmdEmpty')}</div>`;
    return;
  }

  listEl.innerHTML = items.map((c, idx) => `
    <button type="button" class="cmd-row ${idx === state.cmdIndex ? 'active' : ''}" data-cmd-idx="${idx}">
      <span>${c.label}</span>
      <span class="cmd-cat">${c.cat}</span>
    </button>
  `).join('');

  listEl.querySelectorAll('[data-cmd-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cmd = items[Number(btn.dataset.cmdIdx)];
      closeCmd();
      sound.playChime();
      cmd?.run();
    });
  });
}

function openCmd() {
  state.cmdOpen = true;
  state.cmdQuery = '';
  state.cmdIndex = 0;
  renderCommandPalette();
  const input = document.getElementById('cmd-input');
  input.value = '';
  setTimeout(() => input.focus(), 20);
}

function closeCmd() {
  state.cmdOpen = false;
  renderCommandPalette();
}

function toggleTheme() {
  sound.playClick();
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('devmido_theme_v4', state.theme);
  renderAll();
}

function toggleOfflineSim() {
  sound.playPulse();
  state.offlineSim = !state.offlineSim;
  applyDocumentMeta();
  renderTopbar();
  if (state.offlineSim) {
    showToast('Offline Mode active — test Tarteeb & Mehrab');
  }
}

async function renderAll() {
  applyDocumentMeta();
  renderTopbar();
  renderHero();
  initCaseStudies(showToast, (projId) => selectLabProject(projId, true));
  await renderLab();
  renderSkills();
  renderRecruiter();
  renderCredentialsAndContact();
  renderPrintCV();
  if (state.cmdOpen) renderCommandPalette();
}

function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  const sectionIds = [
    'flagship-section',
    'lab-section',
    'principles-section',
    'skills-section',
    'recruiter-section',
    'contact-section'
  ];
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const update = () => {
    if (bar) {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
    if (navLinks.length) {
      const offset = window.scrollY + 140;
      let activeId = '';
      for (const id of sectionIds) {
        const sec = document.getElementById(id);
        if (sec && sec.offsetTop <= offset) activeId = id;
      }
      navLinks.forEach((a) => {
        const href = a.getAttribute('href') || '';
        a.classList.toggle('is-active', Boolean(activeId) && href === `#${activeId}`);
      });
    }
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

function bindGlobalEvents() {
  document.getElementById('btn-theme')?.addEventListener('click', toggleTheme);
  document.getElementById('btn-sound')?.addEventListener('click', () => {
    sound.toggle();
    renderTopbar();
    showToast(sound.enabled ? t('soundOn') : t('soundOff'));
  });
  document.getElementById('btn-offline')?.addEventListener('click', toggleOfflineSim);
  document.getElementById('offline-banner-exit')?.addEventListener('click', toggleOfflineSim);
  document.getElementById('btn-cmd')?.addEventListener('click', () => {
    sound.playClick();
    openCmd();
  });

  document.getElementById('cta-print')?.addEventListener('click', () => {
    sound.playClick();
  });

  const getComposed = () => {
    const name = document.getElementById('msg-name').value.trim() || 'Hiring Team';
    const role = document.getElementById('msg-role').value.trim() || 'Opportunity with Ahmed Elalfy';
    const body = document.getElementById('msg-body').value.trim() || 'Hi Ahmed, I reviewed your portfolio and would like to discuss working together.';
    return { name, role, body };
  };

  document.getElementById('btn-send-email')?.addEventListener('click', () => {
    sound.playChime();
    const { name, role, body } = getComposed();
    const subject = encodeURIComponent(`[Portfolio] ${role} — ${name}`);
    const mailBody = encodeURIComponent(`From: ${name}\nRole/Project: ${role}\n\n${body}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${mailBody}`;
  });

  document.getElementById('btn-send-wa')?.addEventListener('click', () => {
    sound.playChime();
    const { name, role, body } = getComposed();
    const text = encodeURIComponent(`Hi Ahmed (Devmido)! I'm ${name} regarding "${role}".\n\n${body}`);
    window.open(`https://wa.me/${PROFILE.whatsapp}?text=${text}`, '_blank', 'noopener');
  });

  const cmdBackdrop = document.getElementById('cmd-backdrop');
  cmdBackdrop?.addEventListener('click', (e) => {
    if (e.target === cmdBackdrop) closeCmd();
  });

  document.getElementById('cmd-input')?.addEventListener('input', (e) => {
    state.cmdQuery = e.target.value;
    state.cmdIndex = 0;
    renderCommandPalette();
  });

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (state.cmdOpen) closeCmd();
      else openCmd();
      return;
    }
    if (!state.cmdOpen) return;
    const items = getCommands();
    if (e.key === 'Escape') {
      closeCmd();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      state.cmdIndex = (state.cmdIndex + 1) % Math.max(1, items.length);
      renderCommandPalette();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      state.cmdIndex = (state.cmdIndex - 1 + Math.max(1, items.length)) % Math.max(1, items.length);
      renderCommandPalette();
    } else if (e.key === 'Enter' && items[state.cmdIndex]) {
      e.preventDefault();
      const cmd = items[state.cmdIndex];
      closeCmd();
      sound.playChime();
      cmd.run();
    }
  });
}

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

bindGlobalEvents();
initScrollProgress();
renderAll();
updateEgyptClock();
setInterval(updateEgyptClock, 1000);
