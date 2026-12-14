import { PROFILE, METRICS, PROJECTS, SKILL_CATEGORIES, RECRUITER_ROLES, UI_TEXT } from './data.js';
import { sound } from './sound.js';
import { initBlueprintCanvas } from './canvas.js';
import { DemoController } from './demos.js';

const state = {
  lang: 'en',
  theme: localStorage.getItem('devmido_theme') || 'dark',
  activeProject: 'siraj',
  phoneProject: 'siraj',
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
  document.getElementById('offline-banner-text').textContent = t('offlineActive');
  document.getElementById('offline-banner-exit').textContent = 'Exit Simulation';

  document.getElementById('nav-lab').textContent = t('navLab');
  document.getElementById('nav-skills').textContent = t('navSkills');
  document.getElementById('nav-recruiter').textContent = t('navRecruiter');
  document.getElementById('nav-contact').textContent = t('navHire');

  document.getElementById('btn-theme').textContent = state.theme === 'dark' ? '☀' : '☾';
  document.getElementById('btn-theme').title = state.theme === 'dark' ? t('themeLight') : t('themeDark');

  const soundBtn = document.getElementById('btn-sound');
  soundBtn.textContent = sound.enabled ? '🔊' : '🔇';
  soundBtn.title = sound.enabled ? t('soundOn') : t('soundOff');
  soundBtn.classList.toggle('active', sound.enabled);

  const offBtn = document.getElementById('btn-offline');
  offBtn.textContent = state.offlineSim ? '✈ Offline ON' : `✈ ${t('offlineSim')}`;
  offBtn.classList.toggle('offline-on', state.offlineSim);

  document.getElementById('cmd-btn-label').textContent = t('cmdHint');
}

