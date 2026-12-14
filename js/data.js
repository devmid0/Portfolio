// Complete verified dataset from Ahmed Elalfy (Devmido)'s CV — Bilingual (AR & EN)

export const PROFILE = {
  name: {
    ar: 'أحمد الألفي',
    en: 'AHMED ELALFY'
  },
  handle: 'Devmido',
  studio: 'Alfy Labs',
  age: 17,
  role: {
    ar: 'مطور ويب وأندرويد | مصمم وسائط رقمية',
    en: 'Web & Android Developer | Digital Media Designer'
  },
  location: {
    ar: 'كفر صقر، الشرقية، مصر',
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
      ar: 'مدرسة كفر صقر الثانوية العسكرية',
      en: 'Kafr Saqr Military Secondary School'
    },
    location: {
      ar: 'كفر صقر، الشرقية، مصر',
      en: 'Kafr Saqr, Al Sharqia, Egypt'
    },
    detail: {
      ar: 'الصف الثالث الثانوي (السنة النهائية) · التخرج المتوقع 2027',
      en: 'Third secondary (final year) · Expected graduation 2027'
    }
  },
  languages: [
    { name: { ar: 'العربية', en: 'Arabic' }, level: { ar: 'اللغة الأم', en: 'Native' }, pct: 100 },
    { name: { ar: 'الإنجليزية', en: 'English' }, level: { ar: 'جيد', en: 'Good' }, pct: 78 }
  ],
  bio: {
    ar: 'مطور ومصمم عصامي للويب وتطبيقات أندرويد، عمري 17 عاماً وفي سنتي الأخيرة بالثانوية العامة بالشرقية. أبني تطبيقات ويب تعمل بدون إنترنت أولاً (Offline-First) وأحولها إلى تطبيقات أندرويد احترافية: أحدها منشور فعلياً على Google Play، وأطلقت تطبيق مصحف متكامل وبوت نشر ذكي يعمل تلقائياً بالكامل — كما أصمم الهويات البصرية والشعارات والمحتوى الإبداعي المصاحب لها.',
    en: 'Self-taught web and Android developer and designer, 17, in my final year of secondary school in Al Sharqia. I build offline-first web apps and package them as Android apps: one is live on Google Play, and I have shipped a full Quran app and a publishing bot that runs on its own. I also design the visual identities, logos and social creatives that go around them.'
  }
};

export const METRICS = [
  {
    id: 'age',
    value: '17',
    suffix: '',
    label: { ar: 'سنة — مطور ومصمم عصامي', en: 'Years Old · Self-Taught Builder' },
    sub: { ar: 'الثانوية العامة 2027', en: 'Shipping before university' }
  },
  {
    id: 'installs',
    value: '100',
    suffix: '+',
    label: { ar: 'تحميل على Google Play', en: 'Google Play Installs' },
    sub: { ar: 'تطبيق محراب مجاني بلا إعلانات', en: 'Mehrab · Free & zero ads' }
  },
  {
    id: 'queue',
    value: '112',
    suffix: '',
    label: { ar: 'منشور مجدول تلقائياً', en: 'Rolling Automated Posts' },
    sub: { ar: 'طابور 28 يوماً كل 6 ساعات', en: '28-day Sadqa Bot queue' }
  },
  {
    id: 'offline',
    value: '110',
    suffix: 'MB',
    label: { ar: 'مصحف كامل يعمل أوفلاين', en: 'Offline Mushaf Engine' },
    sub: { ar: 'تطبيق سراج · APK وويب', en: 'Siraj · Signed APK & PWA' }
  }
];

