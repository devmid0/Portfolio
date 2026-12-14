// Verified engineering dataset from Ahmed Elalfy (Devmido)'s CV (English-only, Developer focus)

export const PROFILE = {
  name: {
    en: 'AHMED ELALFY'
  },
  handle: 'Devmido',
  studio: 'Alfy Labs',
  age: 17,
  role: {
    en: 'Web & Android Developer'
  },
  location: {
    en: 'Kafr Saqr, Al Sharqia, Egypt'
  },
  email: 'devmido000@gmail.com',
  phones: ['01050925508', '01206546960'],
  whatsapp: '201206546960',
  github: 'https://github.com/devmid0',
  githubDisplay: 'github.com/devmid0',
  playStore: 'https://play.google.com/store/apps/details?id=com.devmido.mehrab',
  playDeveloper: 'Alfy Labs',
  sirajUrl: 'https://siraj-download.pages.dev',
  education: {
    school: {
      en: 'Kafr Saqr Military Secondary School'
    },
    location: {
      en: 'Kafr Saqr, Al Sharqia, Egypt'
    },
    detail: {
      en: 'Third secondary (final year) · Expected graduation 2027'
    }
  },
  languages: [
    { name: { en: 'Arabic' }, level: { en: 'Native' }, pct: 100 },
    { name: { en: 'English' }, level: { en: 'Good' }, pct: 78 }
  ],
  bio: {
    en: 'Self-taught web and Android developer, 17, in my final year of secondary school in Al Sharqia. I build offline-first web apps and package them as Android apps: one is live on Google Play, and I have shipped a full Quran app and a publishing bot that runs on its own.'
  }
};

export const METRICS = [
  {
    id: 'age',
    value: '17',
    suffix: '',
    label: { en: 'Years Old · Self-Taught Builder' },
    sub: { en: 'Shipping before university' }
  },
  {
    id: 'installs',
    value: '100',
    suffix: '+',
    label: { en: 'Google Play Installs' },
    sub: { en: 'Mehrab · Free & zero ads' }
  },
  {
    id: 'queue',
    value: '112',
    suffix: '',
    label: { en: 'Rolling Automated Posts' },
    sub: { en: '28-day Sadqa Bot queue' }
  },
  {
    id: 'offline',
    value: '110',
    suffix: 'MB',
    label: { en: 'Offline Mushaf Engine' },
    sub: { en: 'Siraj · Signed APK & PWA' }
  }
];

