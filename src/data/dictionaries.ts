import type { CategoryId, Lang, PageKey } from "./data";

export interface LocalizedProject {
  slug: string;
  name: string;
  impact: string;
  tech: string;
  story: string;
  flow: string;
  seo: { title: string; description: string };
  url: string;
}

export interface Dictionary {
  projects: Record<string, LocalizedProject>;
  seo: Record<PageKey, { title: string; description: string }>;
  nav: Record<PageKey, string>;
  routes: {
    home: string;
    projects: string;
    about: string;
    contact: string;
    lab: string;
    work: string;
  };
  ui: {
    location: string;
    role: string;
    intro: string;
    tech: string;
    view: string;
    cv: string;
    work: string;
    all: string;
    skills: string;
    viewAs: string;
    recruiter: string;
    engineer: string;
    projects: string;
    search: string;
    empty: string;
    clear: string;
    results: string;
    back: string;
    open: string;
    flow: string;
    stack: string;
    result: string;
    approach: string;
    next: string;
    case: string;
    lab: string;
    link: string;
  };
  a11y: {
    skip: string;
    nav: string;
    menu: string;
    close: string;
    commands: string;
    lang: string;
    en: string;
    tr: string;
    filter: string;
    footer: string;
    top: string;
    copy: string;
    external: string;
    pages: string;
    identify: string;
  };
  cmd: {
    prompt: string;
    switch: string;
    toggle: string;
    none: string;
    hint: string;
  };
  category: Record<CategoryId, string>;
  lab: {
    title: string;
    tag: string;
    intro: string;
    note: string;
    weight: string;
    stamina: string;
    form: string;
    mud: string;
    grass: string;
    heavy: string;
    reset: string;
    scores: string;
    target: string;
    unit: string;
    scale: string;
    explain: string;
    details: string;
  };
  about: {
    title: string;
    intro: string;
    personal: string;
    work: string;
    school: string;
    cert: string;
    outside: string;
  };
  jobs: [string, string, string][];
  schools: [string, string, string][];
  skills: [string, string, string][];
  contact: {
    title: string;
    intro: string;
    copy: string;
    copied: string;
    fail: string;
    cv: string;
    name: string;
    email: string;
    message: string;
    send: string;
    note: string;
    draft: string;
    subject: string;
  };
}