function renderHero() {
  const isAr = state.lang === 'ar';
  document.getElementById('hero-status-text').textContent = t('statusBadge');
  document.getElementById('hero-loc-label').textContent = PROFILE.location[state.lang];
  document.getElementById('hero-kicker').textContent = t('heroKicker');
  document.getElementById('hero-name').innerHTML = `${PROFILE.name[state.lang]} <span class="hero-handle">${PROFILE.handle}</span>`;
  document.getElementById('hero-headline').innerHTML = `${t('heroLeadPrefix')} <span class="accent-underline">${t('heroLeadHighlight')}</span>`;
  document.getElementById('hero-bio').textContent = PROFILE.bio[state.lang];

  document.getElementById('cta-lab').textContent = `▶ ${t('heroCtaLab')}`;
  document.getElementById('cta-hire').textContent = t('heroCtaHire');
  document.getElementById('cta-print').textContent = `⎙ ${t('heroCtaPrint')}`;

  document.getElementById('phone-caption').textContent = t('phoneHint');
  renderPhoneSimulator();

  // Metrics
  const strip = document.getElementById('metrics-strip');
  strip.innerHTML = METRICS.map((m) => `
    <div class="metric-card">
      <div class="metric-value">${m.value}${m.suffix}</div>
      <div class="metric-label">${m.label[state.lang]}</div>
      <div class="metric-sub">${m.sub[state.lang]}</div>
    </div>
  `).join('');

  // Quick links
  const quick = document.getElementById('hero-quick-links');
  quick.innerHTML = `
    <a class="quick-chip" href="${PROFILE.github}" target="_blank" rel="noopener">
      <span class="mono">GitHub</span> · ${PROFILE.githubDisplay}
    </a>
    <a class="quick-chip" href="${PROFILE.playStore}" target="_blank" rel="noopener">
      <span class="mono">Google Play</span> · ${PROFILE.playDeveloper}
    </a>
    <a class="quick-chip" href="${PROFILE.sirajUrl}" target="_blank" rel="noopener">
      <span class="mono">Siraj Live</span> · siraj-download.pages.dev
    </a>
    <button type="button" class="quick-chip" data-copy-email>
      ✉ ${PROFILE.email}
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
    siraj: { glyph: 'S', bg: 'linear-gradient(135deg,#e5a93c,#f59e0b)' },
    sadqa: { glyph: '⚡', bg: 'linear-gradient(135deg,#10b981,#34d399)' },
    mehrab: { glyph: 'M', bg: 'linear-gradient(135deg,#38bdf8,#0ea5e9)' },
    tarteeb: { glyph: '✓', bg: 'linear-gradient(135deg,#f59e0b,#fbbf24)' },
    fitnessawy: { glyph: '▲', bg: 'linear-gradient(135deg,#f97316,#fb923c)' },
    design: { glyph: '✦', bg: 'linear-gradient(135deg,#a78bfa,#c4b5fd)' }
  };

  const active = PROJECTS.find((p) => p.id === state.phoneProject) || PROJECTS[0];
  document.getElementById('phone-os-title').textContent = 'Alfy OS · Shipped Apps';
  document.getElementById('phone-os-sub').textContent = '6 real products ready to test-drive live — Offline-First';

  const grid = document.getElementById('phone-app-grid');
  grid.innerHTML = PROJECTS.map((p) => `
    <button type="button" class="phone-app-tile ${p.id === state.phoneProject ? 'active' : ''}" data-phone-app="${p.id}">
      <span class="phone-app-icon" style="background:${icons[p.id].bg};">${icons[p.id].glyph}</span>
      <span class="phone-app-name">${p.shortName[state.lang]}</span>
    </button>
  `).join('');

  grid.querySelectorAll('[data-phone-app]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playClick();
      state.phoneProject = btn.dataset.phoneApp;
      renderPhoneSimulator();
    });
  });

  document.getElementById('phone-mini-title').textContent = active.shortName[state.lang];
  document.getElementById('phone-mini-badge').textContent = active.index;
  document.getElementById('phone-mini-text').textContent = active.tagline[state.lang];
  const launchBtn = document.getElementById('phone-launch-btn');
  launchBtn.textContent = `Launch ${active.shortName.en} Sandbox ↓`;
  launchBtn.onclick = () => {
    sound.playChime();
    selectLabProject(active.id, true);
  };
}

function initPhone3DTilt() {
  const chassis = document.getElementById('phone-chassis');
  if (!chassis) return;
  const stage = chassis.parentElement;
  stage.addEventListener('pointermove', (e) => {
    if (window.innerWidth < 900) return;
    const rect = chassis.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    chassis.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  });
  stage.addEventListener('pointerleave', () => {
    chassis.style.transform = 'rotateX(0deg) rotateY(0deg)';
  });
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
  const isAr = state.lang === 'ar';
  document.getElementById('lab-title').textContent = t('labTitle');
  document.getElementById('lab-subtitle').textContent = t('labSubtitle');

  const tabsEl = document.getElementById('lab-tabs');
  tabsEl.innerHTML = PROJECTS.map((p) => `
    <button type="button" class="lab-tab ${p.id === state.activeProject ? 'active' : ''}"
            style="--tab-accent:${p.accent};" data-lab-tab="${p.id}">
      <span class="lab-tab-idx">${p.index}</span>
      <span class="lab-tab-name">${p.shortName[state.lang]}</span>
      <span class="lab-tab-sub">${p.badge[state.lang]}</span>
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
    <span class="lab-badge" style="color:${active.accent};background:${active.accent}22;">${active.badge[state.lang]}</span>
    <h3 class="lab-project-title">${active.name[state.lang]}</h3>
    <p class="lab-project-tagline">${active.tagline[state.lang]}</p>
    <h4 class="lab-highlights-title">${t('keyAchievements')}</h4>
    <ul class="lab-highlights">
      ${active.highlights[state.lang].map((h) => `<li>${h}</li>`).join('')}
    </ul>
    <div class="lab-skill-tags">
      ${active.skills.map((s) => `<span class="pill-tag">${s}</span>`).join('')}
    </div>
    <div class="lab-info-footer">
      <a class="btn btn-secondary" href="${active.url}" target="_blank" rel="noopener">
        ↗ ${t('openExternal')} (${active.urlLabel})
      </a>
      <span class="mono" style="font-size:0.74rem;color:var(--text-faint);">${active.index} / 06</span>
    </div>
  `;

  document.getElementById('sandbox-label').textContent = `LIVE SANDBOX // ${active.shortName.en.toUpperCase()}`;
  const stageEl = document.getElementById('sandbox-stage');
  await demos.render(active.id, stageEl, state.lang);
}