export const PROJECTS = [
  {
    id: 'siraj',
    index: '01',
    name: { en: 'Siraj — Quran & Adhkar App' },
    shortName: { en: 'Siraj' },
    badge: { en: 'Android APK + Web App · 2026' },
    accent: '#e5a93c',
    url: 'https://siraj-download.pages.dev',
    urlLabel: 'siraj-download.pages.dev',
    tagline: {
      en: 'Real page-turn Mushaf reader, ayah tafsir & audio, adhan alerts — full 110 MB offline engine.'
    },
    highlights: {
      en: [
        'Mushaf reader with a real page-turn, juz\' and hizb header on every page, search across the whole Quran, and ayah selection to listen, read tafsir, highlight or copy.',
        'Adhan notifications with sound, prayer times from the phone\'s location, and reciters including Minshawi, Husary and Sheikh Nasr el-Din Tobar.',
        'Shipped as a signed APK outside the Play Store and as an installable web app; the full mushaf (~110 MB) lives on the device, so reading works offline.'
      ]
    },
    skills: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'Android WebView apps', 'APK build and signing', 'IndexedDB offline storage', 'Cloudflare Pages', 'dark-mode UI']
  },
  {
    id: 'sadqa',
    index: '02',
    name: { en: 'Sadqa Bot — Automated Facebook Publishing' },
    shortName: { en: 'Sadqa Bot' },
    badge: { en: 'GitHub Actions · Graph API' },
    accent: '#10b981',
    url: 'https://github.com/devmid0',
    urlLabel: 'github.com/devmid0',
    tagline: {
      en: 'Zero-touch automation pipeline rendering Quran verse videos & maintaining a 112-post 28-day rolling queue.'
    },
    highlights: {
      en: [
        'A Facebook page that posts a Quran verse video every 6 hours, in mushaf order and alternating two reciters, with no manual work.',
        'GitHub Actions renders the videos and keeps a rolling 28-day queue of 112 scheduled posts topped up daily, fed by an archive in the repo as slots free up.'
      ]
    },
    skills: ['GitHub Actions', 'Meta Graph API', 'scheduled Facebook publishing', 'Git', 'GitHub']
  },
  {
    id: 'mehrab',
    index: '03',
    name: { en: 'Mehrab — Islamic Companion App' },
    shortName: { en: 'Mehrab' },
    badge: { en: 'Google Play · 100+ installs · Apr 2026' },
    accent: '#38bdf8',
    url: 'https://play.google.com/store/apps/details?id=com.devmido.mehrab',
    urlLabel: 'Google Play · Alfy Labs',
    tagline: {
      en: 'Live on Google Play with 100+ installs — free, zero ads, packaged in a lean WebView container.'
    },
    highlights: {
      en: [
        'Quran reading, supplications and prayer times by location, published free with no ads.',
        'Packaged as a hybrid Android app in a WebView container for fast startup and low memory use.'
      ]
    },
    skills: ['Android WebView apps', 'APK build and signing', 'Google Play publishing', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'responsive layout']
  },
  {
    id: 'tarteeb',
    index: '04',
    name: { en: 'Tarteeb — Local-First Personal Dashboard' },
    shortName: { en: 'Tarteeb' },
    badge: { en: 'IndexedDB · Offline' },
    accent: '#f59e0b',
    url: 'https://github.com/devmid0/Tarteeb',
    urlLabel: 'github.com/devmid0/Tarteeb',
    tagline: {
      en: 'Local-first tasks and habit tracker backed by real IndexedDB storage with an unobtrusive dark UI.'
    },
    highlights: {
      en: [
        'Daily task entry and habit tracking that saves on the device and works with no connection at all.',
        'Built the storage layer in IndexedDB and a dark-theme interface that stays out of the way.'
      ]
    },
    skills: ['IndexedDB offline storage', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'dark-mode UI', 'responsive layout']
  },
  {
    id: 'fitnessawy',
    index: '05',
    name: { en: 'Fitnessawy — Workout Routine Tracker' },
    shortName: { en: 'Fitnessawy' },
    badge: { en: 'Web · Android Test Build' },
    accent: '#f97316',
    url: 'https://github.com/devmid0/Fitnessawy',
    urlLabel: 'github.com/devmid0/Fitnessawy',
    tagline: {
      en: 'Responsive workout logging with custom training splits, packaged into an Android test build.'
    },
    highlights: {
      en: [
        'Responsive workout logging with custom training splits, packaged into an Android test build.',
        'Fast, thumb-friendly responsive layout crafted for frictionless gym tracking.'
      ]
    },
    skills: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'responsive layout', 'Android WebView apps', 'Firebase (Firestore, Realtime Database)']
  }
];

