// Verified engineering dataset from Ahmed Elalfy (Devmido)'s CV (English-only, realistic editorial copy)

export const PROFILE = {
  name: {
    en: 'Ahmed Elalfy'
  },
  handle: 'devmid0',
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
    en: 'I am a 17-year-old self-taught web and Android developer in my final year of secondary school in Al Sharqia. I build offline-first web applications and package them into lightweight Android apps — Mehrab is live on Google Play with 100+ installs, CenterPro is a multi-tenant SaaS built on Node.js & Cloudflare Workers SQLite, alongside an automated video publishing bot that runs unattended.'
  }
};

export const METRICS = [
  {
    id: 'age',
    value: '17',
    suffix: '',
    label: { en: 'Years old' },
    sub: { en: 'Shipping production work before university' }
  },
  {
    id: 'installs',
    value: '100',
    suffix: '+',
    label: { en: 'Google Play installs' },
    sub: { en: 'Mehrab · Free with zero ads' }
  },
  {
    id: 'queue',
    value: '112',
    suffix: '',
    label: { en: 'Scheduled video posts' },
    sub: { en: '28-day rolling Sadqa Bot queue' }
  },
  {
    id: 'offline',
    value: '110',
    suffix: ' MB',
    label: { en: 'Offline Mushaf storage' },
    sub: { en: 'Mehrab · Full Quran cached on device' }
  }
];