function renderSkills() {
  document.getElementById('skills-title').textContent = t('skillsTitle');
  document.getElementById('skills-subtitle').textContent = t('skillsSubtitle');

  const grid = document.getElementById('skills-grid');
  grid.innerHTML = SKILL_CATEGORIES.map((cat) => `
    <div class="skill-pillar">
      <div class="skill-pillar-head">
        <span class="pillar-dot" style="background:${cat.color};"></span>
        <span>${cat.title[state.lang]}</span>
      </div>
      <div class="skill-nodes">
        ${cat.items.map((item) => `
          <button type="button" class="skill-node ${state.selectedSkill?.key === item.key ? 'selected' : ''}" data-skill-key="${item.key}">
            <span>${item.label[state.lang]}</span>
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
      <strong style="color:var(--gold);">${state.selectedSkill.label[state.lang]}</strong>
      <span style="color:var(--text-muted);font-size:0.86rem;margin-inline-start:0.5rem;">${t('skillsMatched')}</span>
    </div>
    <div class="proof-project-chips">
      ${matchedProjects.map((p) => `
        <button type="button" class="mini-btn primary" data-jump-proj="${p.id}">
          ▶ ${p.shortName[state.lang]}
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
  const isAr = state.lang === 'ar';
  document.getElementById('recruiter-title').textContent = t('recruiterTitle');
  document.getElementById('recruiter-subtitle').textContent = t('recruiterSubtitle');

  const btnWrap = document.getElementById('role-buttons');
  btnWrap.innerHTML = RECRUITER_ROLES.map((r) => `
    <button type="button" class="role-btn ${r.id === state.activeRole ? 'active' : ''}" data-role-id="${r.id}">
      <span>${r.title[state.lang]}</span>
      <span class="role-score-pill">${r.matchScore}%</span>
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
    <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;">
      <h3 style="margin:0;font-size:1.3rem;">${role.title[state.lang]}</h3>
      <span class="mono" style="color:var(--emerald);font-weight:800;font-size:1.05rem;">${role.matchScore}% ${t('matchLabel')}</span>
    </div>
    <div class="role-score-bar-wrap">
      <div class="role-score-bar" style="width:${role.matchScore}%;"></div>
    </div>
    <p style="margin:0 0 1rem;color:var(--text-muted);">${role.summary[state.lang]}</p>
    <ul class="lab-highlights">
      ${role.proofPoints[state.lang].map((pt) => `<li>${pt}</li>`).join('')}
    </ul>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;margin-top:1.1rem;padding-top:1rem;border-top:1px solid var(--border);">
      <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
        ${matched.map((p) => `
          <button type="button" class="mini-btn" data-role-proj="${p.id}">▶ ${p.shortName[state.lang]}</button>
        `).join('')}
      </div>
      <button type="button" class="btn btn-primary" data-copy-brief>⧉ ${t('copyBrief')}</button>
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
      `Target Role: ${role.title.en} (${role.matchScore}% match)`,
      `Summary: ${role.summary.en}`,
      `Proof Points:`,
      ...role.proofPoints.en.map((p) => `- ${p}`),
      `Links: ${PROFILE.github} | ${PROFILE.playStore} | ${PROFILE.sirajUrl}`,
      `Contact: ${PROFILE.email} | ${PROFILE.phones.join(' / ')}`
    ].join('\n');
    navigator.clipboard?.writeText(brief).catch(() => {});
    showToast(t('copiedBrief'));
  });
}

