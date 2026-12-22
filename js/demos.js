// 4 interactive project sandboxes inside Selected Work (Mehrab unified, zero emojis)

import { sound } from './sound.js';
import { tarteebDB } from './tarteeb-db.js';

const MUSHAF_PAGES = [
  {
    page: 1,
    juzEn: 'Juz 1 · Hizb 1',
    surahEn: 'Surah Al-Fatiha',
    ayahs: [
      { n: 1, ar: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', tafsirEn: 'Opening in the name of Allah, the Entirely Merciful, the Especially Merciful.' },
      { n: 2, ar: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ', tafsirEn: 'All praise and gratitude belong exclusively to Allah, Lord of all worlds.' },
      { n: 3, ar: 'الرَّحْمَٰنِ الرَّحِيمِ', tafsirEn: 'The Most Compassionate in essence, the Most Merciful in action.' },
      { n: 4, ar: 'مَالِكِ يَوْمِ الدِّينِ', tafsirEn: 'Sovereign Master of the Day of Recompense.' },
      { n: 5, ar: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ', tafsirEn: 'You alone we worship, and You alone we ask for help.' },
      { n: 6, ar: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ', tafsirEn: 'Guide us firmly along the straight path.' },
      { n: 7, ar: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ', tafsirEn: 'The path of those You have blessed — steadfast in truth and knowledge.' }
    ]
  },
  {
    page: 604,
    juzEn: 'Juz 30 · Hizb 60',
    surahEn: 'Surah Al-Ikhlas',
    ayahs: [
      { n: 1, ar: 'قُلْ هُوَ اللَّهُ أَحَدٌ', tafsirEn: 'Say: He is Allah, One and Indivisible.' },
      { n: 2, ar: 'اللَّهُ الصَّمَدُ', tafsirEn: 'Allah, the Eternal Refuge upon whom all creation depends.' },
      { n: 3, ar: 'لَمْ يَلِدْ وَلَمْ يُولَدْ', tafsirEn: 'He neither begets nor is born.' },
      { n: 4, ar: 'وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ', tafsirEn: 'Nor is there to Him any equivalent.' }
    ]
  },
  {
    page: 604,
    juzEn: 'Juz 30 · Hizb 60',
    surahEn: 'Surah Al-Falaq',
    ayahs: [
      { n: 1, ar: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ', tafsirEn: 'Say: I seek refuge in the Lord of daybreak.' },
      { n: 2, ar: 'مِن شَرِّ مَا خَلَقَ', tafsirEn: 'From the harm of whatever He has created.' },
      { n: 3, ar: 'وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ', tafsirEn: 'And from the harm of darkness as it settles.' },
      { n: 4, ar: 'وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ', tafsirEn: 'And from the harm of those who practice hidden malice.' },
      { n: 5, ar: 'وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ', tafsirEn: 'And from the harm of an envier when they envy.' }
    ]
  }
];

const RECITERS = [
  { id: 'minshawi', en: 'M. S. Al-Minshawi' },
  { id: 'husary', en: 'M. K. Al-Husary' },
  { id: 'tobar', en: 'Sheikh Nasr el-Din Tobar' }
];

const WORKOUT_SPLITS = {
  push: [
    { id: 'p1', nameEn: 'Barbell Bench Press', kg: 60, reps: 10, done: true },
    { id: 'p2', nameEn: 'Incline DB Press', kg: 22, reps: 12, done: true },
    { id: 'p3', nameEn: 'Cable Tricep Pushdown', kg: 25, reps: 15, done: false }
  ],
  pull: [
    { id: 'u1', nameEn: 'Lat Pulldown', kg: 55, reps: 12, done: true },
    { id: 'u2', nameEn: 'Seated Cable Row', kg: 50, reps: 10, done: false },
    { id: 'u3', nameEn: 'EZ-Bar Curl', kg: 28, reps: 12, done: false }
  ],
  legs: [
    { id: 'l1', nameEn: 'Barbell Back Squat', kg: 80, reps: 8, done: true },
    { id: 'l2', nameEn: 'Leg Press', kg: 130, reps: 12, done: false },
    { id: 'l3', nameEn: 'Standing Calf Raise', kg: 45, reps: 16, done: false }
  ]
};

const SVG = {
  play: '<svg class="svg-icon" style="width:13px;height:13px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
  stop: '<svg class="svg-icon" style="width:13px;height:13px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="1"/></svg>',
  chevLeft: '<svg class="svg-icon" style="width:13px;height:13px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
  chevRight: '<svg class="svg-icon" style="width:13px;height:13px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
  copy: '<svg class="svg-icon" style="width:13px;height:13px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  bookmark: '<svg class="svg-icon" style="width:13px;height:13px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>',
  check: '<svg class="svg-icon" style="width:12px;height:12px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  trash: '<svg class="svg-icon" style="width:13px;height:13px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>'
};

export class DemoController {
  constructor(showToast) {
    this.showToast = showToast;
    this.mehrab = {
      tab: 'mushaf',
      pageIdx: 0,
      selectedAyah: 1,
      highlights: new Set(['0:1']),
      reciterIdx: 0,
      playing: false,
      dhikrIdx: 0,
      count: 17,
      qiblaAngle: 136
    };
    this.sadqa = {
      running: false,
      activeStep: -1,
      nextReciterB: false,
      totalRendered: 112,
      lastAddedIdx: -1,
      slots: Array.from({ length: 112 }, (_, i) => ({
        day: Math.floor(i / 4) + 1,
        hour: ['00:00', '06:00', '12:00', '18:00'][i % 4],
        reciterB: i % 2 === 1
      })),
      logs: [
        '[06:00:01] GitHub Actions cron triggered (every 6h)',
        '[06:00:04] Archive pointer: Surah 002 · Ayah 255 (Al-Minshawi)',
        '[06:00:11] FFmpeg 1080x1920 render complete · 4.2 MB',
        '[06:00:14] Meta Graph API -> Scheduled slot #112/112 (28-day rolling queue healthy)'
      ]
    };
    this.tarteeb = {
      showInspector: false
    };
    this.fitness = {
      split: 'push',
      data: JSON.parse(JSON.stringify(WORKOUT_SPLITS))
    };
    this.centerpro = {
      tenant: 'altafawok',
      role: 'owner',
      scanned: 14,
      studentIdx: 0,
      logs: [
        'Dashboard loaded for Al-Tafawok Center (SQLite database ready)',
        'Role verified: Owner — all 11 modules unlocked',
        '6 automated test suites passing (security, sync, billing, exams)'
      ]
    };
    this.nabdcrm = {
      payment: 'InstaPay',
      sales: 14200,
      expenses: 4800,
      invoices: 18,
      logs: [
        'Invoice #18 paid via InstaPay — 850 EGP',
        '25/25 automated tests passing across 3 suites'
      ]
    };
    this.masroufy = {
      wallet: 'InstaPay',
      budget: 6000,
      spent: 2850,
      daysLeft: 12,
      wallets: { Cash: 1450, Bank: 5200, InstaPay: 3100 }
    };
    this.devaa = {
      service: 'Web Platform',
      langMode: 'EN',
      queue: [
        { client: 'Al-Nour Clinic', service: 'Web Platform', status: 'In Review' },
        { client: 'FastShip EG', service: 'Android App', status: 'In Progress' }
      ]
    };
  }

  async render(projectId, container) {
    if (!container) return;
    switch (projectId) {
      case 'mehrab':
        this.renderMehrab(container);
        break;
      case 'centerpro':
        this.renderCenterPro(container);
        break;
      case 'nabdcrm':
        this.renderNabdCrm(container);
        break;
      case 'masroufy':
        this.renderMasroufy(container);
        break;
      case 'devaa':
        this.renderDevaa(container);
        break;
      case 'sadqa':
        this.renderSadqa(container);
        break;
      case 'tarteeb':
        await this.renderTarteeb(container);
        break;
      case 'fitnessawy':
        this.renderFitness(container);
        break;
    }
  }

  // 1. MEHRAB UNIFIED — MUSHAF READER + COMPANION (TASBIH & QIBLA)
  renderMehrab(container) {
    const page = MUSHAF_PAGES[this.mehrab.pageIdx];
    const selected = page.ayahs.find((a) => a.n === this.mehrab.selectedAyah) || page.ayahs[0];
    const reciter = RECITERS[this.mehrab.reciterIdx];
    const adhkar = ['SubhanAllah', 'Alhamdulillah', 'Allahu Akbar'];
    const currentDhikr = adhkar[this.mehrab.dhikrIdx];

    const modeTabs = `
      <div class="siraj-controls">
        <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
          <button type="button" class="mini-btn ${this.mehrab.tab === 'mushaf' ? 'primary' : ''}" data-mehrab-tab="mushaf">
            Offline Mushaf Reader
          </button>
          <button type="button" class="mini-btn ${this.mehrab.tab === 'companion' ? 'primary' : ''}" data-mehrab-tab="companion">
            Tasbih &amp; Qibla
          </button>
        </div>
        ${this.mehrab.tab === 'mushaf' ? `
          <div style="display:flex;gap:0.4rem;align-items:center;flex-wrap:wrap;">
            <button type="button" class="mini-btn" data-mushaf-prev>${SVG.chevLeft} Prev</button>
            <button type="button" class="mini-btn" data-mushaf-next>Next ${SVG.chevRight}</button>
            <select class="mini-btn" data-mushaf-reciter aria-label="Reciter">
              ${RECITERS.map((r, i) => `<option value="${i}" ${i === this.mehrab.reciterIdx ? 'selected' : ''}>${r.en}</option>`).join('')}
            </select>
            <button type="button" class="mini-btn ${this.mehrab.playing ? 'emerald' : 'primary'}" data-mushaf-play>
              ${this.mehrab.playing ? `${SVG.stop} Stop` : `${SVG.play} Play`}
            </button>
          </div>
        ` : `<span class="mono" style="font-size:0.74rem;color:var(--emerald);">Google Play · 100+ Installs · Zero Ads</span>`}
      </div>
    `;

    const mushafView = `
      <div class="siraj-book" id="mehrab-book-page">
        <div class="siraj-mushaf-header">
          <span>${page.juzEn}</span>
          <span>Page ${page.page}</span>
        </div>
        <div class="siraj-surah-banner">
          ${page.surahEn}
        </div>
        <div class="siraj-ayahs">
          ${page.ayahs.map((a) => {
            const hKey = `${this.mehrab.pageIdx}:${a.n}`;
            const cls = [
              'siraj-ayah',
              a.n === selected.n ? 'selected' : '',
              this.mehrab.highlights.has(hKey) ? 'highlighted' : ''
            ].join(' ');
            return `<span class="${cls}" data-ayah="${a.n}">${a.ar}<span class="ayah-num">(${a.n})</span></span> `;
          }).join('')}
        </div>
      </div>

      <div class="siraj-inspector">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.35rem;">
          <strong style="color:var(--accent);">Ayah ${selected.n} Tafsir</strong>
          <span class="mono" style="font-size:0.72rem;color:var(--emerald);">
            ${this.mehrab.playing ? `RECITING · ${reciter.en}` : `READY · ${reciter.en}`}
          </span>
        </div>
        <div style="color:var(--text-muted);">${selected.tafsirEn}</div>
        <div class="siraj-inspector-actions">
          <button type="button" class="mini-btn" data-mushaf-highlight>${SVG.bookmark} Highlight</button>
          <button type="button" class="mini-btn" data-mushaf-copy>${SVG.copy} Copy Ayah</button>
        </div>
      </div>

      <div class="siraj-meta-bar">
        <div class="meta-pill-box">
          <strong>~110 MB</strong>
          <span>Full Mushaf cached offline</span>
        </div>
        <div class="meta-pill-box">
          <strong>142 ms</strong>
          <span>Hybrid WebView cold start</span>
        </div>
        <div class="meta-pill-box">
          <strong>100+ Installs</strong>
          <span>Google Play · Free &amp; zero ads</span>
        </div>
      </div>
    `;

    const companionView = `
      <div class="mehrab-telemetry">
        <div class="meta-pill-box">
          <strong>142 ms</strong>
          <span>WebView Cold Start</span>
        </div>
        <div class="meta-pill-box">
          <strong>0 Ads · Free</strong>
          <span>Clean Offline UX</span>
        </div>
        <div class="meta-pill-box">
          <strong>Al Sharqia · 17:04</strong>
          <span>Next Adhan Alert (GPS)</span>
        </div>
      </div>

      <div class="mehrab-shell">
        <div class="tasbih-widget">
          <div style="font-weight:700;font-size:0.9rem;">Interactive Tasbih</div>
          <button class="tasbih-ring" data-tasbih-tap type="button">
            <span class="tasbih-count" dir="ltr">${this.mehrab.count}</span>
            <span class="mono" dir="ltr" style="font-size:0.7rem;color:var(--text-faint);">/ 33</span>
          </button>
          <div style="font-weight:700;font-size:1.05rem;color:var(--accent);">${currentDhikr}</div>
          <div style="display:flex;gap:0.4rem;">
            <button type="button" class="mini-btn" data-tasbih-next>Next Dhikr</button>
            <button type="button" class="mini-btn" data-tasbih-reset>Reset</button>
          </div>
        </div>

        <div class="qibla-widget">
          <div style="font-weight:700;font-size:0.9rem;">Qibla Compass (Location)</div>
          <div class="compass-dial">
            <div class="compass-needle" style="transform:rotate(${this.mehrab.qiblaAngle}deg);"></div>
          </div>
          <div class="mono" style="font-size:0.8rem;color:var(--accent);">${this.mehrab.qiblaAngle}° SE · Kaaba</div>
          <input type="range" min="0" max="359" value="${this.mehrab.qiblaAngle}" data-qibla-range style="width:100%;" aria-label="Compass angle">
        </div>
      </div>
    `;

    container.innerHTML = `${modeTabs}${this.mehrab.tab === 'mushaf' ? mushafView : companionView}`;

    container.querySelectorAll('[data-mehrab-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.playClick();
        this.mehrab.tab = btn.dataset.mehrabTab;
        this.renderMehrab(container);
      });
    });

    if (this.mehrab.tab === 'mushaf') {
      container.querySelector('[data-mushaf-prev]')?.addEventListener('click', () => {
        sound.playPageFlip();
        container.querySelector('#mehrab-book-page')?.classList.add('flipping');
        setTimeout(() => {
          this.mehrab.pageIdx = (this.mehrab.pageIdx - 1 + MUSHAF_PAGES.length) % MUSHAF_PAGES.length;
          this.mehrab.selectedAyah = 1;
          this.renderMehrab(container);
        }, 170);
      });

      container.querySelector('[data-mushaf-next]')?.addEventListener('click', () => {
        sound.playPageFlip();
        container.querySelector('#mehrab-book-page')?.classList.add('flipping');
        setTimeout(() => {
          this.mehrab.pageIdx = (this.mehrab.pageIdx + 1) % MUSHAF_PAGES.length;
          this.mehrab.selectedAyah = 1;
          this.renderMehrab(container);
        }, 170);
      });

      container.querySelectorAll('[data-ayah]').forEach((el) => {
        el.addEventListener('click', () => {
          sound.playClick();
          this.mehrab.selectedAyah = Number(el.dataset.ayah);
          this.renderMehrab(container);
        });
      });

      container.querySelector('[data-mushaf-reciter]')?.addEventListener('change', (e) => {
        sound.playClick();
        this.mehrab.reciterIdx = Number(e.target.value);
        this.renderMehrab(container);
      });

      container.querySelector('[data-mushaf-play]')?.addEventListener('click', () => {
        this.mehrab.playing = !this.mehrab.playing;
        if (this.mehrab.playing) sound.playChime();
        else sound.playClick();
        this.renderMehrab(container);
      });

      container.querySelector('[data-mushaf-highlight]')?.addEventListener('click', () => {
        sound.playClick();
        const key = `${this.mehrab.pageIdx}:${selected.n}`;
        if (this.mehrab.highlights.has(key)) this.mehrab.highlights.delete(key);
        else this.mehrab.highlights.add(key);
        this.renderMehrab(container);
      });

      container.querySelector('[data-mushaf-copy]')?.addEventListener('click', () => {
        sound.playPulse();
        navigator.clipboard?.writeText(`${selected.ar} (${selected.n}) — ${page.surahEn}`).catch(() => {});
        this.showToast('Ayah copied to clipboard');
      });
    } else {
      container.querySelector('[data-tasbih-tap]')?.addEventListener('click', () => {
        sound.playClick();
        this.mehrab.count += 1;
        if (this.mehrab.count > 33) {
          this.mehrab.count = 1;
          this.mehrab.dhikrIdx = (this.mehrab.dhikrIdx + 1) % adhkar.length;
          sound.playChime();
        }
        this.renderMehrab(container);
      });

      container.querySelector('[data-tasbih-next]')?.addEventListener('click', () => {
        sound.playClick();
        this.mehrab.dhikrIdx = (this.mehrab.dhikrIdx + 1) % adhkar.length;
        this.mehrab.count = 0;
        this.renderMehrab(container);
      });

      container.querySelector('[data-tasbih-reset]')?.addEventListener('click', () => {
        sound.playClick();
        this.mehrab.count = 0;
        this.renderMehrab(container);
      });

      container.querySelector('[data-qibla-range]')?.addEventListener('input', (e) => {
        this.mehrab.qiblaAngle = Number(e.target.value);
        const needle = container.querySelector('.compass-needle');
        if (needle) needle.style.transform = `rotate(${this.mehrab.qiblaAngle}deg)`;
      });
    }
  }

  // 2. CENTERPRO MULTI-TENANT SAAS
  renderCenterPro(container) {
    const tenants = {
      'mr-ahmed': { name: 'Mr. Ahmed Math Academy', plan: 'Basic', price: '350 EGP/mo', branches: 1, sampleId: 'AHM-1001' },
      'dr-sara': { name: 'Dr. Sara Biology Platform', plan: 'Pro', price: '750 EGP/mo', branches: 1, sampleId: 'SAR-2001' },
      altafawok: { name: 'Al-Tafawok Center', plan: 'Enterprise', price: '1,450 EGP/mo', branches: 2, sampleId: 'STU-1001' }
    };
    const roleModules = {
      owner: ['Students', 'QR Attendance', 'Rooms', 'Exams', 'Billing & Shifts', 'Inventory', 'HR & Payroll', 'CRM', 'Insights', 'Backups', 'SaaS Plan'],
      supervisor: ['Students', 'QR Attendance', 'Rooms', 'Exams', 'Inventory', 'CRM', 'Churn Insights'],
      instructor: ['QR Attendance', 'Exams', 'Rooms', 'Student Roster'],
      accountant: ['Billing & Shifts', 'Expenses', 'Inventory', 'HR & Payroll', 'CSV Export'],
      receptionist: ['Students', 'QR Attendance', 'Billing & Shifts', 'Handouts', 'CRM Tickets']
    };
    const sampleStudents = ['STU-1001', 'STU-1002', 'STU-1003', 'AHM-1001', 'SAR-2001'];
    const tInfo = tenants[this.centerpro.tenant];
    const mods = roleModules[this.centerpro.role];

    container.innerHTML = `
      <div class="siraj-controls">
        <div style="display:flex;gap:0.4rem;flex-wrap:wrap;align-items:center;">
          <span class="mono" style="font-size:0.7rem;color:var(--text-faint);">TENANT:</span>
          ${Object.entries(tenants).map(([slug, info]) => `
            <button type="button" class="mini-btn ${this.centerpro.tenant === slug ? 'primary' : ''}" data-cp-tenant="${slug}">
              ${slug} (${info.plan})
            </button>
          `).join('')}
        </div>
        <button type="button" class="mini-btn emerald" data-cp-scan>
          ${SVG.check} Scan Student QR
        </button>
      </div>

      <div class="mehrab-telemetry">
        <div class="meta-pill-box">
          <strong>Admin: ${this.centerpro.tenant}</strong>
          <span>${tInfo.name} · ${tInfo.branches} branch${tInfo.branches > 1 ? 'es' : ''}</span>
        </div>
        <div class="meta-pill-box">
          <strong>Student &amp; Parent Portal</strong>
          <span>Private portal · ${tInfo.price}</span>
        </div>
        <div class="meta-pill-box">
          <strong>${this.centerpro.scanned} checked in</strong>
          <span>Saved locally in SQLite</span>
        </div>
      </div>

      <div class="siraj-inspector">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.55rem;">
          <strong style="font-size:0.84rem;">Staff Permissions</strong>
          <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
            ${Object.keys(roleModules).map((r) => `
              <button type="button" class="mini-btn ${this.centerpro.role === r ? 'primary' : ''}" data-cp-role="${r}" style="min-height:28px;padding:0.2rem 0.52rem;font-size:0.7rem;">
                ${r}
              </button>
            `).join('')}
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:0.38rem;">
          ${mods.map((m) => `<span class="pill-tag" style="color:var(--text);">${m}</span>`).join('')}
        </div>
      </div>

      <div class="bot-console">${this.centerpro.logs.map((l) => `<div>${l}</div>`).join('')}</div>
    `;

    container.querySelectorAll('[data-cp-tenant]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.playClick();
        const slug = btn.dataset.cpTenant;
        this.centerpro.tenant = slug;
        this.centerpro.logs.unshift(`Switched center to ${tenants[slug].name} (${tenants[slug].plan} plan)`);
        this.centerpro.logs = this.centerpro.logs.slice(0, 5);
        this.renderCenterPro(container);
      });
    });

    container.querySelectorAll('[data-cp-role]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.playClick();
        const role = btn.dataset.cpRole;
        this.centerpro.role = role;
        this.centerpro.logs.unshift(`Permission changed to ${role} — ${roleModules[role].length} modules available`);
        this.centerpro.logs = this.centerpro.logs.slice(0, 5);
        this.renderCenterPro(container);
      });
    });

    container.querySelector('[data-cp-scan]')?.addEventListener('click', () => {
      sound.playPulse();
      const studentCode = sampleStudents[this.centerpro.studentIdx % sampleStudents.length];
      this.centerpro.studentIdx += 1;
      this.centerpro.scanned += 1;
      this.centerpro.logs.unshift(`Attendance recorded for ${studentCode} at ${tenants[this.centerpro.tenant].name}`);
      this.centerpro.logs = this.centerpro.logs.slice(0, 5);
      this.renderCenterPro(container);
      this.showToast(`Checked in ${studentCode} (${this.centerpro.tenant})`);
    });
  }

  // 3. NABD360 CRM — POS & PROFIT CALCULATOR
  renderNabdCrm(container) {
    const items = [
      { label: 'Starter Pack', price: 450 },
      { label: 'Retail Bundle', price: 1200 },
      { label: 'Annual Plan', price: 2800 }
    ];
    const netProfit = this.nabdcrm.sales - this.nabdcrm.expenses;
    container.innerHTML = `
      <div class="siraj-controls">
        <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
          ${['Cash', 'InstaPay', 'Vodafone Cash'].map((p) => `
            <button type="button" class="mini-btn ${this.nabdcrm.payment === p ? 'primary' : ''}" data-nc-pay="${p}">${p}</button>
          `).join('')}
        </div>
        <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
          ${items.map((it) => `
            <button type="button" class="mini-btn emerald" data-nc-add="${it.price}" data-nc-label="${it.label}">+ ${it.label} (${it.price} EGP)</button>
          `).join('')}
        </div>
      </div>
      <div class="mehrab-telemetry">
        <div class="meta-pill-box"><strong>${this.nabdcrm.sales.toLocaleString()} EGP</strong><span>Total sales (${this.nabdcrm.invoices} invoices)</span></div>
        <div class="meta-pill-box"><strong>${this.nabdcrm.expenses.toLocaleString()} EGP</strong><span>Recorded expenses</span></div>
        <div class="meta-pill-box"><strong style="color:var(--emerald);">${netProfit.toLocaleString()} EGP</strong><span>Net profit (live)</span></div>
      </div>
      <div class="bot-console">${this.nabdcrm.logs.map((l) => `<div>${l}</div>`).join('')}</div>
    `;
    container.querySelectorAll('[data-nc-pay]').forEach((b) => b.addEventListener('click', () => {
      sound.playClick();
      this.nabdcrm.payment = b.dataset.ncPay;
      this.renderNabdCrm(container);
    }));
    container.querySelectorAll('[data-nc-add]').forEach((b) => b.addEventListener('click', () => {
      sound.playPulse();
      const amt = Number(b.dataset.ncAdd);
      this.nabdcrm.sales += amt;
      this.nabdcrm.invoices += 1;
      this.nabdcrm.logs.unshift(`Invoice #${this.nabdcrm.invoices} (${b.dataset.ncLabel}) paid via ${this.nabdcrm.payment} — ${amt} EGP`);
      this.nabdcrm.logs = this.nabdcrm.logs.slice(0, 5);
      this.renderNabdCrm(container);
      this.showToast(`Recorded ${amt} EGP via ${this.nabdcrm.payment}`);
    }));
  }

  // 4. MASROUFY — MULTI-WALLET & SAFE DAILY SPEND
  renderMasroufy(container) {
    const remaining = Math.max(0, this.masroufy.budget - this.masroufy.spent);
    const safeDaily = Math.floor(remaining / this.masroufy.daysLeft);
    const wEntries = Object.entries(this.masroufy.wallets);
    const totalBal = wEntries.reduce((s, [, v]) => s + v, 0);
    container.innerHTML = `
      <div class="siraj-controls">
        <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
          ${wEntries.map(([name, bal]) => `
            <button type="button" class="mini-btn ${this.masroufy.wallet === name ? 'primary' : ''}" data-ms-w="${name}">${name} (${bal} EGP)</button>
          `).join('')}
        </div>
        <span class="mono" style="font-size:0.74rem;color:var(--emerald);">Supabase Sync Ready</span>
      </div>
      <div class="mehrab-telemetry">
        <div class="meta-pill-box"><strong>${totalBal.toLocaleString()} EGP</strong><span>Combined wallets balance</span></div>
        <div class="meta-pill-box"><strong>${remaining.toLocaleString()} EGP</strong><span>Monthly budget left</span></div>
        <div class="meta-pill-box"><strong style="color:var(--accent);">${safeDaily} EGP/day</strong><span>Safe daily spend (${this.masroufy.daysLeft}d left)</span></div>
      </div>
      <form class="tarteeb-form" data-ms-form>
        <input class="tarteeb-input" name="amount" type="number" min="1" placeholder="Expense amount in EGP (e.g. 150)..." />
        <button class="mini-btn primary" type="submit">Log to ${this.masroufy.wallet}</button>
      </form>
    `;
    container.querySelectorAll('[data-ms-w]').forEach((b) => b.addEventListener('click', () => {
      sound.playClick();
      this.masroufy.wallet = b.dataset.msW;
      this.renderMasroufy(container);
    }));
    container.querySelector('[data-ms-form]')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = Number(e.target.amount.value);
      if (!val || val <= 0) return;
      sound.playPulse();
      this.masroufy.wallets[this.masroufy.wallet] = Math.max(0, this.masroufy.wallets[this.masroufy.wallet] - val);
      this.masroufy.spent += val;
      this.renderMasroufy(container);
      this.showToast(`Logged ${val} EGP from ${this.masroufy.wallet}`);
    });
  }

  // 5. DEVA&A PLATFORM — AGENCY BOOKING & STUDIO QUEUE
  renderDevaa(container) {
    container.innerHTML = `
      <div class="siraj-controls">
        <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
          ${['Web Platform', 'Android App', 'Business System'].map((s) => `
            <button type="button" class="mini-btn ${this.devaa.service === s ? 'primary' : ''}" data-dv-s="${s}">${s}</button>
          `).join('')}
        </div>
        <button type="button" class="mini-btn" data-dv-lang>Mode: ${this.devaa.langMode}</button>
      </div>
      <form class="tarteeb-form" data-dv-form>
        <input class="tarteeb-input" name="client" placeholder="Client or company name..." />
        <button class="mini-btn emerald" type="submit">Book Consultation</button>
      </form>
      <div class="tarteeb-list">
        ${this.devaa.queue.map((q) => `
          <div class="tarteeb-item">
            <div class="tarteeb-item-left"><strong>${this._escape(q.client)}</strong><span style="color:var(--text-muted);font-size:0.78rem;">· ${q.service}</span></div>
            <span class="pill-tag" style="color:var(--emerald);">${q.status}</span>
          </div>
        `).join('')}
      </div>
    `;
    container.querySelectorAll('[data-dv-s]').forEach((b) => b.addEventListener('click', () => {
      sound.playClick();
      this.devaa.service = b.dataset.dvS;
      this.renderDevaa(container);
    }));
    container.querySelector('[data-dv-lang]')?.addEventListener('click', () => {
      sound.playClick();
      this.devaa.langMode = this.devaa.langMode === 'EN' ? 'AR (RTL)' : 'EN';
      this.renderDevaa(container);
    });
    container.querySelector('[data-dv-form]')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = e.target.client.value.trim();
      if (!name) return;
      sound.playChime();
      this.devaa.queue.unshift({ client: name, service: this.devaa.service, status: 'Booked' });
      this.renderDevaa(container);
      this.showToast(`Consultation booked for ${name}`);
    });
  }

  // 6. SADQA BOT LIVE PIPELINE
  renderSadqa(container) {
    const steps = [
      { n: '01', title: 'Repo Archive', sub: 'Mushaf order' },
      { n: '02', title: 'GitHub Actions', sub: 'Auto video render' },
      { n: '03', title: 'Meta Graph API', sub: 'Graph schedule' },
      { n: '04', title: 'Facebook Page', sub: 'Every 6 hours' }
    ];

    container.innerHTML = `
      <div class="pipeline-nodes">
        ${steps.map((s, idx) => `
          <div class="pipe-node ${this.sadqa.activeStep === idx ? 'running' : ''}">
            <div class="pipe-step">STEP ${s.n}</div>
            <div class="pipe-title">${s.title}</div>
            <div class="pipe-sub">${s.sub}</div>
          </div>
        `).join('')}
      </div>

      <div class="queue-header">
        <div>
          <strong style="font-size:0.86rem;">Rolling 28-Day Queue (112 Scheduled Posts)</strong>
          <div style="font-size:0.74rem;color:var(--text-muted);display:flex;gap:0.75rem;align-items:center;margin-top:0.15rem;">
            <span style="display:inline-flex;align-items:center;gap:0.3rem;"><span style="width:9px;height:9px;border-radius:2px;background:var(--emerald);display:inline-block;"></span> Reciter A (Minshawi)</span>
            <span style="display:inline-flex;align-items:center;gap:0.3rem;"><span style="width:9px;height:9px;border-radius:2px;background:var(--accent);display:inline-block;"></span> Reciter B (Husary)</span>
          </div>
        </div>
        <button type="button" class="mini-btn emerald" data-bot-trigger ${this.sadqa.running ? 'disabled' : ''}>
          ${this.sadqa.running ? 'Running pipeline...' : `${SVG.play} Trigger Cron Cycle`}
        </button>
      </div>

      <div class="queue-grid-112" title="112 scheduled video slots (4/day x 28 days)">
        ${this.sadqa.slots.map((slot, idx) => `
          <div class="q-slot ${slot.reciterB ? 'reciter-b' : ''} ${this.sadqa.lastAddedIdx === idx ? 'just-added' : ''}"
               data-slot-idx="${idx}"
               title="Day ${slot.day} · ${slot.hour} · ${slot.reciterB ? 'Reciter B (Husary)' : 'Reciter A (Minshawi)'}"></div>
        `).join('')}
      </div>

      <div class="bot-console">${this.sadqa.logs.map((l) => `<div>${l}</div>`).join('')}</div>
    `;

    container.querySelector('[data-bot-trigger]')?.addEventListener('click', () => {
      if (this.sadqa.running) return;
      this.sadqa.running = true;
      sound.playPulse();

      const runStep = (idx) => {
        this.sadqa.activeStep = idx;
        this.renderSadqa(container);
        if (idx < 3) {
          setTimeout(() => runStep(idx + 1), 320);
        } else {
          setTimeout(() => {
            this.sadqa.running = false;
            this.sadqa.activeStep = -1;
            this.sadqa.totalRendered += 1;
            const slotIdx = (this.sadqa.totalRendered - 1) % 112;
            this.sadqa.nextReciterB = !this.sadqa.nextReciterB;
            this.sadqa.slots[slotIdx].reciterB = this.sadqa.nextReciterB;
            this.sadqa.lastAddedIdx = slotIdx;
            const recName = this.sadqa.nextReciterB ? 'Al-Husary' : 'Al-Minshawi';
            const ts = new Date().toTimeString().slice(0, 8);
            this.sadqa.logs.unshift(`[${ts}] Topped up slot #${slotIdx + 1}/112 -> ${recName} · 0 manual work`);
            this.sadqa.logs = this.sadqa.logs.slice(0, 6);
            sound.playChime();
            this.renderSadqa(container);
            this.showToast('Rendered & topped up slot in 112-post queue');
          }, 340);
        }
      };
      runStep(0);
    });

    container.querySelectorAll('[data-slot-idx]').forEach((el) => {
      el.addEventListener('click', () => {
        sound.playClick();
        const i = Number(el.dataset.slotIdx);
        const s = this.sadqa.slots[i];
        this.showToast(`Day ${s.day} · ${s.hour} · ${s.reciterB ? 'Al-Husary' : 'Al-Minshawi'}`);
      });
    });
  }

  // 3. TARTEEB REAL INDEXEDDB DASHBOARD
  async renderTarteeb(container) {
    await tarteebDB.init();
    const [tasks, habits, snapshot] = await Promise.all([
      tarteebDB.getTasks(),
      tarteebDB.getHabits(),
      tarteebDB.getInspectorSnapshot()
    ]);

    container.innerHTML = `
      <form class="tarteeb-form" data-tarteeb-form>
        <input class="tarteeb-input" name="task" autocomplete="off"
               placeholder="Add a task saved in browser IndexedDB (persists offline)..." />
        <button class="mini-btn primary" type="submit">+ Save Local</button>
      </form>

      <div class="tarteeb-columns">
        <div>
          <div style="font-size:0.78rem;font-weight:700;color:var(--text-muted);margin-bottom:0.45rem;">
            Local Tasks (${tasks.length})
          </div>
          <div class="tarteeb-list">
            ${tasks.map((t) => `
              <div class="tarteeb-item ${t.done ? 'done' : ''}">
                <div class="tarteeb-item-left">
                  <button type="button" class="tarteeb-check" data-task-toggle="${t.id}" aria-label="Toggle task">${t.done ? SVG.check : ''}</button>
                  <span class="tarteeb-title">${this._escape(t.title)}</span>
                </div>
                <button type="button" class="mini-btn" data-task-del="${t.id}" aria-label="Delete task">${SVG.trash}</button>
              </div>
            `).join('')}
          </div>
        </div>

        <div>
          <div style="font-size:0.78rem;font-weight:700;color:var(--text-muted);margin-bottom:0.45rem;">
            Daily Habit Streaks
          </div>
          <div style="display:flex;flex-direction:column;gap:0.45rem;">
            ${habits.map((h) => `
              <button type="button" class="habit-card ${h.done ? 'done' : ''}" data-habit-toggle="${h.id}">
                <span>${h.nameEn}</span>
                <span class="mono" style="color:var(--emerald);font-weight:600;font-size:0.72rem;">${h.streak}d streak</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">
        <span class="mono" style="font-size:0.73rem;color:var(--emerald);">
          ${snapshot.engine} · ${snapshot.recordCount} records persisted
        </span>
        <div style="display:flex;gap:0.45rem;">
          <button type="button" class="mini-btn" data-toggle-idb>
            ${this.tarteeb.showInspector ? 'Hide DB Inspector' : 'Inspect IndexedDB'}
          </button>
          <button type="button" class="mini-btn" data-reset-idb>Reset Demo</button>
        </div>
      </div>

      ${this.tarteeb.showInspector ? `<div class="idb-inspector">${this._escape(JSON.stringify(snapshot, null, 2))}</div>` : ''}
    `;

    container.querySelector('[data-tarteeb-form]')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = e.target.querySelector('input[name="task"]');
      const val = input.value.trim();
      if (!val) return;
      sound.playPulse();
      await tarteebDB.addTask(val, 'Custom');
      this.renderTarteeb(container);
      this.showToast('Saved locally to IndexedDB');
    });

    container.querySelectorAll('[data-task-toggle]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        sound.playClick();
        await tarteebDB.toggleTask(btn.dataset.taskToggle);
        this.renderTarteeb(container);
      });
    });

    container.querySelectorAll('[data-task-del]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        sound.playClick();
        await tarteebDB.deleteTask(btn.dataset.taskDel);
        this.renderTarteeb(container);
      });
    });

    container.querySelectorAll('[data-habit-toggle]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        sound.playChime();
        await tarteebDB.toggleHabit(btn.dataset.habitToggle);
        this.renderTarteeb(container);
      });
    });

    container.querySelector('[data-toggle-idb]')?.addEventListener('click', () => {
      sound.playClick();
      this.tarteeb.showInspector = !this.tarteeb.showInspector;
      this.renderTarteeb(container);
    });

    container.querySelector('[data-reset-idb]')?.addEventListener('click', async () => {
      sound.playClick();
      await tarteebDB.resetDemo();
      this.renderTarteeb(container);
      this.showToast('Demo IndexedDB reset');
    });
  }

  // 4. FITNESSAWY WORKOUT TRACKER
  renderFitness(container) {
    const list = this.fitness.data[this.fitness.split];
    const totalVolume = list.reduce((sum, ex) => sum + (ex.done ? ex.kg * ex.reps * 3 : 0), 0);
    const doneCount = list.filter((e) => e.done).length;

    container.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:0.6rem;flex-wrap:wrap;">
        <div class="split-tabs">
          ${['push', 'pull', 'legs'].map((sp) => `
            <button type="button" class="mini-btn ${this.fitness.split === sp ? 'primary' : ''}" data-split="${sp}">
              ${sp.toUpperCase()} SPLIT
            </button>
          `).join('')}
        </div>
        <span class="mono" style="font-size:0.78rem;color:var(--coral);font-weight:600;">
          Logged Volume: <span dir="ltr">${totalVolume.toLocaleString()} kg (${doneCount}/${list.length})</span>
        </span>
      </div>

      <div class="workout-table">
        ${list.map((ex, idx) => `
          <div class="workout-row">
            <div>
              <strong>${ex.nameEn}</strong>
              <div dir="ltr" style="font-size:0.7rem;color:var(--text-muted);unicode-bidi:isolate;">3 sets × ${ex.reps} reps</div>
            </div>
            <label style="font-size:0.68rem;color:var(--text-muted);">
              KG
              <input class="workout-num" type="number" min="0" value="${ex.kg}" data-fit-kg="${idx}">
            </label>
            <label style="font-size:0.68rem;color:var(--text-muted);">
              REPS
              <input class="workout-num" type="number" min="1" value="${ex.reps}" data-fit-reps="${idx}">
            </label>
            <button type="button" class="mini-btn ${ex.done ? 'emerald' : ''}" data-fit-done="${idx}">
              ${ex.done ? `${SVG.check} Logged` : 'Log'}
            </button>
          </div>
        `).join('')}
      </div>
    `;

    container.querySelectorAll('[data-split]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.playClick();
        this.fitness.split = btn.dataset.split;
        this.renderFitness(container);
      });
    });

    container.querySelectorAll('[data-fit-kg]').forEach((inp) => {
      inp.addEventListener('change', (e) => {
        list[Number(inp.dataset.fitKg)].kg = Math.max(0, Number(e.target.value) || 0);
        this.renderFitness(container);
      });
    });

    container.querySelectorAll('[data-fit-reps]').forEach((inp) => {
      inp.addEventListener('change', (e) => {
        list[Number(inp.dataset.fitReps)].reps = Math.max(1, Number(e.target.value) || 1);
        this.renderFitness(container);
      });
    });

    container.querySelectorAll('[data-fit-done]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.playPulse();
        const idx = Number(btn.dataset.fitDone);
        list[idx].done = !list[idx].done;
        this.renderFitness(container);
      });
    });
  }

  _escape(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
}