export const SKILL_CATEGORIES = [
  {
    id: 'development',
    title: { en: 'Development' },
    icon: 'code',
    color: '#38bdf8',
    items: [
      { key: 'JavaScript (ES6+)', label: { en: 'JavaScript (ES6+)' }, projects: ['siraj', 'mehrab', 'tarteeb', 'fitnessawy'] },
      { key: 'HTML5', label: { en: 'HTML5' }, projects: ['siraj', 'mehrab', 'tarteeb', 'fitnessawy'] },
      { key: 'CSS3', label: { en: 'CSS3' }, projects: ['siraj', 'mehrab', 'tarteeb', 'fitnessawy'] },
      { key: 'responsive layout', label: { en: 'Responsive layout' }, projects: ['siraj', 'mehrab', 'tarteeb', 'fitnessawy'] },
      { key: 'dark-mode UI', label: { en: 'Dark-mode UI' }, projects: ['siraj', 'tarteeb', 'fitnessawy'] }
    ]
  },
  {
    id: 'apps',
    title: { en: 'Apps & Data' },
    icon: 'smartphone',
    color: '#e5a93c',
    items: [
      { key: 'Android WebView apps', label: { en: 'Android WebView apps' }, projects: ['siraj', 'mehrab', 'fitnessawy'] },
      { key: 'APK build and signing', label: { en: 'APK build & signing' }, projects: ['siraj', 'mehrab'] },
      { key: 'Google Play publishing', label: { en: 'Google Play publishing' }, projects: ['mehrab'] },
      { key: 'Firebase (Firestore, Realtime Database)', label: { en: 'Firebase (Firestore, Realtime DB)' }, projects: ['fitnessawy', 'siraj'] },
      { key: 'IndexedDB offline storage', label: { en: 'IndexedDB offline storage' }, projects: ['tarteeb', 'siraj'] }
    ]
  },
  {
    id: 'automation',
    title: { en: 'Automation' },
    icon: 'cpu',
    color: '#10b981',
    items: [
      { key: 'GitHub Actions', label: { en: 'GitHub Actions' }, projects: ['sadqa'] },
      { key: 'Meta Graph API', label: { en: 'Meta Graph API' }, projects: ['sadqa'] },
      { key: 'scheduled Facebook publishing', label: { en: 'Scheduled Facebook publishing' }, projects: ['sadqa'] }
    ]
  },
  {
    id: 'tooling',
    title: { en: 'Tooling' },
    icon: 'terminal',
    color: '#f97316',
    items: [
      { key: 'Git', label: { en: 'Git' }, projects: ['siraj', 'sadqa', 'mehrab', 'tarteeb', 'fitnessawy'] },
      { key: 'GitHub', label: { en: 'GitHub' }, projects: ['siraj', 'sadqa', 'mehrab', 'tarteeb', 'fitnessawy'] },
      { key: 'Cloudflare Pages', label: { en: 'Cloudflare Pages' }, projects: ['siraj'] },
      { key: 'AI-assisted development', label: { en: 'AI-assisted development' }, projects: ['siraj', 'sadqa', 'tarteeb', 'fitnessawy'] }
    ]
  }
];

export const RECRUITER_ROLES = [
  {
    id: 'frontend',
    title: { en: 'Frontend / Web Developer' },
    matchScore: 97,
    summary: {
      en: 'Ahmed ships fast, offline-first web apps with pure ES6+ JavaScript, HTML5, CSS3, and IndexedDB — zero bloat, responsive dark-mode UIs deployed straight to Cloudflare Pages.'
    },
    topProjects: ['siraj', 'tarteeb', 'fitnessawy'],
    proofPoints: {
      en: [
        'Siraj: Full Mushaf search, ayah interaction & 110 MB local offline architecture.',
        'Tarteeb: Custom IndexedDB persistence layer running 100% offline.',
        'Responsive dark-mode UIs crafted with clean semantic HTML5, CSS3 & vanilla ES6+.'
      ]
    }
  },
  {
    id: 'android',
    title: { en: 'Android & Hybrid App Builder' },
    matchScore: 95,
    summary: {
      en: 'End-to-end mobile delivery: from WebView container architecture and APK signing to live Google Play publishing under Alfy Labs (Mehrab, 100+ installs).'
    },
    topProjects: ['mehrab', 'siraj', 'fitnessawy'],
    proofPoints: {
      en: [
        'Mehrab live on Google Play: 100+ installs, fast WebView startup, low RAM footprint, zero ads.',
        'Siraj: Signed standalone APK with location-based prayer times and sound adhan notifications.',
        'Fitnessawy: Rapidly packaged responsive tracker into an Android test build.'
      ]
    }
  },
  {
    id: 'automation',
    title: { en: 'Automation & Tooling Engineer' },
    matchScore: 94,
    summary: {
      en: 'Builds zero-maintenance autonomous pipelines with GitHub Actions & Meta Graph API — proven by Sadqa Bot maintaining a rolling 28-day queue of 112 rendered videos.'
    },
    topProjects: ['sadqa', 'siraj'],
    proofPoints: {
      en: [
        'Sadqa Bot: Automated video rendering & 112-slot rolling Facebook schedule via GitHub Actions.',
        'Production Meta Graph API integration fed automatically from a GitHub repo archive.',
        'High-velocity delivery with Git, GitHub, Cloudflare Pages, and AI-assisted workflows.'
      ]
    }
  }
];