function renderCredentialsAndContact() {
  const isAr = state.lang === 'ar';
  document.getElementById('edu-section-title').textContent = t('eduTitle');
  document.getElementById('edu-card').innerHTML = `
    <div class="section-eyebrow">${t('eduLabel')}</div>
    <h3 style="margin:0 0 0.35rem;font-size:1.2rem;">${PROFILE.education.school[state.lang]}</h3>
    <div style="color:var(--gold);font-weight:700;font-size:0.9rem;margin-bottom:0.45rem;">${PROFILE.education.detail[state.lang]}</div>
    <div style="color:var(--text-muted);font-size:0.88rem;">📍 ${PROFILE.education.location[state.lang]}</div>
    <div style="margin-top:1rem;padding-top:0.9rem;border-top:1px solid var(--border);display:flex;gap:0.6rem;flex-wrap:wrap;">
      <span class="pill-tag">Age: ${PROFILE.age}</span>
      <span class="pill-tag">Self-Taught</span>
      <span class="pill-tag">Google Play Publisher: Alfy Labs</span>
    </div>
  `;

  document.getElementById('lang-card').innerHTML = `
    <div class="section-eyebrow">${t('langLabel')}</div>
    <h3 style="margin:0 0 0.5rem;font-size:1.2rem;">${isAr ? 'التواصل اللغوي والعمل عن بُعد' : 'Languages & Collaboration'}</h3>
    ${PROFILE.languages.map((l) => `
      <div class="lang-row">
        <div class="lang-meta">
          <span>${l.name[state.lang]}</span>
          <span style="color:var(--gold);">${l.level[state.lang]}</span>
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
  document.getElementById('btn-send-email').textContent = `✉ ${t('sendEmail')}`;
  document.getElementById('btn-send-wa').textContent = `💬 ${t('sendWhatsapp')}`;

  const contactCards = document.getElementById('contact-cards');
  contactCards.innerHTML = `
    <div class="contact-item">
      <div>
        <div class="contact-item-label">${isAr ? 'البريد الإلكتروني' : 'Email'}</div>
        <div class="contact-item-val mono">${PROFILE.email}</div>
      </div>
      <button type="button" class="mini-btn" data-copy-val="${PROFILE.email}">${isAr ? 'نسخ' : 'Copy'}</button>
    </div>
    <div class="contact-item">
      <div>
        <div class="contact-item-label">${isAr ? 'أرقام الهاتف / واتساب' : 'Phone / WhatsApp'}</div>
        <div class="contact-item-val mono">${PROFILE.phones.join(' / ')}</div>
      </div>
      <button type="button" class="mini-btn" data-copy-val="${PROFILE.phones[0]}">${isAr ? 'نسخ' : 'Copy'}</button>
    </div>
    <div class="contact-item">
      <div>
        <div class="contact-item-label">GitHub</div>
        <div class="contact-item-val mono">${PROFILE.githubDisplay}</div>
      </div>
      <a class="mini-btn primary" href="${PROFILE.github}" target="_blank" rel="noopener">↗ Open</a>
    </div>
    <div class="contact-item">
      <div>
        <div class="contact-item-label">Google Play Developer</div>
        <div class="contact-item-val">${PROFILE.playDeveloper} (Mehrab · 100+ installs)</div>
      </div>
      <a class="mini-btn emerald" href="${PROFILE.playStore}" target="_blank" rel="noopener">↗ Play Store</a>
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
    <h1>AHMED ELALFY <span style="color:#1d4ed8;font-size:15px;">(Devmido)</span></h1>
    <div style="font-weight:700;margin:2px 0 4px;">${PROFILE.role.en}</div>
    <div style="color:#475569;margin-bottom:8px;">
      ${PROFILE.location.en} | ${PROFILE.email} | ${PROFILE.phones.join(' / ')} | ${PROFILE.githubDisplay} | Google Play: ${PROFILE.playDeveloper}
    </div>
    <h2>Profile</h2>
    <p>${PROFILE.bio.en}</p>
    <h2>Skills</h2>
    ${SKILL_CATEGORIES.map((c) => `<p><strong>${c.title.en}:</strong> ${c.items.map((i) => i.key).join(', ')}</p>`).join('')}
    <h2>Projects</h2>
    ${PROJECTS.map((p) => `
      <div class="print-project-head">
        <span>${p.name.en}</span>
        <span style="color:#1d4ed8;">${p.badge.en}</span>
      </div>
      <div style="color:#475569;font-size:10px;margin-bottom:2px;">${p.url}</div>
      <ul>${p.highlights.en.map((h) => `<li>${h}</li>`).join('')}</ul>
    `).join('')}
    <h2>Education</h2>
    <p><strong>${PROFILE.education.school.en}</strong> — ${PROFILE.education.location.en}<br>${PROFILE.education.detail.en}</p>
    <h2>Languages</h2>
    <p>Arabic (native) | English (good)</p>
  `;
}