export const PROJECTS = [
  {
    id: 'mehrab',
    index: '01',
    name: { en: 'Mehrab — Quran, Adhkar & Islamic Companion' },
    shortName: { en: 'Mehrab' },
    badge: { en: 'Google Play · 100+ installs · Apr 2026' },
    accent: '#1d4ed8',
    url: 'https://play.google.com/store/apps/details?id=com.devmido.mehrab',
    urlLabel: 'Google Play · Alfy Labs',
    tagline: {
      en: 'Published on Google Play (100+ installs, free, no ads): a ~110 MB offline Mushaf with real page-turns, tafsir, reciters, adhkar, and adhan alerts.'
    },
    highlights: {
      en: [
        'Mushaf reader with a real page-turn, juz\' and hizb header on every page, search across the whole Quran, and ayah selection to listen, read tafsir, highlight or copy.',
        'Supplications, adhan notifications with sound, prayer times from the phone\'s location, and reciters including Minshawi, Husary and Sheikh Nasr el-Din Tobar — published free with no ads.',
        'Packaged as a hybrid Android app in a WebView container for fast startup and low memory use; the full mushaf (~110 MB) lives on the device, so reading works offline.'
      ]
    },
    skills: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'Android WebView apps', 'APK build and signing', 'Google Play publishing', 'IndexedDB offline storage', 'Cloudflare Pages', 'dark-mode UI', 'responsive layout']
  },
  {
    id: 'centerpro',
    index: '02',
    name: { en: 'CenterPro — Multi-Tenant Educational Center SaaS' },
    shortName: { en: 'CenterPro' },
    badge: { en: 'Node.js · Cloudflare Workers · SQLite' },
    accent: '#0284c7',
    url: 'https://github.com/devmid0/CenterPro',
    urlLabel: 'Private Repo · Live Demo',
    tagline: {
      en: 'Zero-dependency white-label SaaS for educational centers: isolated /c/:slug tenant portals, RBAC, QR attendance, billing, exams, and Durable Objects SQLite.'
    },
    highlights: {
      en: [
        'White-label multi-tenancy with isolated admin routes (/c/:slug), student/parent portals (/c/:slug/portal), custom branding, and Basic / Pro / Enterprise plans.',
        'Role-Based Access Control (Owner, Supervisor, Instructor, Accountant, Receptionist), audit logging, input sanitization, and 6 automated node --test suites.',
        'Full operational modules: QR/barcode attendance, multi-branch scheduling, billing/shifts/expenses, exams & churn insights, inventory, HR/payroll, CRM, backups & offline sync.'
      ]
    },
    skills: ['Node.js', 'Cloudflare Workers', 'SQLite & Durable Objects', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'responsive layout', 'Git', 'GitHub']
  },
  {
    id: 'sadqa',
    index: '03',
    name: { en: 'Sadqa Bot — Automated Facebook Publishing' },
    shortName: { en: 'Sadqa Bot' },
    badge: { en: 'GitHub Actions · Graph API' },
    accent: '#15803d',
    url: 'https://github.com/devmid0',
    urlLabel: 'github.com/devmid0',
    tagline: {
      en: 'Automated video rendering and Meta Graph API scheduling pipeline keeping a 28-day rolling queue of 112 posts filled with zero manual work.'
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
    id: 'tarteeb',
    index: '04',
    name: { en: 'Tarteeb — Local-First Personal Dashboard' },
    shortName: { en: 'Tarteeb' },
    badge: { en: 'IndexedDB · Offline' },
    accent: '#0369a1',
    url: 'https://github.com/devmid0/Tarteeb',
    urlLabel: 'github.com/devmid0/Tarteeb',
    tagline: {
      en: 'Daily tasks and habit tracking backed by browser IndexedDB storage so data persists locally with no internet connection.'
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
    accent: '#c2410c',
    url: 'https://github.com/devmid0/Fitnessawy',
    urlLabel: 'github.com/devmid0/Fitnessawy',
    tagline: {
      en: 'Responsive workout logger with Push/Pull/Legs training splits and volume calculation, packaged into an Android test build.'
    },
    highlights: {
      en: [
        'Responsive workout logging with custom training splits, packaged into an Android test build.',
        'Fast, thumb-friendly responsive layout built for quick logging between sets.'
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
    color: '#1d4ed8',
    items: [
      { key: 'JavaScript (ES6+)', label: { en: 'JavaScript (ES6+)' }, projects: ['mehrab', 'centerpro', 'tarteeb', 'fitnessawy'] },
      { key: 'HTML5', label: { en: 'HTML5' }, projects: ['mehrab', 'centerpro', 'tarteeb', 'fitnessawy'] },
      { key: 'CSS3', label: { en: 'CSS3' }, projects: ['mehrab', 'centerpro', 'tarteeb', 'fitnessawy'] },
      { key: 'responsive layout', label: { en: 'Responsive layout' }, projects: ['mehrab', 'centerpro', 'tarteeb', 'fitnessawy'] },
      { key: 'dark-mode UI', label: { en: 'Dark-mode UI' }, projects: ['mehrab', 'tarteeb', 'fitnessawy'] }
    ]
  },
  {
    id: 'apps',
    title: { en: 'Apps & Data' },
    icon: 'smartphone',
    color: '#b45309',
    items: [
      { key: 'Android WebView apps', label: { en: 'Android WebView apps' }, projects: ['mehrab', 'fitnessawy'] },
      { key: 'APK build and signing', label: { en: 'APK build & signing' }, projects: ['mehrab'] },
      { key: 'Google Play publishing', label: { en: 'Google Play publishing' }, projects: ['mehrab'] },
      { key: 'Node.js', label: { en: 'Node.js (zero-dependency)' }, projects: ['centerpro'] },
      { key: 'SQLite & Durable Objects', label: { en: 'SQLite & Durable Objects' }, projects: ['centerpro'] },
      { key: 'Firebase (Firestore, Realtime Database)', label: { en: 'Firebase (Firestore, Realtime DB)' }, projects: ['fitnessawy', 'mehrab'] },
      { key: 'IndexedDB offline storage', label: { en: 'IndexedDB offline storage' }, projects: ['tarteeb', 'mehrab'] }
    ]
  },
  {
    id: 'automation',
    title: { en: 'Automation' },
    icon: 'cpu',
    color: '#15803d',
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
    color: '#c2410c',
    items: [
      { key: 'Git', label: { en: 'Git' }, projects: ['mehrab', 'centerpro', 'sadqa', 'tarteeb', 'fitnessawy'] },
      { key: 'GitHub', label: { en: 'GitHub' }, projects: ['mehrab', 'centerpro', 'sadqa', 'tarteeb', 'fitnessawy'] },
      { key: 'Cloudflare Workers', label: { en: 'Cloudflare Workers' }, projects: ['centerpro'] },
      { key: 'Cloudflare Pages', label: { en: 'Cloudflare Pages' }, projects: ['mehrab'] },
      { key: 'AI-assisted development', label: { en: 'AI-assisted development' }, projects: ['mehrab', 'centerpro', 'sadqa', 'tarteeb', 'fitnessawy'] }
    ]
  }
];

export const RECRUITER_ROLES = [
  {
    id: 'frontend',
    title: { en: 'Frontend & Web Developer' },
    focusTag: 'ES6+ · HTML5/CSS3 · IndexedDB',
    summary: {
      en: 'I write fast, offline-first web applications in vanilla ES6+ JavaScript, HTML5, CSS3, and IndexedDB without heavy framework overhead, deploying directly to Cloudflare Pages and GitHub Pages.'
    },
    topProjects: ['mehrab', 'centerpro', 'tarteeb', 'fitnessawy'],
    proofPoints: {
      en: [
        'Mehrab: Full Mushaf search, real page-turn reader, ayah selection, and ~110 MB local offline storage.',
        'CenterPro: Multi-tenant white-label SaaS admin & student/parent portals (/c/:slug) with offline sync.',
        'Tarteeb: Custom IndexedDB persistence layer for tasks and habits that works with zero network.'
      ]
    }
  },
  {
    id: 'android',
    title: { en: 'Android & Hybrid App Builder' },
    focusTag: 'WebView · Signed APK · Google Play',
    summary: {
      en: 'I handle the complete mobile release path: WebView container optimization, APK building and signing, and live Google Play publishing under Alfy Labs.'
    },
    topProjects: ['mehrab', 'fitnessawy'],
    proofPoints: {
      en: [
        'Mehrab is live on Google Play with 100+ installs, fast startup, low memory footprint, and zero ads.',
        'Includes location-based prayer times, sound adhan notifications, and ~110 MB on-device Mushaf data.',
        'Packaged Fitnessawy from a responsive web tracker into an Android test build.'
      ]
    }
  },
  {
    id: 'automation',
    title: { en: 'Automation & Tooling Engineer' },
    focusTag: 'GitHub Actions · Meta Graph API',
    summary: {
      en: 'I build unattended scheduled workflows using GitHub Actions and external APIs — proven in production by Sadqa Bot managing a rolling 28-day queue of 112 rendered videos.'
    },
    topProjects: ['centerpro', 'sadqa', 'mehrab'],
    proofPoints: {
      en: [
        'CenterPro: Zero-dependency Node.js & Cloudflare Workers Durable Objects SQLite backend with RBAC, audit logs, and 6 node --test suites.',
        'Sadqa Bot: Automated video rendering & 112-slot rolling Facebook schedule via GitHub Actions and Meta Graph API.',
        'Everyday fluency with Git, GitHub, Cloudflare Pages/Workers, and AI-assisted development workflows.'
      ]
    }
  }
];

export const UI_TEXT = {
  en: {
    skipToLab: 'Jump to Interactive Work',
    navLab: 'Projects',
    navSkills: 'Stack',
    navRecruiter: 'Role Fit',
    navCv: '1-Page CV',
    navHire: 'Contact',
    cmdHint: 'Search',
    offlineSim: 'Test Offline',
    offlineActive: 'Offline Mode simulated — local IndexedDB tasks, Mehrab reader, and controls still work.',
    statusBadge: 'Available for internships & junior roles',
    heroKicker: 'Web & Android Developer',
    heroLeadPrefix: 'I build offline-first web & Android apps',
    heroLeadHighlight: 'that ship to real users.',
    heroCtaLab: 'Try Live Projects',
    heroCtaHire: 'Get in Touch',
    heroCtaPrint: 'Print / PDF Resume',
    phoneHeader: 'Alfy Labs Device Preview',
    phoneHint: 'Select an app on the device to inspect or test it below',
    labTitle: 'Selected Work — Try Each Project Live',
    labSubtitle: 'Instead of reading static screenshots, test the interactive Mushaf reader in Mehrab, run Sadqa Bot\'s 112-slot queue, or save tasks into browser IndexedDB in Tarteeb.',
    skillsTitle: 'Technical Stack Backed by Shipped Work',
    skillsSubtitle: 'Select any skill below to see the exact projects where it was used in production.',
    skillsClear: 'Clear filter',
    skillsMatched: 'Used in:',
    recruiterTitle: 'Where I Can Contribute Right Away',
    recruiterSubtitle: 'Choose a role focus to review relevant engineering proof and copy a concise summary for your hiring team.',
    copyBrief: 'Copy Role Summary',
    copiedBrief: 'Role summary copied to clipboard',
    eduTitle: 'Education & Languages',
    eduLabel: 'Education',
    langLabel: 'Languages',
    contactTitle: 'Let\'s build something useful.',
    contactSubtitle: 'Open to internships, junior frontend/Android roles, and freelance web or automation builds.',
    quickMessageTitle: 'Send a quick message',
    msgName: 'Your name or company',
    msgRole: 'Role or project',
    msgBody: 'Message',
    sendEmail: 'Open in Email',
    sendWhatsapp: 'Message on WhatsApp',
    printBtn: 'Print / Save PDF',
    copySuccess: 'Copied',
    soundOn: 'Click audio: On',
    soundOff: 'Click audio: Off',
    themeDark: 'Switch to dark ink theme',
    themeLight: 'Switch to daylight paper theme',
    openExternal: 'Open project link',
    keyAchievements: 'Project details',
    cmdPlaceholder: 'Jump to a project, skill, or action...',
    cmdEmpty: 'No matching items found.',
    footerNote: 'Built with HTML5, CSS3, vanilla ES6+, and IndexedDB — works offline.'
  }
};