export const UI_TEXT = {
  en: {
    skipToLab: 'Jump to Live Lab',
    navLab: 'Live Lab',
    navSkills: 'Skill Graph',
    navRecruiter: 'Why Hire Me?',
    navCv: '1-Page CV',
    navHire: 'Hire Me',
    cmdHint: 'Quick Command',
    offlineSim: 'Simulate Offline',
    offlineActive: 'Airplane Mode Active — Everything & local IndexedDB storage still work 100%. That is how Ahmed builds apps.',
    statusBadge: 'OPEN TO WORK & COLLABORATION · ALFY LABS',
    heroKicker: 'INTERACTIVE CV & LIVING PRODUCT STUDIO',
    heroLeadPrefix: 'Building web & Android products that',
    heroLeadHighlight: 'run offline-first & ship to real users',
    heroCtaLab: 'Test-Drive Live Projects',
    heroCtaHire: 'Hire Ahmed Elalfy',
    heroCtaPrint: 'Print / Save PDF CV',
    phoneHeader: 'Alfy OS Live Device Preview',
    phoneHint: 'Tap any app icon to test-drive live right inside the CV',
    labTitle: 'The Living Product Lab — Test-Drive Every Project',
    labSubtitle: 'Don\'t just read bullet points. Flip real Mushaf pages in Siraj, trigger Sadqa Bot\'s 112-post pipeline, and persist real IndexedDB records in Tarteeb.',
    skillsTitle: 'Proof-Backed Skill Architecture',
    skillsSubtitle: 'Click any skill node to spotlight the exact shipped projects that prove it — no fake percentage bars.',
    skillsClear: 'Reset Filter',
    skillsMatched: 'Shipped projects proving this skill:',
    recruiterTitle: 'Recruiter Fit Simulator — Pick Your Open Role',
    recruiterSubtitle: 'Select the role you are hiring for to surface matching proof, architectural strengths, and a copyable hiring brief.',
    matchLabel: 'Role Readiness Score',
    copyBrief: 'Copy Tailored Hiring Brief',
    copiedBrief: 'Brief Copied!',
    eduTitle: 'Education, Languages & Credentials',
    eduLabel: 'Education',
    langLabel: 'Languages',
    contactTitle: 'Ready to ship something remarkable together?',
    contactSubtitle: 'Whether you need an offline-first Web/Android builder or an automation engineer — reach out directly.',
    quickMessageTitle: 'Draft an Instant Interview / Project Note',
    msgName: 'Your Name or Company',
    msgRole: 'Role / Project Type',
    msgBody: 'Short message',
    sendEmail: 'Open in Email',
    sendWhatsapp: 'Send on WhatsApp',
    printBtn: 'Print / Save PDF',
    copySuccess: 'Copied to clipboard',
    localTimeLabel: 'Al Sharqia, Egypt',
    soundOn: 'Tactile Audio: ON',
    soundOff: 'Tactile Audio: OFF',
    themeDark: 'Dark Studio Theme',
    themeLight: 'Daylight Paper Theme',
    openExternal: 'Open Live Link',
    keyAchievements: 'Engineering & Product Highlights',
    cmdPlaceholder: 'Search projects, skills, demos, actions, or contacts...',
    cmdEmpty: 'No matching commands found.',
    footerNote: 'Crafted as a live offline-first interactive CV for Ahmed Elalfy (Devmido).'
  }
};