// ==========================================================================
// COMMAND PALETTE (CTRL+K)
// ==========================================================================
function getCommands() {
  const isAr = state.lang === 'ar';
  const list = [
    ...PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      label: `Launch Sandbox: ${p.name.en}`,
      cat: 'LIVE LAB',
      run: () => selectLabProject(p.id, true)
    })),
    {
      id: 'toggle-theme',
      label: 'Toggle Theme (Dark Studio / Daylight Paper)',
      cat: 'SYSTEM',
      run: () => toggleTheme()
    },
    {
      id: 'toggle-offline',
      label: isAr ? 'تبديل محاكاة وضع الطيران (Offline-First)' : 'Toggle Airplane Mode (Offline-First Stress Test)',
      cat: 'DEMO',
      run: () => toggleOfflineSim()
    },
    {
      id: 'toggle-sound',
      label: isAr ? 'تبديل المؤثرات الصوتية التفاعلية' : 'Toggle Tactile Sound Effects',
      cat: 'AUDIO',
      run: () => { sound.toggle(); renderTopbar(); }
    },
    {
      id: 'print-cv',
      label: isAr ? 'طباعة أو حفظ السيرة الذاتية PDF' : 'Print / Save Executive 1-Page PDF CV',
      cat: 'CV',
      run: () => window.print()
    },
    {
      id: 'copy-email',
      label: `${isAr ? 'نسخ البريد:' : 'Copy Email:'} ${PROFILE.email}`,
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
  localStorage.setItem('devmido_theme', state.theme);
  renderAll();
}

function toggleOfflineSim() {
  sound.playPulse();
  state.offlineSim = !state.offlineSim;
  applyDocumentMeta();
  renderTopbar();
  if (state.offlineSim) {
    showToast(state.lang === 'ar' ? '✈ محاكاة أوفلاين نشطة — جرّب ترتيب وسراج الآن!' : '✈ Offline Mode active — test Tarteeb & Siraj!');
  }
}

async function renderAll() {
  applyDocumentMeta();
  renderTopbar();
  renderHero();
  await renderLab();
  renderSkills();
  renderRecruiter();
  renderCredentialsAndContact();
  renderPrintCV();
  if (state.cmdOpen) renderCommandPalette();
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
    window.print();
  });

  // Contact Composer
  const getComposed = () => {
    const name = document.getElementById('msg-name').value.trim() || 'Recruiter / Client';
    const role = document.getElementById('msg-role').value.trim() || 'Opportunity with Ahmed Elalfy';
    const body = document.getElementById('msg-body').value.trim() || 'Hi Ahmed, I explored your interactive CV and would love to discuss working together.';
    return { name, role, body };
  };

  document.getElementById('btn-send-email')?.addEventListener('click', () => {
    sound.playChime();
    const { name, role, body } = getComposed();
    const subject = encodeURIComponent(`[Devmido CV] ${role} — ${name}`);
    const mailBody = encodeURIComponent(`From: ${name}\nRole/Project: ${role}\n\n${body}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${mailBody}`;
  });

  document.getElementById('btn-send-wa')?.addEventListener('click', () => {
    sound.playChime();
    const { name, role, body } = getComposed();
    const text = encodeURIComponent(`Hi Ahmed (Devmido)! I'm ${name} regarding "${role}".\n\n${body}`);
    window.open(`https://wa.me/${PROFILE.whatsapp}?text=${text}`, '_blank', 'noopener');
  });

  // Command palette input & keyboard shortcuts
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

// Register offline-first Service Worker when served over http/https
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// Boot
initBlueprintCanvas(document.getElementById('blueprint-canvas'));
initPhone3DTilt();
bindGlobalEvents();
renderAll();
updateEgyptClock();
setInterval(updateEgyptClock, 1000);
