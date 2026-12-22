// Verified engineering dataset for Ahmed Elalfy (devmid0) — 8 shipped projects

export const PROFILE = {
  name: { en: 'Ahmed Elalfy' },
  handle: 'devmid0',
  studio: 'Alfy Labs',
  age: 17,
  role: { en: 'Web & Android Developer' },
  location: { en: 'Kafr Saqr, Al Sharqia, Egypt' },
  email: 'devmido000@gmail.com',
  phones: ['01050925508', '01206546960'],
  whatsapp: '201206546960',
  github: 'https://github.com/devmid0',
  githubDisplay: 'github.com/devmid0',
  playStore: 'https://play.google.com/store/apps/details?id=com.devmido.mehrab',
  playDeveloper: 'Alfy Labs',
  education: {
    school: { en: 'Kafr Saqr Military Secondary School' },
    location: { en: 'Kafr Saqr, Al Sharqia, Egypt' },
    detail: { en: 'Third secondary (final year) · Expected graduation 2027' }
  },
  languages: [
    { name: { en: 'Arabic' }, level: { en: 'Native' }, pct: 100 },
    { name: { en: 'English' }, level: { en: 'Good' }, pct: 78 }
  ],
  bio: {
    en: 'Self-taught web and Android developer, 17. I build offline-first web apps, multi-company Node.js platforms, and lightweight Android apps, including Mehrab on Google Play (100+ installs).'
  }
};

export const METRICS = [
  { id: 'age', value: '17', suffix: '', label: { en: 'Years old' }, sub: { en: 'Shipping production work before university' } },
  { id: 'installs', value: '100', suffix: '+', label: { en: 'Google Play installs' }, sub: { en: 'Mehrab · Free with zero ads' } },
  { id: 'queue', value: '112', suffix: '', label: { en: 'Scheduled video posts' }, sub: { en: '28-day rolling Sadqa Bot queue' } },
  { id: 'projects', value: '8', suffix: '', label: { en: 'Shipped apps & platforms' }, sub: { en: 'Web, Android, SaaS & automation' } }
];

