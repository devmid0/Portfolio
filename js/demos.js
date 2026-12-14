// All 6 live interactive project sandboxes inside the Living Product Lab

import { sound } from './sound.js';
import { tarteebDB } from './tarteeb-db.js';

// Authentic short Surahs for Siraj live Mushaf page-turn experience
const MUSHAF_PAGES = [
  {
    page: 1,
    juzEn: 'Juz 1 · Hizb 1',
    surahEn: 'Surah Al-Fatiha',
    surah: 'سُورَةُ الفَاتِحَةِ',
    ayahs: [
      { n: 1, ar: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', tafsirAr: 'أبدأ القراءة متبركاً باسم الله ذي الرحمة الواسعة العامة والخاصة.', tafsirEn: 'Opening in the name of Allah, the Entirely Merciful, the Especially Merciful.' },
      { n: 2, ar: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ', tafsirAr: 'الثناء الكامل لله وحده مالك الخلق ومربيهم بنعمه.', tafsirEn: 'All praise and gratitude belong exclusively to Allah, Lord of all worlds.' },
      { n: 3, ar: 'الرَّحْمَٰنِ الرَّحِيمِ', tafsirAr: 'ذو الرحمة الشاملة لجميع الخلق، والرحمة الخاصة بالمؤمنين.', tafsirEn: 'The Most Compassionate in essence, the Most Merciful in action.' },
      { n: 4, ar: 'مَالِكِ يَوْمِ الدِّينِ', tafsirAr: 'المتفرد بالحكم والجزاء يوم القيامة.', tafsirEn: 'Sovereign Master of the Day of Recompense.' },
      { n: 5, ar: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ', tafsirAr: 'نخصك وحدك بالعبادة ونطلب منك وحدك العون في كل أمر.', tafsirEn: 'You alone we worship, and You alone we ask for help.' },
      { n: 6, ar: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ', tafsirAr: 'دلنا وأرشدنا ووفقنا إلى الطريق الواضح القويم.', tafsirEn: 'Guide us firmly along the straight path.' },
      { n: 7, ar: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ', tafsirAr: 'طريق أهل الهداية والنعمة من النبيين والصالحين.', tafsirEn: 'The path of those You have blessed — steadfast in truth and knowledge.' }
    ]
  },
  {
    page: 604,
    juzEn: 'Juz 30 · Hizb 60',
    surahEn: 'Surah Al-Ikhlas',
    surah: 'سُورَةُ الإِخْلَاصِ',
    ayahs: [
      { n: 1, ar: 'قُلْ هُوَ اللَّهُ أَحَدٌ', tafsirAr: 'أعلن التوحيد الخالص: الله واحد أحد لا شريك له ولا مثيل.', tafsirEn: 'Say: He is Allah, One and Indivisible.' },
      { n: 2, ar: 'اللَّهُ الصَّمَدُ', tafsirAr: 'السيد الكامل الذي تقصده الخلائق كلها في حوائجها وهو غني عنها.', tafsirEn: 'Allah, the Eternal Refuge upon whom all creation depends.' },
      { n: 3, ar: 'لَمْ يَلِدْ وَلَمْ يُولَدْ', tafsirAr: 'منزه عن الولد والوالد، أزلي أبدي سبحانه.', tafsirEn: 'He neither begets nor is born.' },
      { n: 4, ar: 'وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ', tafsirAr: 'لا يماثله ولا يكافئه أحد من خلقه في ذاته أو صفاته.', tafsirEn: 'Nor is there to Him any equivalent.' }
    ]
  },
  {
    page: 604,
    juzEn: 'Juz 30 · Hizb 60',
    surahEn: 'Surah Al-Falaq',
    surah: 'سُورَةُ الفَلَقِ',
    ayahs: [
      { n: 1, ar: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ', tafsirAr: 'أعتصم وألتجئ برب الصبح الذي يفلق الظلمة بالنور.', tafsirEn: 'Say: I seek refuge in the Lord of daybreak.' },
      { n: 2, ar: 'مِن شَرِّ مَا خَلَقَ', tafsirAr: 'استعاذة شاملة من شر كل مخلوق فيه أذى.', tafsirEn: 'From the harm of whatever He has created.' },
      { n: 3, ar: 'وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ', tafsirAr: 'ومن شر الليل شديد الظلمة إذا أقبل ودخل.', tafsirEn: 'And from the harm of darkness as it settles.' },
      { n: 4, ar: 'وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ', tafsirAr: 'ومن شر السحرة والنفث في العقد.', tafsirEn: 'And from the harm of those who practice hidden malice.' },
      { n: 5, ar: 'وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ', tafsirAr: 'ومن شر الحاسد حين يظهر أثر حسده.', tafsirEn: 'And from the harm of an envier when they envy.' }
    ]
  }
];

const RECITERS = [
  { id: 'minshawi', ar: 'محمد صديق المنشاوي', en: 'M. S. Al-Minshawi' },
  { id: 'husary', ar: 'محمود خليل الحصري', en: 'M. K. Al-Husary' },
  { id: 'tobar', ar: 'الشيخ نصر الدين طوبار', en: 'Sheikh Nasr el-Din Tobar' }
];

const WORKOUT_SPLITS = {
  push: [
    { id: 'p1', nameAr: 'بنش برس بار', nameEn: 'Barbell Bench Press', kg: 60, reps: 10, done: true },
    { id: 'p2', nameAr: 'ضغط كتف دمبل', nameEn: 'Incline DB Press', kg: 22, reps: 12, done: true },
    { id: 'p3', nameAr: 'ترايسبس كابل', nameEn: 'Cable Tricep Pushdown', kg: 25, reps: 15, done: false }
  ],
  pull: [
    { id: 'u1', nameAr: 'سحب عالي واسع', nameEn: 'Lat Pulldown', kg: 55, reps: 12, done: true },
    { id: 'u2', nameAr: 'تجديف جالس', nameEn: 'Seated Cable Row', kg: 50, reps: 10, done: false },
    { id: 'u3', nameAr: 'بايسبس بار', nameEn: 'EZ-Bar Curl', kg: 28, reps: 12, done: false }
  ],
  legs: [
    { id: 'l1', nameAr: 'سكوات حر', nameEn: 'Barbell Back Squat', kg: 80, reps: 8, done: true },
    { id: 'l2', nameAr: 'ليج برس', nameEn: 'Leg Press', kg: 130, reps: 12, done: false },
    { id: 'l3', nameAr: 'سمانة واقف', nameEn: 'Standing Calf Raise', kg: 45, reps: 16, done: false }
  ]
};

const BRAND_PRESETS = [
  {
    id: 'sadqa',
    titleAr: 'هوية صدقة بوت',
    titleEn: 'Sadqa Bot Identity',
    taglineAr: 'نشر قرآني آلي كل ٦ ساعات',
    taglineEn: 'Automated Quranic Video Identity',
    swatches: ['#10B981', '#064E3B', '#E5A93C', '#0B0E16'],
    svg: `<svg width="78" height="78" viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect x="6" y="6" width="68" height="68" rx="18" stroke="#10B981" stroke-width="2.5" fill="rgba(16,185,129,0.12)"/>
      <path d="M40 16L47 28H60L53 40L60 52H47L40 64L33 52H20L27 40L20 28H33L40 16Z" stroke="#E5A93C" stroke-width="2" fill="rgba(229,169,60,0.16)"/>
      <polygon points="36,32 50,40 36,48" fill="#10B981"/>
    </svg>`
  },
  {
    id: 'alfy',
    titleAr: 'شعار Alfy Labs',
    titleEn: 'Alfy Labs Monogram',
    taglineAr: 'استوديو تطبيقات ويب وأندرويد',
    taglineEn: 'Offline-First Apps & Android Studio',
    swatches: ['#E5A93C', '#38BDF8', '#151B27', '#F4F1EA'],
    svg: `<svg width="78" height="78" viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect x="8" y="8" width="64" height="64" rx="16" stroke="#E5A93C" stroke-width="2.5" fill="rgba(229,169,60,0.12)"/>
      <path d="M24 56L40 20L56 56" stroke="#E5A93C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M31 44H49" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>
      <circle cx="40" cy="20" r="3.5" fill="#38BDF8"/>
    </svg>`
  },
  {
    id: 'siraj',
    titleAr: 'شعار تطبيق سراج',
    titleEn: 'Siraj App Emblem',
    taglineAr: 'مصحف رقمي بتقليب صفحات حقيقي',
    taglineEn: 'Offline Quran & Adhkar Reader',
    swatches: ['#E5A93C', '#F59E0B', '#17140D', '#F8F1DF'],
    svg: `<svg width="78" height="78" viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <circle cx="40" cy="40" r="32" stroke="#E5A93C" stroke-width="2.2" fill="rgba(229,169,60,0.1)"/>
      <path d="M40 18C44 26 50 32 50 41C50 47.5 45.5 52 40 52C34.5 52 30 47.5 30 41C30 32 36 26 40 18Z" stroke="#E5A93C" stroke-width="2.5" fill="rgba(245,158,11,0.28)"/>
      <path d="M24 58C31 54 49 54 56 58" stroke="#F8F1DF" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`
  }
];

export class DemoController {
  constructor(showToast) {
    this.showToast = showToast;
    // Shared sandbox state
    this.siraj = {
      pageIdx: 0,
      selectedAyah: 1,
      highlights: new Set(['0:1']),
      reciterIdx: 0,
      playing: false,
      searchQuery: ''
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
    this.mehrab = {
      dhikrIdx: 0,
      count: 17,
      qiblaAngle: 136
    };
    this.tarteeb = {
      showInspector: false
    };
    this.fitness = {
      split: 'push',
      data: JSON.parse(JSON.stringify(WORKOUT_SPLITS))
    };
    this.brand = {
      presetIdx: 0,
      showGrid: true,
      lightSurface: false,
      specimen: 'ALFY LABS · DEVMIDO 2026'
    };
  }

  async render(projectId, container, lang) {
    if (!container) return;
    switch (projectId) {
      case 'siraj':
        this.renderSiraj(container, lang);
        break;
      case 'sadqa':
        this.renderSadqa(container, lang);
        break;
      case 'mehrab':
        this.renderMehrab(container, lang);
        break;
      case 'tarteeb':
        await this.renderTarteeb(container, lang);
        break;
      case 'fitnessawy':
        this.renderFitness(container, lang);
        break;
      case 'design':
        this.renderBrand(container, lang);
        break;
    }
  }

  // 1. SIRAJ LIVE MUSHAF
  renderSiraj(container, lang) {
    const isAr = lang === 'ar';
    const page = MUSHAF_PAGES[this.siraj.pageIdx];
    const selected = page.ayahs.find((a) => a.n === this.siraj.selectedAyah) || page.ayahs[0];
    const reciter = RECITERS[this.siraj.reciterIdx];
    const q = this.siraj.searchQuery.trim();
    const filteredAyahs = q
      ? page.ayahs.filter((a) => a.ar.includes(q) || a.tafsirAr.includes(q))
      : page.ayahs;

    container.innerHTML = `
      <div class="siraj-controls">
        <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
          <button class="mini-btn" data-siraj-prev>${isAr ? '◀ الصفحة السابقة' : '◀ Prev Page'}</button>
          <button class="mini-btn" data-siraj-next>${isAr ? 'الصفحة التالية ▶' : 'Next Page ▶'}</button>
        </div>
        <div style="display:flex;gap:0.4rem;align-items:center;flex-wrap:wrap;">
          <select class="mini-btn" data-siraj-reciter aria-label="Reciter">
            ${RECITERS.map((r, i) => `<option value="${i}" ${i === this.siraj.reciterIdx ? 'selected' : ''}>${isAr ? r.ar : r.en}</option>`).join('')}
          </select>
          <button class="mini-btn ${this.siraj.playing ? 'emerald' : 'primary'}" data-siraj-play>
            ${this.siraj.playing ? (isAr ? '■ إيقاف التلاوة' : '■ Stop Audio') : (isAr ? '▶ استمع للآية' : '▶ Play Ayah')}
          </button>
        </div>
      </div>

      <div class="siraj-book" id="siraj-book-page">
        <div class="siraj-mushaf-header" style="font-family:var(--font-mono);">
          <span>${page.juzEn}</span>
          <span>Page ${page.page}</span>
        </div>
        <div class="siraj-surah-banner" style="font-family:var(--font-en);font-size:1.05rem;font-weight:700;letter-spacing:0.03em;">
          ${page.surahEn}
        </div>
        <div class="siraj-ayahs">
          ${filteredAyahs.map((a) => {
            const hKey = `${this.siraj.pageIdx}:${a.n}`;
            const cls = [
              'siraj-ayah',
              a.n === selected.n ? 'selected' : '',
              this.siraj.highlights.has(hKey) ? 'highlighted' : ''
            ].join(' ');
            return `<span class="${cls}" data-ayah="${a.n}">${a.ar}<span class="ayah-num">﴿${a.n}﴾</span></span> `;
          }).join('')}
        </div>
      </div>

      <div class="siraj-inspector">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.35rem;">
          <strong style="color:var(--gold);">${isAr ? `تفسير الآية ${selected.n}` : `Ayah ${selected.n} Tafsir`}</strong>
          <span class="mono" style="font-size:0.72rem;color:var(--emerald);">
            ${this.siraj.playing ? `● RECITING: ${reciter.en}` : `READY · ${reciter.en}`}
          </span>
        </div>
        <div style="color:var(--text-muted);">${isAr ? selected.tafsirAr : selected.tafsirEn}</div>
        <div class="siraj-inspector-actions">
          <button class="mini-btn" data-siraj-highlight>${isAr ? '✦ تمييز الآية' : '✦ Highlight'}</button>
          <button class="mini-btn" data-siraj-copy>${isAr ? '⧉ نسخ الآية' : '⧉ Copy Ayah'}</button>
        </div>
      </div>

      <div class="siraj-meta-bar">
        <div class="meta-pill-box">
          <strong>~110 MB</strong>
          <span>${isAr ? 'المصحف محفوظ محلياً أوفلاين' : 'Full Mushaf cached offline'}</span>
        </div>
        <div class="meta-pill-box">
          <strong>Al Sharqia · 17:04</strong>
          <span>${isAr ? 'أذان المغرب القادم (صوتي)' : 'Next Adhan alert (GPS)'}</span>
        </div>
        <div class="meta-pill-box">
          <strong>APK + PWA</strong>
          <span>${isAr ? 'موقّع وقابل للتثبيت' : 'Signed APK & Installable Web'}</span>
        </div>
      </div>
    `;

    container.querySelector('[data-siraj-prev]')?.addEventListener('click', () => {
      sound.playPageFlip();
      const book = container.querySelector('#siraj-book-page');
      book?.classList.add('flipping');
      setTimeout(() => {
        this.siraj.pageIdx = (this.siraj.pageIdx - 1 + MUSHAF_PAGES.length) % MUSHAF_PAGES.length;
        this.siraj.selectedAyah = 1;
        this.renderSiraj(container, lang);
      }, 170);
    });

    container.querySelector('[data-siraj-next]')?.addEventListener('click', () => {
      sound.playPageFlip();
      const book = container.querySelector('#siraj-book-page');
      book?.classList.add('flipping');
      setTimeout(() => {
        this.siraj.pageIdx = (this.siraj.pageIdx + 1) % MUSHAF_PAGES.length;
        this.siraj.selectedAyah = 1;
        this.renderSiraj(container, lang);
      }, 170);
    });

    container.querySelectorAll('[data-ayah]').forEach((el) => {
      el.addEventListener('click', () => {
        sound.playClick();
        this.siraj.selectedAyah = Number(el.dataset.ayah);
        this.renderSiraj(container, lang);
      });
    });

    container.querySelector('[data-siraj-reciter]')?.addEventListener('change', (e) => {
      sound.playClick();
      this.siraj.reciterIdx = Number(e.target.value);
      this.renderSiraj(container, lang);
    });

    container.querySelector('[data-siraj-play]')?.addEventListener('click', () => {
      this.siraj.playing = !this.siraj.playing;
      if (this.siraj.playing) sound.playChime();
      else sound.playClick();
      this.renderSiraj(container, lang);
    });

    container.querySelector('[data-siraj-highlight]')?.addEventListener('click', () => {
      sound.playClick();
      const key = `${this.siraj.pageIdx}:${selected.n}`;
      if (this.siraj.highlights.has(key)) this.siraj.highlights.delete(key);
      else this.siraj.highlights.add(key);
      this.renderSiraj(container, lang);
    });

    container.querySelector('[data-siraj-copy]')?.addEventListener('click', () => {
      sound.playPulse();
      navigator.clipboard?.writeText(`${selected.ar} ﴿${selected.n}﴾ — ${page.surah}`).catch(() => {});
      this.showToast(isAr ? 'تم نسخ الآية الكريمة' : 'Ayah copied to clipboard');
    });
  }

  // 2. SADQA BOT LIVE PIPELINE
  renderSadqa(container, lang) {
    const isAr = lang === 'ar';
    const steps = [
      { n: '01', title: isAr ? 'أرشيف المستودع' : 'Repo Archive', sub: isAr ? 'ترتيب المصحف' : 'Mushaf order' },
      { n: '02', title: 'GitHub Actions', sub: isAr ? 'تصدير الفيديو آلياً' : 'Auto video render' },
      { n: '03', title: 'Meta Graph API', sub: isAr ? 'جدولة آمنة' : 'Graph schedule' },
      { n: '04', title: isAr ? 'صفحة فيسبوك' : 'Facebook Page', sub: isAr ? 'كل 6 ساعات' : 'Every 6 hours' }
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
          <strong style="font-size:0.86rem;">${isAr ? 'طابور الـ 28 يوماً المتجدد (112 منشور مجدول)' : 'Rolling 28-Day Queue (112 Scheduled Posts)'}</strong>
          <div style="font-size:0.74rem;color:var(--text-muted);">
            <span style="color:var(--emerald);">■</span> ${isAr ? 'القارئ 1 (المنشاوي)' : 'Reciter A (Minshawi)'} ·
            <span style="color:var(--cyan);">■</span> ${isAr ? 'القارئ 2 (الحصري)' : 'Reciter B (Husary)'}
          </div>
        </div>
        <button class="mini-btn emerald" data-bot-trigger ${this.sadqa.running ? 'disabled' : ''}>
          ${this.sadqa.running
            ? (isAr ? '⟳ جاري التنفيذ الآلي...' : '⟳ Running Pipeline...')
            : (isAr ? '▶ تشغيل دورة Cron الآن' : '▶ Trigger Cron Cycle')}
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
        this.renderSadqa(container, lang);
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
            this.renderSadqa(container, lang);
            this.showToast(isAr ? 'تم ريندر وجدولة منشور جديد في طابور الـ 112!' : 'Rendered & topped up slot in 112-post queue!');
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
        this.showToast(
          isAr
            ? `اليوم ${s.day} · الساعة ${s.hour} · ${s.reciterB ? 'الحصري' : 'المنشاوي'}`
            : `Day ${s.day} · ${s.hour} · ${s.reciterB ? 'Al-Husary' : 'Al-Minshawi'}`
        );
      });
    });
  }

  // 3. MEHRAB HYBRID ANDROID WEBVIEW
  renderMehrab(container, lang) {
    const isAr = lang === 'ar';
    const adhkar = [
      { ar: 'سُبْحَانَ اللَّهِ', en: 'SubhanAllah' },
      { ar: 'الْحَمْدُ لِلَّهِ', en: 'Alhamdulillah' },
      { ar: 'اللَّهُ أَكْبَرُ', en: 'Allahu Akbar' }
    ];
    const current = adhkar[this.mehrab.dhikrIdx];

    container.innerHTML = `
      <div class="mehrab-telemetry">
        <div class="meta-pill-box">
          <strong style="color:var(--cyan);">142 ms</strong>
          <span>${isAr ? 'سرعة إقلاع WebView' : 'WebView Cold Start'}</span>
        </div>
        <div class="meta-pill-box">
          <strong style="color:var(--emerald);">0 Ads · Free</strong>
          <span>${isAr ? 'مجاني بلا إعلانات' : 'Zero Ads · Clean UX'}</span>
        </div>
        <div class="meta-pill-box">
          <strong>100+ Installs</strong>
          <span>Google Play · Apr 2026</span>
        </div>
      </div>

      <div class="mehrab-shell">
        <div class="tasbih-widget">
          <div style="font-weight:800;font-size:0.9rem;">${isAr ? 'المسبحة التفاعلية' : 'Interactive Tasbih'}</div>
          <button class="tasbih-ring" data-tasbih-tap type="button">
            <span class="tasbih-count" dir="ltr">${this.mehrab.count}</span>
            <span dir="ltr" style="font-size:0.7rem;color:var(--text-muted);">/ 33</span>
          </button>
          <div style="font-weight:800;font-size:1.05rem;color:var(--gold);letter-spacing:0.02em;">${current.en}</div>
          <div style="display:flex;gap:0.4rem;">
            <button class="mini-btn" data-tasbih-next>${isAr ? 'تبديل الذكر' : 'Next Dhikr'}</button>
            <button class="mini-btn" data-tasbih-reset>${isAr ? 'تصفير' : 'Reset'}</button>
          </div>
        </div>

        <div class="qibla-widget">
          <div style="font-weight:800;font-size:0.9rem;">${isAr ? 'بوصلة القبلة (الشرقية)' : 'Qibla Compass (Location)'}</div>
          <div class="compass-dial">
            <div class="compass-needle" style="transform:rotate(${this.mehrab.qiblaAngle}deg);"></div>
          </div>
          <div class="mono" style="font-size:0.8rem;color:var(--gold);">${this.mehrab.qiblaAngle}° SE · Kaaba</div>
          <input type="range" min="0" max="359" value="${this.mehrab.qiblaAngle}" data-qibla-range style="width:100%;" aria-label="Compass angle">
        </div>
      </div>
    `;

    container.querySelector('[data-tasbih-tap]')?.addEventListener('click', () => {
      sound.playClick();
      this.mehrab.count += 1;
      if (this.mehrab.count > 33) {
        this.mehrab.count = 1;
        this.mehrab.dhikrIdx = (this.mehrab.dhikrIdx + 1) % adhkar.length;
        sound.playChime();
      }
      this.renderMehrab(container, lang);
    });

    container.querySelector('[data-tasbih-next]')?.addEventListener('click', () => {
      sound.playClick();
      this.mehrab.dhikrIdx = (this.mehrab.dhikrIdx + 1) % adhkar.length;
      this.mehrab.count = 0;
      this.renderMehrab(container, lang);
    });

    container.querySelector('[data-tasbih-reset]')?.addEventListener('click', () => {
      sound.playClick();
      this.mehrab.count = 0;
      this.renderMehrab(container, lang);
    });

    container.querySelector('[data-qibla-range]')?.addEventListener('input', (e) => {
      this.mehrab.qiblaAngle = Number(e.target.value);
      const needle = container.querySelector('.compass-needle');
      if (needle) needle.style.transform = `rotate(${this.mehrab.qiblaAngle}deg)`;
    });
  }

  // 4. TARTEEB REAL INDEXEDDB DASHBOARD
  async renderTarteeb(container, lang) {
    const isAr = lang === 'ar';
    await tarteebDB.init();
    const [tasks, habits, snapshot] = await Promise.all([
      tarteebDB.getTasks(),
      tarteebDB.getHabits(),
      tarteebDB.getInspectorSnapshot()
    ]);

    container.innerHTML = `
      <form class="tarteeb-form" data-tarteeb-form>
        <input class="tarteeb-input" name="task" autocomplete="off"
               placeholder="${isAr ? 'أضف مهمة تُحفظ فعلياً في IndexedDB (تبقى حتى بعد إعادة التحميل)...' : 'Add a real task saved in browser IndexedDB (persists offline)...'}" />
        <button class="mini-btn primary" type="submit">${isAr ? '+ حفظ محلياً' : '+ Save Local'}</button>
      </form>

      <div class="tarteeb-columns">
        <div>
          <div style="font-size:0.78rem;font-weight:700;color:var(--text-muted);margin-bottom:0.45rem;">
            ${isAr ? `المهام المحفوظة (${tasks.length})` : `Local Tasks (${tasks.length})`}
          </div>
          <div class="tarteeb-list">
            ${tasks.map((t) => `
              <div class="tarteeb-item ${t.done ? 'done' : ''}">
                <div class="tarteeb-item-left">
                  <button type="button" class="tarteeb-check" data-task-toggle="${t.id}">${t.done ? '✓' : ''}</button>
                  <span class="tarteeb-title">${this._escape(t.title)}</span>
                </div>
                <button type="button" class="mini-btn" data-task-del="${t.id}" aria-label="Delete">✕</button>
              </div>
            `).join('')}
          </div>
        </div>

        <div>
          <div style="font-size:0.78rem;font-weight:700;color:var(--text-muted);margin-bottom:0.45rem;">
            ${isAr ? 'تتبع العادات اليومية' : 'Daily Habit Streaks'}
          </div>
          <div style="display:flex;flex-direction:column;gap:0.45rem;">
            ${habits.map((h) => `
              <button type="button" class="habit-card ${h.done ? 'done' : ''}" data-habit-toggle="${h.id}">
                <span>${h.done ? '●' : '○'} ${isAr ? h.nameAr : h.nameEn}</span>
                <span class="mono" style="color:var(--emerald);font-weight:700;">🔥 ${h.streak}d</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">
        <span class="mono" style="font-size:0.73rem;color:var(--emerald);">
          ● ${snapshot.engine} · ${snapshot.recordCount} records persisted
        </span>
        <div style="display:flex;gap:0.45rem;">
          <button type="button" class="mini-btn" data-toggle-idb>
            ${this.tarteeb.showInspector ? (isAr ? 'إخفاء IndexedDB' : 'Hide DB Inspector') : (isAr ? 'فحص قاعدة IndexedDB' : 'Inspect IndexedDB')}
          </button>
          <button type="button" class="mini-btn" data-reset-idb>${isAr ? 'إعادة ضبط' : 'Reset Demo'}</button>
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
      this.renderTarteeb(container, lang);
      this.showToast(isAr ? 'تم الحفظ في IndexedDB بدون إنترنت!' : 'Saved locally to IndexedDB!');
    });

    container.querySelectorAll('[data-task-toggle]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        sound.playClick();
        await tarteebDB.toggleTask(btn.dataset.taskToggle);
        this.renderTarteeb(container, lang);
      });
    });

    container.querySelectorAll('[data-task-del]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        sound.playClick();
        await tarteebDB.deleteTask(btn.dataset.taskDel);
        this.renderTarteeb(container, lang);
      });
    });

    container.querySelectorAll('[data-habit-toggle]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        sound.playChime();
        await tarteebDB.toggleHabit(btn.dataset.habitToggle);
        this.renderTarteeb(container, lang);
      });
    });

    container.querySelector('[data-toggle-idb]')?.addEventListener('click', () => {
      sound.playClick();
      this.tarteeb.showInspector = !this.tarteeb.showInspector;
      this.renderTarteeb(container, lang);
    });

    container.querySelector('[data-reset-idb]')?.addEventListener('click', async () => {
      sound.playClick();
      await tarteebDB.resetDemo();
      this.renderTarteeb(container, lang);
      this.showToast(isAr ? 'تمت إعادة البيانات الافتراضية' : 'Demo IndexedDB reset');
    });
  }

  // 5. FITNESSAWY WORKOUT TRACKER
  renderFitness(container, lang) {
    const isAr = lang === 'ar';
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
        <span class="mono" style="font-size:0.78rem;color:var(--coral);font-weight:700;">
          ${isAr ? 'الحجم المنجز:' : 'Logged Volume:'} <span dir="ltr">${totalVolume.toLocaleString()} kg (${doneCount}/${list.length})</span>
        </span>
      </div>

      <div class="workout-table">
        ${list.map((ex, idx) => `
          <div class="workout-row">
            <div>
              <strong>${isAr ? ex.nameAr : ex.nameEn}</strong>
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
              ${ex.done ? '✓' : 'Log'}
            </button>
          </div>
        `).join('')}
      </div>
    `;

    container.querySelectorAll('[data-split]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.playClick();
        this.fitness.split = btn.dataset.split;
        this.renderFitness(container, lang);
      });
    });

    container.querySelectorAll('[data-fit-kg]').forEach((inp) => {
      inp.addEventListener('change', (e) => {
        list[Number(inp.dataset.fitKg)].kg = Math.max(0, Number(e.target.value) || 0);
        this.renderFitness(container, lang);
      });
    });

    container.querySelectorAll('[data-fit-reps]').forEach((inp) => {
      inp.addEventListener('change', (e) => {
        list[Number(inp.dataset.fitReps)].reps = Math.max(1, Number(e.target.value) || 1);
        this.renderFitness(container, lang);
      });
    });

    container.querySelectorAll('[data-fit-done]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.playPulse();
        const idx = Number(btn.dataset.fitDone);
        list[idx].done = !list[idx].done;
        this.renderFitness(container, lang);
      });
    });
  }

  // 6. BRAND & DESIGN STUDIO ARTBOARD
  renderBrand(container, lang) {
    const isAr = lang === 'ar';
    const preset = BRAND_PRESETS[this.brand.presetIdx];

    container.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">
        <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
          ${BRAND_PRESETS.map((p, i) => `
            <button type="button" class="mini-btn ${i === this.brand.presetIdx ? 'primary' : ''}" data-brand-preset="${i}">
              ${isAr ? p.titleAr : p.titleEn}
            </button>
          `).join('')}
        </div>
        <div style="display:flex;gap:0.4rem;">
          <button type="button" class="mini-btn ${this.brand.showGrid ? 'emerald' : ''}" data-brand-grid>
            ${isAr ? 'شبكة التصميم' : 'Grid Overlay'}
          </button>
          <button type="button" class="mini-btn" data-brand-surface>
            ${this.brand.lightSurface ? (isAr ? 'خلفية داكنة' : 'Dark Canvas') : (isAr ? 'خلفية فاتحة' : 'Print Surface')}
          </button>
        </div>
      </div>

      <div class="artboard-canvas ${this.brand.showGrid ? 'show-grid' : ''} ${this.brand.lightSurface ? 'light-surface' : ''}">
        ${preset.svg}
        <div style="text-align:center;position:relative;z-index:2;">
          <div style="font-size:1.25rem;font-weight:800;letter-spacing:0.04em;">${this._escape(this.brand.specimen)}</div>
          <div style="font-size:0.8rem;opacity:0.74;">${isAr ? preset.taglineAr : preset.taglineEn}</div>
        </div>
      </div>

      <div style="display:grid;gap:0.65rem;">
        <input class="tarteeb-input" value="${this._escape(this.brand.specimen)}" data-brand-specimen
               placeholder="${isAr ? 'اكتب اسم شركتك لتجربة التايبوجرافي...' : 'Type your company name to test typography live...'}" />
        <div class="swatches-row">
          ${preset.swatches.map((hex) => `
            <button type="button" class="swatch-btn" data-copy-hex="${hex}">
              <span class="swatch-dot" style="background:${hex};"></span>
              <span>${hex}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-brand-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.playClick();
        this.brand.presetIdx = Number(btn.dataset.brandPreset);
        this.renderBrand(container, lang);
      });
    });

    container.querySelector('[data-brand-grid]')?.addEventListener('click', () => {
      sound.playClick();
      this.brand.showGrid = !this.brand.showGrid;
      this.renderBrand(container, lang);
    });

    container.querySelector('[data-brand-surface]')?.addEventListener('click', () => {
      sound.playClick();
      this.brand.lightSurface = !this.brand.lightSurface;
      this.renderBrand(container, lang);
    });

    container.querySelector('[data-brand-specimen]')?.addEventListener('input', (e) => {
      this.brand.specimen = e.target.value || 'ALFY LABS';
      const titleEl = container.querySelector('.artboard-canvas div > div:first-child');
      if (titleEl) titleEl.textContent = this.brand.specimen;
    });

    container.querySelectorAll('[data-copy-hex]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.playPulse();
        navigator.clipboard?.writeText(btn.dataset.copyHex).catch(() => {});
        this.showToast(`${isAr ? 'تم نسخ اللون' : 'Copied color'} ${btn.dataset.copyHex}`);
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