export const en: Dictionary = {
  projects: {
    taketrace: {
      slug: "taketrace",
      name: "TakeTrace",
      impact: "Recover an edit frame by frame without uploading any footage.",
      tech: "SwiftUI connects a local Python and FFmpeg workflow to XML, FCPXML, EDL and CSV exports.",
      story: "Editors can rebuild a timeline for DaVinci Resolve 21, Premiere Pro or Final Cut Pro while keeping the media on their Mac. Apple notarized version 1.0.0.",
      flow: "Source media → Frame matching → Conform → Timeline export",
      seo: {
        title: "TakeTrace — Buğra Görmüş",
        description: "Recover an edit frame by frame without uploading any footage.",
      },
      url: "/en/projects/taketrace",
    },
    oncue: {
      slug: "oncue",
      name: "OnCue",
      impact: "Watch 4K HDR at 60 fps and follow multiple streams at once on macOS, with an Android companion in development.",
      tech: "SwiftUI manages user profiles, parental PIN lock, EPG grid and Multi-View. AVKit handles hardware-accelerated playback, Sparkle 2 drives updates and Keychain stores credentials. Android builds on Kotlin.",
      story: "Viewers can browse the guide, switch profiles and keep simultaneous streams in view. The Universal 2 macOS player uses the viewer’s own IPTV or media sources.",
      flow: "User source → AVKit → Multi-View / EPG",
      seo: {
        title: "OnCue — Buğra Görmüş",
        description: "Watch 4K HDR at 60 fps and follow multiple streams at once on macOS.",
      },
      url: "/en/projects/oncue",
    },
    padok: {
      slug: "padok",
      name: "Padok",
      impact: "Test Gazi Derby predictions against more than 100,000 historical records.",
      tech: "Python runs forecasts and backtests on SQLite records, with CI/CD through GitHub Actions.",
      story: "Comparing predictions with past race results makes it possible to inspect how the approach performed under previous conditions. The interactive example uses fictional entries.",
      flow: "Race history → SQLite → Python → Backtest",
      seo: {
        title: "Padok — Buğra Görmüş",
        description: "Test Gazi Derby predictions against more than 100,000 historical records.",
      },
      url: "/en/projects/padok",
    },
    retinal: {
      slug: "retinal-vision",
      name: "RetinalVision-XAI",
      impact: "Compared six architectures on 4,127 fundus images. InceptionV3 achieved 93.25% accuracy.",
      tech: "TensorFlow runs the image classifier. Grad-CAM highlights the regions that influenced its output in Gradio.",
      story: "For my undergraduate thesis I paired retinal image classification with heatmaps to make model decisions easier to inspect. The result describes the thesis dataset only.",
      flow: "Fundus image → InceptionV3 → Grad-CAM → Gradio",
      seo: {
        title: "RetinalVision-XAI — Buğra Görmüş",
        description: "Compared six architectures on 4,127 fundus images. InceptionV3 achieved 93.25% accuracy.",
      },
      url: "/en/projects/retinal-vision",
    },
    clipcraft: {
      slug: "clipcraft-studio",
      name: "ClipCraft Studio",
      impact: "Local macOS video editing studio distributed as signed desktop releases.",
      tech: "Monorepo desktop studio powered by Tauri, Remotion and TypeScript with Vitest tests and Biome checks.",
      story: "Combines programmatic video composition with a local macOS shell so clips can be assembled and exported directly on device.",
      flow: "Timeline state → Remotion → Tauri desktop → Export",
      seo: {
        title: "ClipCraft Studio — Buğra Görmüş",
        description: "Local macOS video editing studio built with Tauri and Remotion.",
      },
      url: "/en/projects/clipcraft-studio",
    },
    settly: {
      slug: "settly",
      name: "SETTLY",
      impact: "Cross-platform mobile app connecting gym-goers nearby with real-time notifications and subscriptions.",
      tech: "Built with Expo (React Native) and TypeScript over Supabase, with Sign in with Apple, RevenueCat subscriptions, home widgets and Google Mobile Ads.",
      story: "Supports location-based discovery, push notifications, secure token storage and both iOS and Android widget integrations.",
      flow: "Expo client → Supabase → Push & Subscriptions",
      seo: {
        title: "SETTLY — Buğra Görmüş",
        description: "Cross-platform mobile app built with Expo, React Native and Supabase.",
      },
      url: "/en/projects/settly",
    },
    nalburos: {
      slug: "nalburos",
      name: "NalburOS",
      impact: "Offline-first POS, inventory and credit-ledger system designed for hardware stores.",
      tech: "Next.js 15 PWA with TypeScript, Zod validation, Supabase Realtime and Dexie (IndexedDB) offline sync queue backed by an immutable stock-movement ledger.",
      story: "Handles multi-barcode SKUs, unit conversions (box/piece, roll/meter), inflation-aware currency pricing and integer-based money arithmetic with audit logging.",
      flow: "Barcode / POS → IndexedDB queue → Supabase ledger",
      seo: {
        title: "NalburOS — Buğra Görmüş",
        description: "Offline-first POS, inventory and credit-ledger PWA built with Next.js and Supabase.",
      },
      url: "/en/projects/nalburos",
    },
    stocktracker: {
      slug: "stock-tracker",
      name: "Inditex Stock Tracker",
      impact: "Real-time stock monitoring dashboard and Telegram alert bot across six fashion brands.",
      tech: "Containerized Python scraper and bot with Docker Compose, deduplicated per-URL polling and a dark-mode Tailwind CSS dashboard.",
      story: "Monitors Zara, Massimo Dutti, Bershka, Stradivarius, Pull&Bear and Oysho sizes with one-click Telegram pairing and instant restock alerts.",
      flow: "Store URL → Deduplicated scraper → Dashboard / Telegram",
      seo: {
        title: "Inditex Stock Tracker — Buğra Görmüş",
        description: "Real-time stock monitoring dashboard and Telegram alert bot across six brands.",
      },
      url: "/en/projects/stock-tracker",
    },
    studio: {
      slug: "media-studio",
      name: "Medya Stüdyosu",
      impact: "Turn an idea into landscape and portrait videos in one automated workflow.",
      tech: "Node.js coordinates Puppeteer visuals, text-to-speech and FFmpeg rendering.",
      story: "The same idea yields both 16:9 and 9:16 video, combining narration and visuals in the production workflow.",
      flow: "Idea → TTS + Puppeteer → FFmpeg → Video",
      seo: {
        title: "Medya Stüdyosu — Buğra Görmüş",
        description: "Turn an idea into landscape and portrait videos in one automated workflow.",
      },
      url: "/en/projects/media-studio",
    },
    kale: {
      slug: "kale-group",
      name: "Kale Group",
      impact: "Made monthly financial reporting 70% faster on the factory network.",
      tech: "ETL pipelines bring ERP and IoT data together with SQL for time-series forecasting and anomaly detection.",
      story: "The production tracking and scenario engine brings factory data into the reporting workflow. It supports monitoring production and examining deviations.",
      flow: "ERP + IoT → SQL / ETL → Forecasts → Reporting",
      seo: {
        title: "Kale Group — Buğra Görmüş",
        description: "Made monthly financial reporting 70% faster on the factory network.",
      },
      url: "/en/projects/kale-group",
    },
    finance: {
      slug: "finance-reports",
      name: "Finance Report Engine",
      impact: "A dedicated interface for financial reports.",
      tech: "The reporting interface is built with Python and Streamlit.",
      story: "The project focuses on presenting financial reports in a web interface.",
      flow: "Financial reports → Streamlit",
      seo: {
        title: "Finance Report Engine — Buğra Görmüş",
        description: "A dedicated interface for financial reports.",
      },
      url: "/en/projects/finance-reports",
    },
    fabrie: {
      slug: "fabriebank",
      name: "FabrieBank",
      impact: "A banking system built during my VakıfBank internship.",
      tech: "Layered C# application on .NET Core with PostgreSQL persistence.",
      story: "The internship project gave me experience separating banking logic from database access.",
      flow: "Banking logic → Data access → PostgreSQL",
      seo: {
        title: "FabrieBank — Buğra Görmüş",
        description: "A banking system built during my VakıfBank internship.",
      },
      url: "/en/projects/fabriebank",
    },
    lunasol: {
      slug: "lunasol",
      name: "Lunasol Events",
      impact: "A multilingual website for events.",
      tech: "Next.js 16 powers the interface with next-intl localization, Cloudinary media delivery and Supabase.",
      story: "Visitors can explore event content in different languages with responsive media optimization.",
      flow: "Supabase → Next.js + next-intl → Localized pages",
      seo: {
        title: "Lunasol Events — Buğra Görmüş",
        description: "A multilingual website for events.",
      },
      url: "/en/projects/lunasol",
    },
    troysarl: {
      slug: "troysarl",
      name: "Troysarl Portal",
      impact: "A production web portal and client platform for Troysarl.",
      tech: "Next.js and TypeScript frontend backed by Supabase, Cloudinary media processing and automated testing.",
      story: "Explore the live portal using the project link.",
      flow: "Supabase → Next.js → Public portal",
      seo: {
        title: "Troysarl Portal — Buğra Görmüş",
        description: "A production web portal for Troysarl.",
      },
      url: "/en/projects/troysarl",
    },
  },
  seo: {
    home: {
      title: "Buğra Görmüş — Software & AI Engineer",
      description: "Buğra Görmüş in Lugano, Switzerland. Native macOS apps, industrial machine learning and full-stack engineering.",
    },
    projects: {
      title: "Projects — Buğra Görmüş",
      description: "Explore TakeTrace, OnCue, Padok, RetinalVision-XAI, ClipCraft Studio, SETTLY, NalburOS and more.",
    },
    about: {
      title: "About me — Buğra Görmüş",
      description: "Work at Kale Group and VakıfBank, AI studies at USI in Lugano and research on retinal images.",
    },
    contact: {
      title: "Get in touch — Buğra Görmüş",
      description: "Contact Buğra Görmüş by email, GitHub or LinkedIn and download his CV.",
    },
  },
  nav: {
    home: "Home",
    projects: "Projects",
    about: "About",
    contact: "Contact",
  },
  routes: {
    home: "/en",
    projects: "/en/projects",
    about: "/en/about",
    contact: "/en/contact",
    lab: "/en#lab",
    work: "/en#work",
  },
  ui: {
    location: "Lugano, Switzerland",
    role: "Software & AI Engineer",
    intro: "I build native macOS apps, industrial machine learning tools and full-stack systems.",
    tech: "I work with SwiftUI and AVKit on macOS, Python and SQL for industrial ML, and Next.js and Expo for web and mobile.",
    view: "View projects",
    cv: "Download CV",
    work: "Selected work",
    all: "All projects",
    skills: "Expertise",
    viewAs: "Perspective",
    recruiter: "Recruiter",
    engineer: "Engineer",
    projects: "Projects",
    search: "Search projects or technologies",
    empty: "No projects match your search.",
    clear: "Clear filters",
    results: "Projects found",
    back: "Back to projects",
    open: "Visit project",
    flow: "System flow",
    stack: "Technologies",
    result: "Outcome",
    approach: "Technical approach",
    next: "Next project",
    case: "Case study",
    lab: "Try the simulator",
    link: "View details",
  },
  a11y: {
    skip: "Skip to content",
    nav: "Main navigation",
    menu: "Menu",
    close: "Close",
    commands: "Command palette",
    lang: "Language",
    en: "Switch to English",
    tr: "Switch to Turkish",
    filter: "Project category",
    footer: "Footer links",
    top: "Back to top",
    copy: "Copy email address",
    external: "Opens a new tab",
    pages: "Go to page",
    identify: "Home page",
  },
  cmd: {
    prompt: "Search pages and actions…",
    switch: "Switch to Turkish",
    toggle: "Switch perspective",
    none: "No matching command.",
    hint: "Use the arrow keys to navigate and Enter to select.",
  },
  category: {
    all: "All",
    native: "Native & Systems",
    ml: "ML & AI",
    data: "Data & BI",
    full: "Full-Stack",
  },
  lab: {
    title: "Padok simulator",
    tag: "Interactive lab",
    intro: "Change the conditions and watch the ranking shift.",
    note: "Illustrative scores for fictional horses. This is not a race prediction.",
    weight: "Jockey weight",
    stamina: "Pedigree & endurance",
    form: "Recent form",
    mud: "Track condition",
    grass: "Turf",
    heavy: "Mud",
    reset: "Reset",
    scores: "Ranking",
    target: "Horse",
    unit: "kg",
    scale: "points",
    explain: "Weight applies to horse A. Endurance and form set how much each trait matters. Mud favors horses with a higher mud affinity. Scores are relative, not probabilities.",
    details: "How it works",
  },
  about: {
    title: "About me",
    intro: "I’m a software and AI engineer based in Lugano, Ticino. I’m studying artificial intelligence at USI while building tools for video editing, media playback, mobile products and data analysis.",
    personal: "Away from the keyboard, I hike in the mountains around Lugano. I also enjoy hunting for interesting domain names.",
    work: "Experience",
    school: "Education",
    cert: "Certificates",
    outside: "Beyond work",
  },
  jobs: [
    [
      "Data Scientist & Software Developer",
      "Automated monthly financial reporting, making it 70% faster.",
      "Built ETL pipelines for ERP, IoT and SQL data on the factory network. Developed time-series forecasting and anomaly detection.",
    ],
    [
      "Software Developer Intern",
      "Built FabrieBank, a banking system, during my internship.",
      "Organized FabrieBank into layers using C# on .NET Core and PostgreSQL.",
    ],
  ],
  schools: [
    [
      "MSc in Artificial Intelligence",
      "YLSY scholarship · Sole candidate selected in my category.",
      "Lugano, Switzerland",
    ],
    [
      "BSc in Software Engineering",
      "Thesis · RetinalVision-XAI. I compared six architectures on 4,127 fundus images. InceptionV3 achieved 93.25% accuracy. I used Grad-CAM to visualize model attention.",
      "GPA 3.34/4",
    ],
  ],
  skills: [
    [
      "Native macOS",
      "Frame-level editing tools and hardware-accelerated media players.",
      "Swift · SwiftUI · AVKit · Tauri · FFmpeg",
    ],
    [
      "Industrial ML",
      "Time-series forecasting and anomaly detection on the factory network.",
      "Python · SQL · TensorFlow",
    ],
    [
      "Full-stack & mobile",
      "From offline-first POS and banking software to Expo mobile apps.",
      "Next.js · Expo · Supabase · .NET Core",
    ],
  ],
  contact: {
    title: "Get in touch",
    intro: "Have a role in mind or a question about a project? Email me directly or start a draft here.",
    copy: "Copy",
    copied: "Email copied",
    fail: "Select and copy the address manually.",
    cv: "Résumé",
    name: "Name",
    email: "Email",
    message: "Message",
    send: "Open email draft",
    note: "Opens your email app. You review and send the message yourself.",
    draft: "Write a message",
    subject: "Portfolio inquiry",
  },
};