export const PROJECTS = [
  {
    id: 'mehrab',
    index: '01',
    name: { en: 'Mehrab — Quran & Islamic Companion' },
    shortName: { en: 'Mehrab' },
    badge: { en: 'Google Play · 100+ installs' },
    accent: '#1d4ed8',
    url: 'https://play.google.com/store/apps/details?id=com.devmido.mehrab',
    urlLabel: 'Google Play · Alfy Labs',
    tagline: { en: 'Offline Quran reader (110 MB on device) with real page-turning, search, tafsir, reciters, prayer times, and adhan alerts. Free with no ads.' },
    highlights: {
      en: [
        'Offline Quran reader (110 MB on device) with real page-turning, juz and hizb headers, full search, and ayah selection for audio, tafsir, highlight, or copy.',
        'Daily supplications, adhan sound alerts, location prayer times, and reciters including Minshawi, Husary, and Sheikh Nasr el-Din Tobar.',
        'Hybrid Android WebView app published free on Google Play with over 100 installs and no ads.'
      ]
    },
    skills: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'Android WebView apps', 'APK build and signing', 'Google Play publishing', 'IndexedDB offline storage', 'Cloudflare Pages', 'dark-mode UI', 'responsive layout']
  },
  {
    id: 'centerpro',
    index: '02',
    name: { en: 'CenterPro — Educational Center Platform' },
    shortName: { en: 'CenterPro' },
    badge: { en: 'Node.js · Cloudflare Workers · SQLite' },
    accent: '#0284c7',
    url: 'https://github.com/devmid0/CenterPro',
    urlLabel: 'Private Repo',
    tagline: { en: 'Subscription platform giving each center a branded dashboard and student/parent portal for QR attendance, schedules, payments, exams, payroll, and staff permissions.' },
    highlights: {
      en: [
        'Branded dashboard and private student/parent portal per center with monthly subscription plans and offline support.',
        'Covers QR attendance, room scheduling, payments, exams, inventory, staff salaries, student follow-ups, and backups.',
        'Built on zero-dependency Node.js and Cloudflare Workers SQLite with role permissions for five staff types.'
      ]
    },
    skills: ['Node.js', 'Cloudflare Workers', 'SQLite', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'responsive layout', 'Git', 'GitHub']
  },
  {
    id: 'nabdcrm',
    index: '03',
    name: { en: 'Nabd360 CRM — Commercial CRM, POS & Invoicing' },
    shortName: { en: 'Nabd360 CRM' },
    badge: { en: 'Node.js · Multi-Company' },
    accent: '#0f766e',
    url: 'https://devmid0.github.io/Portofolio/#lab-section',
    urlLabel: 'Live Demo',
    tagline: { en: 'Business system for customer tracking, fast POS invoicing, inventory, expenses, net profit reports, and InstaPay or Vodafone Cash payments, backed by 25 automated tests.' },
    highlights: {
      en: [
        'Multi-company commercial CRM built with zero external npm dependencies on standard Node.js.',
        'Fast POS invoicing, suppliers, inventory, expenses, and net profit reports supporting EGP, InstaPay, and Vodafone Cash.',
        'Verified with 25 passing automated tests across three test suites.'
      ]
    },
    skills: ['Node.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'responsive layout', 'Automated testing', 'Git']
  },
  {
    id: 'masroufy',
    index: '04',
    name: { en: 'Masroufy — Multi-Wallet Personal Finance PWA' },
    shortName: { en: 'Masroufy' },
    badge: { en: 'PWA · Supabase · Offline' },
    accent: '#b45309',
    url: 'https://devmid0.github.io/Portofolio/#lab-section',
    urlLabel: 'Live Demo',
    tagline: { en: 'Tracks cash, bank, and mobile wallets, monthly budgets, safe daily spending limits, savings goals, and recurring bills — works offline with live Supabase cloud sync.' },
    highlights: {
      en: [
        'Manages cash, bank, InstaPay, and mobile wallets with transfers, budgets, savings goals, and recurring bill tracking.',
        'Safe daily spending limit card plus Donut and Bar charts for monthly spending analysis and CSV/JSON backups.',
        'Installable offline PWA with live Supabase cloud sync and protected row-level security.'
      ]
    },
    skills: ['Supabase', 'PWA', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'dark-mode UI', 'responsive layout']
  },
  {
    id: 'devaa',
    index: '05',
    name: { en: 'DevA&A Platform — Agency Website & Studio Dashboard' },
    shortName: { en: 'DevA&A' },
    badge: { en: 'Node.js · Bilingual Web' },
    accent: '#7c3aed',
    url: 'https://devmid0.github.io/Portofolio/#lab-section',
    urlLabel: 'Live Demo',
    tagline: { en: 'Bilingual agency site with client consultation booking and admin panel, paired with a PIN-protected executive dashboard for managing software projects.' },
    highlights: {
      en: [
        'Bilingual Arabic/English website with zero heavy dependencies, consultation booking, WhatsApp integration, and admin panel.',
        'Paired with a local web/desktop executive studio dashboard protected by PIN login for managing agency workspaces.'
      ]
    },
    skills: ['Node.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'responsive layout', 'dark-mode UI']
  },
  {
    id: 'sadqa',
    index: '06',
    name: { en: 'Sadqa Bot — Automated Facebook Video Publisher' },
    shortName: { en: 'Sadqa Bot' },
    badge: { en: 'GitHub Actions · Graph API' },
    accent: '#15803d',
    url: 'https://github.com/devmid0',
    urlLabel: 'github.com/devmid0',
    tagline: { en: 'Generates and schedules a Quran verse video every 6 hours, keeping a rolling 28-day queue of 112 posts filled automatically.' },
    highlights: {
      en: [
        'Posts a Quran verse video every 6 hours in mushaf order, alternating two reciters with no manual work.',
        'GitHub Actions renders videos and maintains a rolling 28-day queue of 112 posts from a repository archive.'
      ]
    },
    skills: ['GitHub Actions', 'Meta Graph API', 'scheduled Facebook publishing', 'Git', 'GitHub']
  },
  {
    id: 'tarteeb',
    index: '07',
    name: { en: 'Tarteeb — Offline Task & Habit Dashboard' },
    shortName: { en: 'Tarteeb' },
    badge: { en: 'IndexedDB · Offline' },
    accent: '#0369a1',
    url: 'https://github.com/devmid0/Tarteeb',
    urlLabel: 'github.com/devmid0/Tarteeb',
    tagline: { en: 'Daily task and habit tracker saved directly in browser storage so it works reliably without internet.' },
    highlights: {
      en: [
        'Daily task entry and habit tracking saved directly on the device with zero internet required.',
        'Built with browser IndexedDB storage and a calm dark interface.'
      ]
    },
    skills: ['IndexedDB offline storage', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'dark-mode UI', 'responsive layout']
  },
  {
    id: 'fitnessawy',
    index: '08',
    name: { en: 'Fitnessawy — Workout Routine Tracker' },
    shortName: { en: 'Fitnessawy' },
    badge: { en: 'Web · Android build' },
    accent: '#c2410c',
    url: 'https://github.com/devmid0/Fitnessawy',
    urlLabel: 'github.com/devmid0/Fitnessawy',
    tagline: { en: 'Mobile-friendly workout log for exercises, weights, and weekly training splits, packaged as an Android test build.' },
    highlights: {
      en: [
        'Tracks exercises, weights, and custom weekly training splits with live volume calculation.',
        'Responsive mobile layout packaged as an Android test build.'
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
      { key: 'JavaScript (ES6+)', label: { en: 'JavaScript (ES6+)' }, projects: ['mehrab', 'centerpro', 'nabdcrm', 'masroufy', 'devaa', 'tarteeb', 'fitnessawy'] },
      { key: 'HTML5', label: { en: 'HTML5' }, projects: ['mehrab', 'centerpro', 'nabdcrm', 'masroufy', 'devaa', 'tarteeb', 'fitnessawy'] },
      { key: 'CSS3', label: { en: 'CSS3' }, projects: ['mehrab', 'centerpro', 'nabdcrm', 'masroufy', 'devaa', 'tarteeb', 'fitnessawy'] },
      { key: 'responsive layout', label: { en: 'Responsive layout' }, projects: ['mehrab', 'centerpro', 'nabdcrm', 'masroufy', 'devaa', 'tarteeb', 'fitnessawy'] },
      { key: 'dark-mode UI', label: { en: 'Dark-mode UI' }, projects: ['mehrab', 'masroufy', 'devaa', 'tarteeb'] },
      { key: 'PWA', label: { en: 'PWA / Offline Apps' }, projects: ['masroufy', 'centerpro', 'mehrab'] }
    ]
  },
  {
    id: 'apps',
    title: { en: 'Backend & Data' },
    icon: 'smartphone',
    color: '#b45309',
    items: [
      { key: 'Node.js', label: { en: 'Node.js' }, projects: ['centerpro', 'nabdcrm', 'devaa'] },
      { key: 'SQLite', label: { en: 'SQLite' }, projects: ['centerpro'] },
      { key: 'Supabase', label: { en: 'Supabase' }, projects: ['masroufy'] },
      { key: 'Firebase (Firestore, Realtime Database)', label: { en: 'Firebase' }, projects: ['fitnessawy', 'mehrab'] },
      { key: 'IndexedDB offline storage', label: { en: 'IndexedDB offline storage' }, projects: ['tarteeb', 'mehrab'] }
    ]
  },
  {
    id: 'mobile',
    title: { en: 'Mobile & Cloud' },
    icon: 'cpu',
    color: '#15803d',
    items: [
      { key: 'Android WebView apps', label: { en: 'Android WebView apps' }, projects: ['mehrab', 'fitnessawy'] },
      { key: 'APK build and signing', label: { en: 'APK signing' }, projects: ['mehrab'] },
      { key: 'Google Play publishing', label: { en: 'Google Play publishing' }, projects: ['mehrab'] },
      { key: 'Cloudflare Workers', label: { en: 'Cloudflare Workers' }, projects: ['centerpro'] },
      { key: 'Cloudflare Pages', label: { en: 'Cloudflare Pages' }, projects: ['mehrab'] }
    ]
  },
  {
    id: 'tooling',
    title: { en: 'Automation & Tools' },
    icon: 'terminal',
    color: '#c2410c',
    items: [
      { key: 'GitHub Actions', label: { en: 'GitHub Actions' }, projects: ['sadqa'] },
      { key: 'Meta Graph API', label: { en: 'Meta Graph API' }, projects: ['sadqa'] },
      { key: 'Automated testing', label: { en: 'Automated testing' }, projects: ['nabdcrm', 'centerpro', 'devaa'] },
      { key: 'Git', label: { en: 'Git' }, projects: ['mehrab', 'centerpro', 'nabdcrm', 'sadqa', 'tarteeb', 'fitnessawy'] },
      { key: 'GitHub', label: { en: 'GitHub' }, projects: ['mehrab', 'centerpro', 'sadqa', 'tarteeb', 'fitnessawy'] }
    ]
  }
];

export const RECRUITER_ROLES = [
  {
    id: 'frontend',
    title: { en: 'Frontend & Web Developer' },
    focusTag: 'ES6+ · PWA · Offline-First',
    summary: { en: 'Builds fast, offline-first web apps and PWAs in clean JavaScript, HTML5, and CSS3 without heavy framework bloat.' },
    topProjects: ['mehrab', 'masroufy', 'devaa', 'tarteeb'],
    proofPoints: {
      en: [
        'Mehrab: Offline Quran reader (110 MB) with real page-turning, search, and tafsir.',
        'Masroufy: Multi-wallet finance PWA with charts, safe daily limit, and live Supabase sync.',
        'DevA&A Platform: Bilingual agency site with booking flow and executive studio dashboard.'
      ]
    }
  },
  {
    id: 'backend',
    title: { en: 'Full-Stack & Business Systems' },
    focusTag: 'Node.js · SQLite · Testing',
    summary: { en: 'Ships complete multi-company business platforms with zero unnecessary dependencies, clear permissions, and automated tests.' },
    topProjects: ['centerpro', 'nabdcrm', 'sadqa'],
    proofPoints: {
      en: [
        'CenterPro: Branded center dashboards, student portals, QR attendance, billing, payroll, and permissions.',
        'Nabd360 CRM: POS invoicing, inventory, net profit reports, InstaPay/Vodafone Cash, and 25 passing tests.',
        'Sadqa Bot: Automated video generation and rolling 28-day Facebook schedule.'
      ]
    }
  },
  {
    id: 'android',
    title: { en: 'Android & Hybrid App Builder' },
    focusTag: 'WebView · APK · Google Play',
    summary: { en: 'Packages web products into fast, lightweight Android apps and manages real Google Play releases under Alfy Labs.' },
    topProjects: ['mehrab', 'fitnessawy', 'masroufy'],
    proofPoints: {
      en: [
        'Mehrab is live on Google Play with 100+ installs, low memory use, and zero ads.',
        'Includes location-based prayer times, sound adhan alerts, and offline Quran storage.',
        'Fitnessawy packaged from responsive web tracker into an Android test build.'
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
    heroCtaPrint: 'Download PDF Resume',
    phoneHeader: 'Alfy Labs Device Preview',
    phoneHint: 'Select an app on the device to inspect or test it below',
    labTitle: 'Selected Work — Try Each Project Live',
    labSubtitle: 'Test all 8 projects directly in the browser: offline Quran reading in Mehrab, CenterPro center management, Nabd360 POS, Masroufy wallets, and more.',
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
    printBtn: 'Download PDF Resume',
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