export const PROJECTS = [
  {
    id: 'siraj',
    index: '01',
    name: { ar: 'سراج — تطبيق القرآن والأذكار', en: 'Siraj — Quran & Adhkar App' },
    shortName: { ar: 'سراج', en: 'Siraj' },
    badge: { ar: 'Android APK + تطبيق ويب · 2026', en: 'Android APK + Web App · 2026' },
    accent: '#e5a93c',
    url: 'https://siraj-download.pages.dev',
    urlLabel: 'siraj-download.pages.dev',
    tagline: {
      ar: 'مصحف رقمي بتقليب صفحات واقعي، تفسير وتلاوة وأذان، يعمل بالكامل بدون إنترنت.',
      en: 'Real page-turn Mushaf reader, ayah tafsir & audio, adhan alerts — full 110 MB offline engine.'
    },
    highlights: {
      ar: [
        'قارئ مصحف بتقليب صفحات حقيقي وترويسة الجزء والحزب في كل صفحة مع بحث شامل في القرآن الكريم وتحديد الآية للاستماع أو التفسير أو التمييز أو النسخ.',
        'تنبيهات الأذان بالصوت، ومواقيت الصلاة حسب موقع الهاتف، وتلاوات لكبار القراء منهم المنشاوي والحصري والشيخ نصر الدين طوبار.',
        'تم إطلاقه كملف APK موقّع خارج المتجر وكتطبيق ويب قابل للتثبيت؛ المصحف الكامل (~110 ميجابايت) محفوظ على الجهاز للقراءة بدون إنترنت.'
      ],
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
    name: { ar: 'صدقة بوت — نشر تلقائي على فيسبوك', en: 'Sadqa Bot — Automated Facebook Publishing' },
    shortName: { ar: 'صدقة بوت', en: 'Sadqa Bot' },
    badge: { ar: 'GitHub Actions · Graph API', en: 'GitHub Actions · Graph API' },
    accent: '#10b981',
    url: 'https://github.com/devmid0',
    urlLabel: 'github.com/devmid0',
    tagline: {
      ar: 'خط إنتاج آلي بالكامل يولد فيديوهات قرآنية ويجدول 112 منشوراً متجدداً كل 28 يوماً دون تدخل بشري.',
      en: 'Zero-touch automation pipeline rendering Quran verse videos & maintaining a 112-post 28-day rolling queue.'
    },
    highlights: {
      ar: [
        'صفحة فيسبوك تنشر فيديو لآية قرآنية كل 6 ساعات بترتيب المصحف وبالتناوب بين قارئين، بدون أي عمل يدوي.',
        'يقوم GitHub Actions بمعالجة وتصدير الفيديوهات والحفاظ على طابور متجدد لمدة 28 يوماً (112 منشوراً مجدولاً) يتم تعبئته يومياً من أرشيف داخل المستودع تلقائياً.'
      ],
      en: [
        'A Facebook page that posts a Quran verse video every 6 hours, in mushaf order and alternating two reciters, with no manual work.',
        'GitHub Actions renders the videos and keeps a rolling 28-day queue of 112 scheduled posts topped up daily, fed by an archive in the repo as slots free up.'
      ]
    },
    skills: ['GitHub Actions', 'Meta Graph API', 'scheduled Facebook publishing', 'Git', 'GitHub', 'Visual identity']
  },
  {
    id: 'mehrab',
    index: '03',
    name: { ar: 'محراب — رفيق المسلم اليومي', en: 'Mehrab — Islamic Companion App' },
    shortName: { ar: 'محراب', en: 'Mehrab' },
    badge: { ar: 'Google Play · +100 تحميل · أبريل 2026', en: 'Google Play · 100+ installs · Apr 2026' },
    accent: '#38bdf8',
    url: 'https://play.google.com/store/apps/details?id=com.devmido.mehrab',
    urlLabel: 'Google Play · Alfy Labs',
    tagline: {
      ar: 'تطبيق أندرويد هجين منشور على متجر Google Play، مجاني بالكامل وبدون إعلانات وبأداء خفيف للغاية.',
      en: 'Live on Google Play with 100+ installs — free, zero ads, packaged in a lean WebView container.'
    },
    highlights: {
      ar: [
        'قراءة القرآن الكريم والأدعية والأذكار ومواقيت الصلاة حسب الموقع الجغرافي، منشور مجاناً بالكامل وبدون أي إعلانات.',
        'مبني كتطبيق أندرويد هجين داخل حاوية WebView مُحسّنة لإقلاع فائق السرعة واستهلاك منخفض جداً للذاكرة.'
      ],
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
    name: { ar: 'ترتيب — لوحة مهام وعادات محلية', en: 'Tarteeb — Local-First Personal Dashboard' },
    shortName: { ar: 'ترتيب', en: 'Tarteeb' },
    badge: { ar: 'IndexedDB · بدون إنترنت', en: 'IndexedDB · Offline' },
    accent: '#f59e0b',
    url: 'https://github.com/devmid0',
    urlLabel: 'Live IndexedDB Sandbox',
    tagline: {
      ar: 'إدارة مهام وعادات يومية تُحفظ محلياً في IndexedDB بواجهة داكنة هادئة وتعمل بلا اتصال إطلاقاً.',
      en: 'Local-first tasks and habit tracker backed by real IndexedDB storage with an unobtrusive dark UI.'
    },
    highlights: {
      ar: [
        'إدخال المهام اليومية وتتبع العادات مع حفظ فوري على الجهاز والعمل دون الحاجة لأي اتصال بالإنترنت إطلاقاً.',
        'بناء طبقة التخزين بالكامل باستخدام IndexedDB مع واجهة داكنة مصممة للتركيز دون تشتيت.'
      ],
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
    name: { ar: 'فتنساوي — متتبع التمارين الرياضية', en: 'Fitnessawy — Workout Routine Tracker' },
    shortName: { ar: 'فتنساوي', en: 'Fitnessawy' },
    badge: { ar: 'ويب · نسخة أندرويد تجريبية', en: 'Web · Android Test Build' },
    accent: '#f97316',
    url: 'https://github.com/devmid0',
    urlLabel: 'Web + Android Build',
    tagline: {
      ar: 'تسجيل التمارين بواجهة متجاوبة وجداول تدريب مخصصة، ومُعبأ في نسخة أندرويد تجريبية.',
      en: 'Responsive workout logging with custom training splits, packaged into an Android test build.'
    },
    highlights: {
      ar: [
        'تسجيل تمارين متجاوب مع جداول تدريب مخصصة (Push / Pull / Legs وغيرها)، ومُجمّع كنسخة أندرويد تجريبية جاهزة للاستخدام.',
        'تصميم واجهة سريعة الاستجابة مخصصة للاستخدام السلس أثناء التمرين داخل الجيم.'
      ],
      en: [
        'Responsive workout logging with custom training splits, packaged into an Android test build.',
        'Fast, thumb-friendly responsive layout crafted for frictionless gym tracking.'
      ]
    },
    skills: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'responsive layout', 'Android WebView apps', 'Firebase (Firestore, Realtime Database)']
  },
  {
    id: 'design',
    index: '06',
    name: { ar: 'الهويات البصرية وتصميم السوشيال ميديا', en: 'Brand & Social Design' },
    shortName: { ar: 'التصميم البصري', en: 'Brand Design' },
    badge: { ar: 'تصميم جرافيك · هوية بصرية', en: 'Graphic Design · Brand Identity' },
    accent: '#a78bfa',
    url: 'https://github.com/devmid0',
    urlLabel: 'Interactive Artboard',
    tagline: {
      ar: 'هويات بصرية كاملة، شعارات (منها هوية صدقة بوت)، بانرات حملات وتايبوجرافي للطباعة والشاشات.',
      en: 'Visual identities, logos (including Sadqa Bot), campaign banners & typography for print and screen.'
    },
    highlights: {
      ar: [
        'تصميم هويات بصرية وشعارات متكاملة (بما في ذلك الهوية البصرية الكاملة لصفحة صدقة بوت)، وبانرات الحملات وتصاميم السوشيال ميديا الجاهزة للنشر.',
        'إتقان التايبوجرافي وتنسيق الشبكات البصرية للطباعة والشاشات الرقمية.'
      ],
      en: [
        'Visual identities, logos (including the Sadqa Bot page identity), campaign banners and social creatives, delivered as final artwork.',
        'Typography and layout for print and screen.'
      ]
    },
    skills: ['Visual identity', 'logos', 'banners', 'social media creatives', 'typography']
  }
];

export const SKILL_CATEGORIES = [
  {
    id: 'development',
    title: { ar: 'تطوير الواجهات والويب', en: 'Development' },
    icon: 'code',
    color: '#38bdf8',
    items: [
      { key: 'JavaScript (ES6+)', label: { ar: 'JavaScript (ES6+)', en: 'JavaScript (ES6+)' }, projects: ['siraj', 'mehrab', 'tarteeb', 'fitnessawy'] },
      { key: 'HTML5', label: { ar: 'HTML5', en: 'HTML5' }, projects: ['siraj', 'mehrab', 'tarteeb', 'fitnessawy'] },
      { key: 'CSS3', label: { ar: 'CSS3', en: 'CSS3' }, projects: ['siraj', 'mehrab', 'tarteeb', 'fitnessawy'] },
      { key: 'responsive layout', label: { ar: 'تصميم متجاوب', en: 'Responsive layout' }, projects: ['siraj', 'mehrab', 'tarteeb', 'fitnessawy'] },
      { key: 'dark-mode UI', label: { ar: 'واجهات الوضع الداكن', en: 'Dark-mode UI' }, projects: ['siraj', 'tarteeb', 'fitnessawy'] }
    ]
  },
  {
    id: 'apps',
    title: { ar: 'التطبيقات والبيانات المحلية', en: 'Apps & Data' },
    icon: 'smartphone',
    color: '#e5a93c',
    items: [
      { key: 'Android WebView apps', label: { ar: 'تطبيقات Android WebView', en: 'Android WebView apps' }, projects: ['siraj', 'mehrab', 'fitnessawy'] },
      { key: 'APK build and signing', label: { ar: 'بناء وتوقيع APK', en: 'APK build & signing' }, projects: ['siraj', 'mehrab'] },
      { key: 'Google Play publishing', label: { ar: 'النشر على Google Play', en: 'Google Play publishing' }, projects: ['mehrab'] },
      { key: 'Firebase (Firestore, Realtime Database)', label: { ar: 'Firebase (Firestore & RTDB)', en: 'Firebase (Firestore, Realtime DB)' }, projects: ['fitnessawy', 'siraj'] },
      { key: 'IndexedDB offline storage', label: { ar: 'تخزين IndexedDB أوفلاين', en: 'IndexedDB offline storage' }, projects: ['tarteeb', 'siraj'] }
    ]
  },
  {
    id: 'automation',
    title: { ar: 'الأتمتة والربط البرمجي', en: 'Automation' },
    icon: 'cpu',
    color: '#10b981',
    items: [
      { key: 'GitHub Actions', label: { ar: 'GitHub Actions', en: 'GitHub Actions' }, projects: ['sadqa'] },
      { key: 'Meta Graph API', label: { ar: 'Meta Graph API', en: 'Meta Graph API' }, projects: ['sadqa'] },
      { key: 'scheduled Facebook publishing', label: { ar: 'جدولة نشر فيسبوك آلياً', en: 'Scheduled Facebook publishing' }, projects: ['sadqa'] }
    ]
  },
  {
    id: 'tooling',
    title: { ar: 'أدوات العمل والنشر', en: 'Tooling' },
    icon: 'terminal',
    color: '#f97316',
    items: [
      { key: 'Git', label: { ar: 'Git', en: 'Git' }, projects: ['siraj', 'sadqa', 'mehrab', 'tarteeb', 'fitnessawy'] },
      { key: 'GitHub', label: { ar: 'GitHub', en: 'GitHub' }, projects: ['siraj', 'sadqa', 'mehrab', 'tarteeb', 'fitnessawy'] },
      { key: 'Cloudflare Pages', label: { ar: 'Cloudflare Pages', en: 'Cloudflare Pages' }, projects: ['siraj'] },
      { key: 'AI-assisted development', label: { ar: 'التطوير المعزز بالذكاء الاصطناعي', en: 'AI-assisted development' }, projects: ['siraj', 'sadqa', 'tarteeb', 'fitnessawy'] }
    ]
  },
  {
    id: 'design',
    title: { ar: 'التصميم والهوية البصرية', en: 'Design' },
    icon: 'pen',
    color: '#a78bfa',
    items: [
      { key: 'Visual identity', label: { ar: 'الهوية البصرية', en: 'Visual identity' }, projects: ['design', 'sadqa', 'siraj'] },
      { key: 'logos', label: { ar: 'تصميم الشعارات', en: 'Logos' }, projects: ['design', 'sadqa'] },
      { key: 'banners', label: { ar: 'البانرات الإعلانية', en: 'Banners' }, projects: ['design'] },
      { key: 'social media creatives', label: { ar: 'تصاميم السوشيال ميديا', en: 'Social media creatives' }, projects: ['design', 'sadqa'] },
      { key: 'typography', label: { ar: 'التايبوجرافي والتخطيط', en: 'Typography' }, projects: ['design', 'siraj'] }
    ]
  }
];

export const RECRUITER_ROLES = [
  {
    id: 'frontend',
    title: { ar: 'مطور واجهات أمامية (Frontend)', en: 'Frontend / Web Developer' },
    matchScore: 97,
    summary: {
      ar: 'يبني أحمد تطبيقات ويب سريعة تعمل بدون إنترنت بـ Vanilla JS (ES6+) وHTML5 وCSS3 وIndexedDB دون الحاجة لمكتبات ثقيلة، وينشرها مباشرة على Cloudflare Pages.',
      en: 'Ahmed ships fast, offline-first web apps with pure ES6+ JavaScript, HTML5, CSS3, and IndexedDB — zero bloat, responsive dark-mode UIs deployed straight to Cloudflare Pages.'
    },
    topProjects: ['siraj', 'tarteeb', 'fitnessawy'],
    proofPoints: {
      ar: [
        'تطبيق سراج: تجربة تقليب صفحات وبحث كامل في القرآن الكريم بملف محلي ~110 ميجابايت.',
        'تطبيق ترتيب: طبقة تخزين كاملة بـ IndexedDB تعمل بلا إنترنت مطلقاً.',
        'واجهات متجاوبة سريعة وذوق بصري متكامل لأنه مصمم ومطور في آن واحد.'
      ],
      en: [
        'Siraj: Full Mushaf search, ayah interaction & 110 MB local offline architecture.',
        'Tarteeb: Custom IndexedDB persistence layer running 100% offline.',
        'Design-native engineer: pixel-accurate dark-mode and responsive layouts without handoff friction.'
      ]
    }
  },
  {
    id: 'android',
    title: { ar: 'مطور تطبيقات أندرويد وهجينة', en: 'Android & Hybrid App Builder' },
    matchScore: 95,
    summary: {
      ar: 'لديه خبرة عملية كاملة من كتابة الكود حتى توقيع ملف APK والنشر الفعلي على متجر Google Play بتطبيق محراب (+100 تحميل) وتطبيق سراج.',
      en: 'End-to-end mobile delivery: from WebView container architecture and APK signing to live Google Play publishing under Alfy Labs (Mehrab, 100+ installs).'
    },
    topProjects: ['mehrab', 'siraj', 'fitnessawy'],
    proofPoints: {
      ar: [
        'محراب على Google Play: أكثر من 100 تحميل، إقلاع سريع واستهلاك منخفض للذاكرة وبدون إعلانات.',
        'سراج: بناء وتوقيع APK مستقل مع تنبيهات الأذان ومواقيت الصلاة حسب الموقع.',
        'فتنساوي: تحويل تطبيق الويب سريعاً إلى نسخة أندرويد تجريبية عملية.'
      ],
      en: [
        'Mehrab live on Google Play: 100+ installs, fast WebView startup, low RAM footprint, zero ads.',
        'Siraj: Signed standalone APK with location-based prayer times and sound adhan notifications.',
        'Fitnessawy: Rapidly packaged responsive tracker into an Android test build.'
      ]
    }
  },
  {
    id: 'automation',
    title: { ar: 'مهندس أتمتة وعمليات (Automation)', en: 'Automation & Tooling Engineer' },
    matchScore: 94,
    summary: {
      ar: 'يصمم أنظمة مستقلة تعمل 24/7 بدون تدخل يدوي باستخدام GitHub Actions وMeta Graph API — مثل صدقة بوت الذي يدير طابور 112 منشور فيديو متجدد.',
      en: 'Builds zero-maintenance autonomous pipelines with GitHub Actions & Meta Graph API — proven by Sadqa Bot maintaining a rolling 28-day queue of 112 rendered videos.'
    },
    topProjects: ['sadqa', 'siraj'],
    proofPoints: {
      ar: [
        'صدقة بوت: ريندر تلقائي للفيديوهات وجدولة 112 منشوراً (كل 6 ساعات لمدة 28 يوماً) عبر GitHub Actions.',
        'دمج مباشر مع Meta Graph API وإدارة أرشيف مستودع GitHub للتعبئة التلقائية.',
        'إتقان Git/GitHub وCloudflare Pages وسير العمل السريع المدعوم بالذكاء الاصطناعي.'
      ],
      en: [
        'Sadqa Bot: Automated video rendering & 112-slot rolling Facebook schedule via GitHub Actions.',
        'Production Meta Graph API integration fed automatically from a GitHub repo archive.',
        'High-velocity delivery with Git, GitHub, Cloudflare Pages, and AI-assisted workflows.'
      ]
    }
  },
  {
    id: 'designer',
    title: { ar: 'مصمم هوية بصرية ومحتوى رقمي', en: 'Brand & Digital Media Designer' },
    matchScore: 93,
    summary: {
      ar: 'يجمع بين الهندسة والذوق البصري: يصمم الشعارات والهويات البصرية وبانرات الحملات وتصاميم السوشيال ميديا والتايبوجرافي للطباعة والشاشات.',
      en: 'Rare hybrid of coder and brand designer: delivers complete visual identities, logos (including Sadqa Bot), campaign banners, and print/screen typography.'
    },
    topProjects: ['design', 'sadqa', 'siraj'],
    proofPoints: {
      ar: [
        'تصميم الهوية البصرية الكاملة لصفحة صدقة بوت ومنتجات Alfy Labs.',
        'تسليم ملفات نهائية جاهزة للطباعة والشاشات مع عناية فائقة بالتايبوجرافي والتكوين.',
        'قدرة نادرة على تصميم الهوية ثم برمجة تطبيقها وموقعها بنفس المستوى الاحترافي.'
      ],
      en: [
        'Created the complete visual identity & logo system for Sadqa Bot and Alfy Labs.',
        'Final production artwork across logos, campaign banners, social creatives, and print/screen typography.',
        'Eliminates the designer-developer gap by crafting and coding the interface end-to-end.'
      ]
    }
  }
];

export const UI_TEXT = {
  ar: {
    skipToLab: 'انتقل للمختبر التفاعلي',
    navLab: 'المختبر الحي',
    navSkills: 'مصفوفة المهارات',
    navRecruiter: 'لماذا توظفني؟',
    navCv: 'السيرة المختصرة',
    navHire: 'تواصل وتوظيف',
    cmdHint: 'أوامر سريعة',
    offlineSim: 'محاكاة أوفلاين',
    offlineActive: 'وضع الطيران نشط — التطبيق والتخزين المحلي ما زالا يعملان بكفاءة 100%! هكذا يبني أحمد تطبيقاته.',
    statusBadge: 'متاح للعمل والتدريب والمشاريع · ALFY LABS',
    heroKicker: 'سيرة ذاتية تفاعلية ومختبر منتجات حي',
    heroLeadPrefix: 'أبني منتجات ويب وأندرويد',
    heroLeadHighlight: 'تعمل بلا إنترنت وتُطلق للعالم',
    heroCtaLab: 'جرّب مشاريعي الآن',
    heroCtaHire: 'وظّف أحمد الألفي',
    heroCtaPrint: 'نسخة CV للطباعة / PDF',
    phoneHeader: 'محاكي جهاز Alfy OS الحي',
    phoneHint: 'اضغط على أي تطبيق لتجربته مباشرة داخل السيرة الذاتية',
    labTitle: 'المختبر الحي — جرّب المشاريع بنفسك',
    labSubtitle: 'لا تكتفِ بقراءة النقاط… اختبر تقليب صفحات سراج، شغّل خط أتمتة صدقة بوت، واحفظ مهام حقيقية في IndexedDB داخل ترتيب.',
    skillsTitle: 'خريطة المهارات الموثّقة بالمشاريع',
    skillsSubtitle: 'اضغط على أي مهارة لمعرفة المشاريع الحقيقية التي تثبتها والانتقال لتجربتها مباشرة.',
    skillsClear: 'إظهار الكل',
    skillsMatched: 'المشاريع المثبتة لهذه المهارة:',
    recruiterTitle: 'محاكي التوظيف الذكي — كيف سأفيد فريقك؟',
    recruiterSubtitle: 'اختر الوظيفة التي تبحث عنها لترى التوافق الفوري والمشاريع الداعمة وملخص توظيف جاهز للنسخ.',
    matchLabel: 'نسبة الجاهزية للدور',
    copyBrief: 'نسخ ملخص التوظيف للفريق',
    copiedBrief: 'تم نسخ الملخص!',
    eduTitle: 'التعليم واللغات والبيانات الأساسية',
    eduLabel: 'التعليم',
    langLabel: 'اللغات',
    contactTitle: 'جاهز لبناء منتجك القادم معاً؟',
    contactSubtitle: 'سواء كنت تبحث عن مطور واجهات/أندرويد شغوف، مهندس أتمتة، أو مصمم هوية رقمية — تواصل معي مباشرة.',
    quickMessageTitle: 'أرسل رسالة توظيف أو مقابلة فورية',
    msgName: 'الاسم أو الشركة',
    msgRole: 'الدور / نوع المشروع',
    msgBody: 'رسالتك المختصرة',
    sendEmail: 'إرسال عبر البريد',
    sendWhatsapp: 'إرسال عبر واتساب',
    printBtn: 'طباعة / حفظ كـ PDF',
    copySuccess: 'تم النسخ للحافظة',
    localTimeLabel: 'توقيت الشرقية، مصر',
    soundOn: 'الصوت التفاعلي: يعمل',
    soundOff: 'الصوت التفاعلي: صامت',
    themeDark: 'وضع الاستوديو الداكن',
    themeLight: 'وضع الورق النهاري',
    openExternal: 'زيارة الرابط الفعلي',
    keyAchievements: 'أبرز الإنجازات الهندسية',
    cmdPlaceholder: 'ابحث عن مشروع، مهارة، إجراء، أو وسيلة تواصل...',
    cmdEmpty: 'لا توجد نتائج مطابقة.',
    footerNote: 'صُمم وبُرمج بالكامل كسيرة ذاتية تفاعلية تعمل Offline-First لـ أحمد الألفي (Devmido).'
  },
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
    contactSubtitle: 'Whether you need an offline-first Web/Android builder, automation engineer, or digital brand designer — reach out directly.',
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