export const tr: Dictionary = {
  projects: {
    taketrace: {
      slug: "taketrace",
      name: "TakeTrace",
      impact: "Görüntüleri yüklemeden kurguyu kare kare kurtarmayı sağlar.",
      tech: "SwiftUI, yerel Python ve FFmpeg akışını XML, FCPXML, EDL ve CSV çıktılarına bağlar.",
      story: "Kurgucular, dosyaları Mac’ten çıkarmadan DaVinci Resolve 21, Premiere Pro veya Final Cut Pro için zaman çizelgesini yeniden oluşturabilir. 1.0.0 sürümü Apple’ın noter onayını aldı.",
      flow: "Kaynak video → Kare eşleştirme → Conform → Zaman çizelgesi",
      seo: {
        title: "TakeTrace — Buğra Görmüş",
        description: "Görüntüleri yüklemeden kurguyu kare kare kurtarmayı sağlar.",
      },
      url: "/tr/projeler/taketrace",
    },
    oncue: {
      slug: "oncue",
      name: "OnCue",
      impact: "macOS’ta 4K HDR videoyu 60 fps hızında oynatır ve birden çok yayını aynı anda gösterir; Android sürümü geliştirme aşamasında.",
      tech: "SwiftUI; kullanıcı profilleri, ebeveyn PIN kilidi, EPG tablosu ve Multi-View arayüzünü yönetir. AVKit donanım hızlandırmayı, Sparkle 2 güncellemeleri, Keychain kimlik bilgilerini üstlenir. Android tarafı Kotlin ile yazıldı.",
      story: "Kullanıcılar yayın akışını incelerken profil değiştirebilir ve birden fazla yayını birlikte izleyebilir. Universal 2 macOS oynatıcı kullanıcının kendi IPTV veya medya kaynağıyla çalışır.",
      flow: "Kullanıcı kaynağı → AVKit → Multi-View / EPG",
      seo: {
        title: "OnCue — Buğra Görmüş",
        description: "macOS’ta 4K HDR videoyu 60 fps hızında oynatır ve birden çok yayını aynı anda gösterir.",
      },
      url: "/tr/projeler/oncue",
    },
    padok: {
      slug: "padok",
      name: "Padok",
      impact: "Gazi Koşusu tahminlerini 100 bini aşkın geçmiş kayıt üzerinde sınar.",
      tech: "Python, SQLite kayıtları üzerinde tahmin ve geriye dönük test çalıştırır. CI/CD akışını GitHub Actions yönetir.",
      story: "Tahminlerle geçmiş yarış sonuçlarını karşılaştırarak yöntemin farklı koşullarda nasıl çalıştığını incelemek mümkün. Etkileşimli örnekte temsili atlar kullanılıyor.",
      flow: "Yarış geçmişi → SQLite → Python → Geriye dönük test",
      seo: {
        title: "Padok — Buğra Görmüş",
        description: "Gazi Koşusu tahminlerini 100 bini aşkın geçmiş kayıt üzerinde sınar.",
      },
      url: "/tr/projeler/padok",
    },
    retinal: {
      slug: "retina",
      name: "RetinalVision-XAI",
      impact: "4.127 fundus görüntüsünde altı mimariyi karşılaştırdım. InceptionV3 ile %93,25 doğruluk elde ettim.",
      tech: "Sınıflandırıcı TensorFlow üzerinde çalışır. Grad-CAM, kararı etkileyen bölgeleri Gradio arayüzünde gösterir.",
      story: "Bitirme tezimde retina görüntülerini sınıflandıran modelin kararlarını incelemek için ısı haritaları kullandım. Doğruluk sonucu tezdeki veri kümesine aittir.",
      flow: "Fundus görüntüsü → InceptionV3 → Grad-CAM → Gradio",
      seo: {
        title: "RetinalVision-XAI — Buğra Görmüş",
        description: "4.127 fundus görüntüsünde altı mimariyi karşılaştırdım. InceptionV3 ile %93,25 doğruluk elde ettim.",
      },
      url: "/tr/projeler/retina",
    },
    clipcraft: {
      slug: "clipcraft-studio",
      name: "ClipCraft Studio",
      impact: "İmzalı masaüstü sürümleriyle dağıtılan yerel macOS video düzenleme stüdyosu.",
      tech: "Tauri, Remotion ve TypeScript ile kurulmuş monorepo masaüstü stüdyosu; Vitest testleri ve Biome kontrolleri içerir.",
      story: "Programatik video kompozisyonunu yerel bir macOS kabuğuyla birleştirerek kliplerin doğrudan cihaz üzerinde kurgulanıp dışa aktarılmasını sağlar.",
      flow: "Zaman çizelgesi → Remotion → Tauri masaüstü → Çıktı",
      seo: {
        title: "ClipCraft Studio — Buğra Görmüş",
        description: "Tauri ve Remotion ile geliştirilen yerel macOS video düzenleme stüdyosu.",
      },
      url: "/tr/projeler/clipcraft-studio",
    },
    settly: {
      slug: "settly",
      name: "SETTLY",
      impact: "Yakındaki spor salonu kullanıcılarını gerçek zamanlı bildirim ve aboneliklerle buluşturan mobil uygulama.",
      tech: "Expo (React Native), TypeScript ve Supabase üzerinde; Apple ile Giriş, RevenueCat abonelikleri, ana ekran widget’ları ve Google Mobile Ads entegrasyonu.",
      story: "Konum tabanlı keşif, anlık bildirimler, güvenli oturum saklama ve hem iOS hem Android widget desteği sunar.",
      flow: "Expo istemcisi → Supabase → Bildirim & Abonelik",
      seo: {
        title: "SETTLY — Buğra Görmüş",
        description: "Expo, React Native ve Supabase ile geliştirilen çapraz platform mobil uygulama.",
      },
      url: "/tr/projeler/settly",
    },
    nalburos: {
      slug: "nalburos",
      name: "NalburOS",
      impact: "Nalbur ve hırdavat işletmeleri için çevrimdışı çalışan (offline-first) stok, cari ve POS sistemi.",
      tech: "Next.js 15 PWA, TypeScript, Zod doğrulama, Supabase Realtime ve Dexie (IndexedDB) senkron kuyruğu; değiştirilemez stok hareket defteri.",
      story: "Çoklu barkod, birim dönüşümü (kutu/adet, rulo/metre), döviz/enflasyon bazlı fiyat önerisi ve tam sayı kuruş aritmetiğiyle denetim kaydı sunar.",
      flow: "Barkod / Kasa → IndexedDB kuyruğu → Supabase defteri",
      seo: {
        title: "NalburOS — Buğra Görmüş",
        description: "Next.js ve Supabase ile geliştirilen offline-first stok, cari ve POS PWA sistemi.",
      },
      url: "/tr/projeler/nalburos",
    },
    stocktracker: {
      slug: "stok-takip",
      name: "Inditex Stock Tracker",
      impact: "Altı moda markasını tek panelden izleyen ve Telegram ile anlık bildirim gönderen stok takip sistemi.",
      tech: "Docker Compose ile paketlenmiş Python kazıyıcı ve bot, tekilleştirilmiş URL sorgulama ve koyu temalı Tailwind CSS paneli.",
      story: "Zara, Massimo Dutti, Bershka, Stradivarius, Pull&Bear ve Oysho bedenlerini tek tıkla Telegram eşleştirmesiyle takip eder.",
      flow: "Ürün URL → Tekilleştirilmiş bot → Panel / Telegram",
      seo: {
        title: "Inditex Stock Tracker — Buğra Görmüş",
        description: "Altı moda markası için gerçek zamanlı stok takip paneli ve Telegram bildirim botu.",
      },
      url: "/tr/projeler/stok-takip",
    },
    studio: {
      slug: "medya-studyosu",
      name: "Medya Stüdyosu",
      impact: "Tek bir fikirden yatay ve dikey videoları otomatik üretir.",
      tech: "Node.js, Puppeteer görsellerini, metinden sese dönüşümü ve FFmpeg ile video üretimini yönetir.",
      story: "Aynı fikirden 16:9 ve 9:16 video çıkar. Seslendirme ve görseller tek üretim akışında birleşir.",
      flow: "Fikir → TTS + Puppeteer → FFmpeg → Video",
      seo: {
        title: "Medya Stüdyosu — Buğra Görmüş",
        description: "Tek bir fikirden yatay ve dikey videoları otomatik üretir.",
      },
      url: "/tr/projeler/medya-studyosu",
    },
    kale: {
      slug: "kale-group",
      name: "Kale Group",
      impact: "Fabrika ağında aylık finansal raporlamayı %70 hızlandırdım.",
      tech: "ETL hatları, zaman serisi tahminleme ve anomali tespiti için ERP ve IoT verilerini SQL ile birleştirir.",
      story: "Endüstriyel Üretim Takip ve Senaryo Motoru, fabrika verilerini raporlama sürecine taşır. Üretimi izlemeyi ve sapmaları incelemeyi sağlar.",
      flow: "ERP + IoT → SQL / ETL → Tahmin → Raporlama",
      seo: {
        title: "Kale Group — Buğra Görmüş",
        description: "Fabrika ağında aylık finansal raporlamayı %70 hızlandırdım.",
      },
      url: "/tr/projeler/kale-group",
    },
    finance: {
      slug: "finans-raporlari",
      name: "Finance Report Engine",
      impact: "Finansal raporları tek arayüzde sunar.",
      tech: "Raporlama arayüzünü Python ve Streamlit ile geliştirdim.",
      story: "Proje, finansal raporları web üzerinden incelemeye odaklanır.",
      flow: "Finansal raporlar → Streamlit",
      seo: {
        title: "Finance Report Engine — Buğra Görmüş",
        description: "Finansal raporları tek arayüzde sunar.",
      },
      url: "/tr/projeler/finans-raporlari",
    },
    fabrie: {
      slug: "fabriebank",
      name: "FabrieBank",
      impact: "VakıfBank stajımda geliştirdiğim bankacılık sistemi.",
      tech: "Katmanlı C# uygulaması .NET Core üzerinde çalışır ve verileri PostgreSQL’de saklar.",
      story: "Staj projesinde bankacılık işlemlerini veri erişiminden ayrı katmanlarda ele aldım.",
      flow: "İş mantığı → Veri erişimi → PostgreSQL",
      seo: {
        title: "FabrieBank — Buğra Görmüş",
        description: "VakıfBank stajımda geliştirdiğim bankacılık sistemi.",
      },
      url: "/tr/projeler/fabriebank",
    },
    lunasol: {
      slug: "lunasol",
      name: "Lunasol Events",
      impact: "Etkinlikler için çok dilli web sitesi.",
      tech: "Next.js 16 arayüzü; next-intl yerelleştirme, Cloudinary medya dağıtımı ve Supabase kullanır.",
      story: "Ziyaretçiler etkinlik içeriklerini farklı dillerde ve optimize edilmiş görsellerle inceleyebilir.",
      flow: "Supabase → Next.js + next-intl → Yerelleştirilmiş sayfalar",
      seo: {
        title: "Lunasol Events — Buğra Görmüş",
        description: "Etkinlikler için çok dilli web sitesi.",
      },
      url: "/tr/projeler/lunasol",
    },
    troysarl: {
      slug: "troysarl",
      name: "Troysarl Portal",
      impact: "Troysarl için canlı web portalı ve müşteri platformu.",
      tech: "Supabase, Cloudinary medya işleme ve otomatik testlerle desteklenen Next.js ve TypeScript arayüzü.",
      story: "Portalın canlı sürümünü proje bağlantısından inceleyebilirsin.",
      flow: "Supabase → Next.js → Canlı portal",
      seo: {
        title: "Troysarl Portal — Buğra Görmüş",
        description: "Troysarl için web portalı.",
      },
      url: "/tr/projeler/troysarl",
    },
  },
  seo: {
    home: {
      title: "Buğra Görmüş — Yazılım ve Yapay Zekâ Mühendisi",
      description: "Lugano’da yaşayan Buğra Görmüş’ün yerel macOS uygulamaları, endüstriyel makine öğrenmesi ve full-stack projeleri.",
    },
    projects: {
      title: "Projeler — Buğra Görmüş",
      description: "TakeTrace, OnCue, Padok, RetinalVision-XAI, ClipCraft Studio, SETTLY, NalburOS ve diğer projeleri inceleyin.",
    },
    about: {
      title: "Hakkımda — Buğra Görmüş",
      description: "Kale Group ve VakıfBank deneyimim, USI’da yapay zekâ yüksek lisansım ve retina görüntüleri üzerine araştırmam.",
    },
    contact: {
      title: "İletişim — Buğra Görmüş",
      description: "E-posta, GitHub veya LinkedIn üzerinden Buğra Görmüş’e ulaşın ve özgeçmişini indirin.",
    },
  },
  nav: {
    home: "Ana sayfa",
    projects: "Projeler",
    about: "Hakkımda",
    contact: "İletişim",
  },
  routes: {
    home: "/tr",
    projects: "/tr/projeler",
    about: "/tr/hakkimda",
    contact: "/tr/iletisim",
    lab: "/tr#lab",
    work: "/tr#work",
  },
  ui: {
    location: "Lugano, İsviçre",
    role: "Yazılım ve Yapay Zekâ Mühendisi",
    intro: "macOS uygulamaları, endüstriyel makine öğrenmesi araçları ve full-stack sistemler geliştiriyorum.",
    tech: "macOS’ta SwiftUI ve AVKit, endüstriyel ML için Python ve SQL, web ve mobilde Next.js ile Expo kullanıyorum.",
    view: "Projeleri gör",
    cv: "CV indir",
    work: "Seçili projeler",
    all: "Tüm projeler",
    skills: "Uzmanlık alanları",
    viewAs: "Bakış açısı",
    recruiter: "İşe alım",
    engineer: "Mühendis",
    projects: "Projeler",
    search: "Proje veya teknoloji ara",
    empty: "Aramanla eşleşen proje bulunamadı.",
    clear: "Filtreleri temizle",
    results: "Bulunan proje sayısı",
    back: "Projelere dön",
    open: "Projeyi aç",
    flow: "Sistem akışı",
    stack: "Teknolojiler",
    result: "Sonuç",
    approach: "Teknik yaklaşım",
    next: "Sıradaki proje",
    case: "Vaka çalışması",
    lab: "Simülatörü dene",
    link: "Ayrıntıları gör",
  },
  a11y: {
    skip: "İçeriğe atla",
    nav: "Ana menü",
    menu: "Menü",
    close: "Kapat",
    commands: "Komut paleti",
    lang: "Dil",
    en: "İngilizceye geç",
    tr: "Türkçeye geç",
    filter: "Proje kategorisi",
    footer: "Alt bağlantılar",
    top: "Başa dön",
    copy: "E-posta adresini kopyala",
    external: "Yeni sekmede açılır",
    pages: "Sayfaya git",
    identify: "Ana sayfa",
  },
  cmd: {
    prompt: "Sayfa veya işlem ara…",
    switch: "İngilizceye geç",
    toggle: "Görünümü değiştir",
    none: "Eşleşen komut yok.",
    hint: "Yön tuşlarıyla gezin, Enter ile seçin.",
  },
  category: {
    all: "Tümü",
    native: "Native ve Sistemler",
    ml: "ML ve AI",
    data: "Veri ve BI",
    full: "Full-Stack",
  },
  lab: {
    title: "Padok simülatörü",
    tag: "Etkileşimli laboratuvar",
    intro: "Koşulları değiştir, sıralamanın nasıl değiştiğini gör.",
    note: "Puanlar ve atlar örnek amaçlıdır. Bu bir yarış tahmini değildir.",
    weight: "Jokey ağırlığı",
    stamina: "Soy ve dayanıklılık",
    form: "Güncel form",
    mud: "Pist durumu",
    grass: "Çim",
    heavy: "Çamur",
    reset: "Sıfırla",
    scores: "Sıralama",
    target: "At",
    unit: "kg",
    scale: "puan",
    explain: "Ağırlık A atına uygulanır. Dayanıklılık ve form ayarları bu özelliklerin puandaki payını belirler. Çamur, bu zemine yatkın atlara avantaj sağlar. Puanlar olasılık göstermez.",
    details: "Nasıl çalışır?",
  },
  about: {
    title: "Hakkımda",
    intro: "Ticino’nun Lugano kentinde yaşayan bir yazılım ve yapay zekâ mühendisiyim. USI’da yapay zekâ yüksek lisansı yaparken video kurgu, medya oynatma, mobil ürünler ve veri analizi için araçlar geliştiriyorum.",
    personal: "Bilgisayardan uzaklaştığımda Lugano çevresindeki dağlarda yürümeyi seviyorum. İlginç alan adları keşfetmek de meraklarımdan biri.",
    work: "Deneyim",
    school: "Eğitim",
    cert: "Sertifikalar",
    outside: "İş dışında",
  },
  jobs: [
    [
      "Veri Bilimci ve Yazılım Geliştirici",
      "Aylık finansal raporlamayı otomatikleştirerek %70 hızlandırdım.",
      "Fabrika ağında ERP, IoT ve SQL verileri için ETL hatları kurdum. Zaman serisi tahminleme ve anomali tespiti üzerine çalıştım.",
    ],
    [
      "Yazılım Geliştirme Stajyeri",
      "Stajım sırasında FabrieBank bankacılık sistemini geliştirdim.",
      "FabrieBank’ı C# (.NET Core) ve PostgreSQL ile katmanlı bir mimaride geliştirdim.",
    ],
  ],
  schools: [
    [
      "Yapay Zekâ Yüksek Lisansı",
      "YLSY bursiyeri · Kategorimde seçilen tek aday oldum.",
      "Lugano, İsviçre",
    ],
    [
      "Yazılım Mühendisliği Lisansı",
      "Bitirme tezi · RetinalVision-XAI. 4.127 fundus görüntüsünde altı mimariyi karşılaştırdım. InceptionV3 ile %93,25 doğruluk elde ettim. Grad-CAM ile modelin odaklandığı bölgeleri görselleştirdim.",
      "Ortalama 3,34/4",
    ],
  ],
  skills: [
    [
      "Native macOS",
      "Kare bazlı kurgu araçları ve donanım hızlandırmalı medya oynatıcılar.",
      "Swift · SwiftUI · AVKit · Tauri · FFmpeg",
    ],
    [
      "Endüstriyel ML",
      "Fabrika ağında zaman serisi tahminleme ve anomali tespiti.",
      "Python · SQL · TensorFlow",
    ],
    [
      "Full-stack ve mobil",
      "Offline-first POS ve bankacılık yazılımından Expo mobil uygulamalarına.",
      "Next.js · Expo · Supabase · .NET Core",
    ],
  ],
  contact: {
    title: "İletişim",
    intro: "Bir iş fırsatından veya projelerimden bahsetmek istersen bana e-posta gönderebilir ya da buradan bir taslak oluşturabilirsin.",
    copy: "Kopyala",
    copied: "E-posta kopyalandı",
    fail: "Adresi seçip elle kopyalayın.",
    cv: "Özgeçmiş",
    name: "Adın",
    email: "E-posta adresin",
    message: "Mesajın",
    send: "E-posta taslağını aç",
    note: "E-posta uygulaman açılır. Mesajı kontrol edip kendin gönderirsin.",
    draft: "Mesaj yaz",
    subject: "Portfolyo üzerinden iletişim",
  },
};

export const dictionaries: Record<Lang, Dictionary> = { en, tr };

export function getDictionary(lang: Lang): Dictionary {
  return dictionaries[lang];
}

export function normText(input: string, lang: Lang): string {
  return input
    .toLocaleLowerCase(lang)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll("ı", "i")
    .trim();
}
