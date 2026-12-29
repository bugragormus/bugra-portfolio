import type { Locale } from "@/context/PortfolioLocaleContext";

export type ProjectCategory = "products" | "ai-research" | "applied";

export interface LocalizedText {
  en: string;
  tr: string;
}

export interface MediaAsset {
  src: string;
  alt: LocalizedText;
  caption?: LocalizedText;
  width: number;
  height: number;
}

export interface ProjectLink {
  label: LocalizedText;
  href: string;
  external?: boolean;
}

export interface CaseSection {
  title: LocalizedText;
  body: LocalizedText;
  bullets?: LocalizedText[];
}

export interface ProjectItem {
  slug: string;
  name: string;
  category: ProjectCategory;
  featuredRank?: number;
  domain: LocalizedText;
  status: LocalizedText;
  year: string;
  role: LocalizedText;
  stack: string[];
  tagline: LocalizedText;
  summary: LocalizedText;
  accentBg?: string;
  accentText?: string;
  heroMedia?: MediaAsset;
  gallery?: MediaAsset[];
  highlights?: {
    label: LocalizedText;
    value: string;
  }[];
  sections: CaseSection[];
  limitations?: LocalizedText[];
  links: ProjectLink[];
}

export const siteText = {
  brand: "Buğra Görmüş",
  role: {
    en: "Software Engineer & Independent Product Builder",
    tr: "Yazılım Mühendisi ve Bağımsız Ürün Geliştiricisi",
  },
  nav: {
    work: { en: "Work", tr: "Projeler" },
    about: { en: "About", tr: "Hakkımda" },
    contact: { en: "Contact", tr: "İletişim" },
  },
  hero: {
    headlineLine1: {
      en: "Software engineer.",
      tr: "Yazılım mühendisi.",
    },
    headlineLine2: {
      en: "Independent product builder.",
      tr: "Bağımsız ürün geliştiricisi.",
    },
    subcopy: {
      en: "I build native applications, local AI systems and software that solves practical problems. Currently pursuing an MSc in Artificial Intelligence at USI, Switzerland.",
      tr: "Yerel uygulamalar, cihaz içi yapay zekâ sistemleri ve gerçek sorunları çözen yazılımlar geliştiriyorum. İsviçre’de USI’da Yapay Zekâ yüksek lisansı yapıyorum.",
    },
    selectedWork: { en: "Explore my work", tr: "Projeleri incele" },
    resume: { en: "Résumé", tr: "Özgeçmiş" },
    contact: { en: "Contact", tr: "İletişim" },
  },
  home: {
    selectedTitle: { en: "Selected work", tr: "Seçili projeler" },
    moreTitle: { en: "Additional independent products", tr: "Diğer bağımsız ürünler" },
    allWorkLink: { en: "View all work", tr: "Tüm projeler" },
    experienceTitle: { en: "Experience & education", tr: "Deneyim ve eğitim" },
    introTitle: { en: "About", tr: "Kısaca" },
    introBody: {
      en: "I’m interested in taking technically challenging ideas beyond the prototype stage and turning them into usable software—across local AI infrastructure, computer vision, native desktop/mobile apps, and data systems.",
      tr: "Teknik olarak zorlu fikirleri prototip aşamasının ötesine taşıyıp kullanılabilir yazılımlara dönüştürmeye odaklanıyorum: yerel yapay zekâ altyapısı, bilgisayarlı görü, masaüstü/mobil uygulamalar ve veri sistemleri.",
    },
    moreAbout: { en: "More about me", tr: "Hakkımda daha fazlası" },
    contactTitle: {
      en: "Let’s talk.",
      tr: "Konuşalım.",
    },
    contactBody: {
      en: "I’m open to conversations about software engineering roles, applied AI projects, and product collaborations.",
      tr: "Yazılım mühendisliği pozisyonları, uygulamalı yapay zekâ projeleri ve ürün iş birlikleri için konuşmaya açığım.",
    },
    caseStudyLink: { en: "View case study", tr: "Detayları gör" },
  },
  workPage: {
    title: { en: "Work", tr: "Projeler" },
    subtitle: {
      en: "Independent products, local AI systems, computer vision research, and applied engineering.",
      tr: "Bağımsız ürünler, yerel yapay zekâ sistemleri, bilgisayarlı görü araştırmaları ve uygulamalı mühendislik.",
    },
    filters: {
      all: { en: "All", tr: "Tümü" },
      products: { en: "Products", tr: "Ürünler" },
      "ai-research": { en: "AI & Research", tr: "Yapay Zekâ ve Araştırma" },
      applied: { en: "Applied Engineering", tr: "Uygulamalı Mühendislik" },
    } as Record<"all" | ProjectCategory, LocalizedText>,
    archiveTitle: { en: "Archive & experiments", tr: "Arşiv ve deneyler" },
  },
  caseStudy: {
    back: { en: "All work", tr: "Tüm projeler" },
    role: { en: "Role", tr: "Rol" },
    status: { en: "Status", tr: "Durum" },
    year: { en: "Year", tr: "Yıl" },
    stack: { en: "Technologies", tr: "Teknolojiler" },
    onThisPage: { en: "Contents", tr: "İçindekiler" },
    limits: { en: "Current limitations", tr: "Mevcut sınırlılıklar" },
    next: { en: "Next project", tr: "Sıradaki proje" },
    links: { en: "Links", tr: "Bağlantılar" },
  },
  about: {
    title: { en: "About", tr: "Hakkımda" },
    lead: {
      en: "I’m Buğra, a software engineer and independent developer with a background in software engineering and artificial intelligence.",
      tr: "Ben Buğra. Yazılım mühendisliği ve yapay zekâ geçmişine sahip bir yazılım mühendisi ve bağımsız geliştiriciyim.",
    },
    paragraphs: {
      en: [
        "I’m particularly interested in taking technically challenging ideas beyond the prototype stage and turning them into usable software. My work ranges from local AI infrastructure and computer vision research to native desktop applications and consumer mobile products.",
        "Alongside my independent projects, I’ve worked on industrial software, production tracking, financial reporting and data systems.",
        "I’m currently pursuing an MSc in Artificial Intelligence at Università della Svizzera italiana in Switzerland.",
      ],
      tr: [
        "Teknik açıdan zorlu fikirleri prototip aşamasının ötesine taşıyıp kullanılabilir yazılımlara dönüştürmekle ilgileniyorum. Çalışmalarım yerel yapay zekâ altyapısı ve bilgisayarlı görü araştırmalarından yerel masaüstü uygulamalarına ve mobil ürünlere uzanıyor.",
        "Bağımsız projelerimin yanında endüstriyel yazılım, üretim takibi, finansal raporlama ve veri sistemleri üzerinde çalıştım.",
        "Şu anda İsviçre’de Università della Svizzera italiana’da Yapay Zekâ yüksek lisansı yapıyorum.",
      ],
    },
    experienceTitle: { en: "Experience", tr: "Deneyim" },
    educationTitle: { en: "Education", tr: "Eğitim" },
    skillsTitle: { en: "Technical expertise", tr: "Teknik yetkinlikler" },
  },
  contact: {
    title: { en: "Let’s talk.", tr: "Konuşalım." },
    lead: {
      en: "I’m open to conversations about software engineering roles, applied AI projects, and product collaborations.",
      tr: "Yazılım mühendisliği pozisyonları, uygulamalı yapay zekâ projeleri ve ürün iş birlikleri için konuşmaya açığım.",
    },
    email: { en: "Email", tr: "E-posta" },
    copy: { en: "Copy email", tr: "E-postayı kopyala" },
    copied: { en: "Email copied", tr: "E-posta kopyalandı" },
    resume: { en: "Résumé (PDF)", tr: "Özgeçmiş (PDF)" },
  },
  footer: {
    resume: { en: "Résumé", tr: "Özgeçmiş" },
  },
};

export const linksMeta = {
  email: "bugra.gormus@hotmail.com",
  github: "https://github.com/bugragormus",
  linkedin: "https://linkedin.com/in/bugragormus",
  resume: "/Bugra_Gormus_CV.pdf",
};

export const experienceItems = [
  {
    period: "2025",
    range: { en: "Feb 2025 – Sep 2025", tr: "Şub 2025 – Eyl 2025" },
    company: "Kale Group",
    role: {
      en: "Data Scientist & Software Developer",
      tr: "Veri Bilimci ve Yazılım Geliştirici",
    },
    detail: {
      en: "Production tracking, SQL financial reporting workflows, and statistical forecasting tooling on the factory network.",
      tr: "Fabrika ağında üretim takip, SQL tabanlı finansal raporlama akışları ve istatistiksel tahminleme araçları.",
    },
  },
  {
    period: "2023",
    range: { en: "Jul 2023 – Sep 2023", tr: "Tem 2023 – Eyl 2023" },
    company: "Türkiye Vakıflar Bankası T.A.O.",
    role: {
      en: "Software Developer Intern",
      tr: "Yazılım Geliştirme Stajyeri",
    },
    detail: {
      en: "Built FabrieBank, a layered C# (.NET) and PostgreSQL banking application across API, admin, BLL, and DAL layers.",
      tr: "API, yönetim, iş mantığı ve veri erişim katmanlarını ayıran C# (.NET) ve PostgreSQL tabanlı FabrieBank uygulamasını geliştirdim.",
    },
  },
];

export const educationItems = [
  {
    range: {
      en: "Sep 2025 – Dec 2026 (Expected)",
      tr: "Eyl 2025 – Ara 2026 (Beklenen)",
    },
    school: "USI · Università della Svizzera italiana",
    degree: {
      en: "MSc in Artificial Intelligence",
      tr: "Yapay Zekâ Yüksek Lisansı",
    },
    detail: {
      en: "Lugano, Switzerland · YLSY scholar",
      tr: "Lugano, İsviçre · YLSY bursiyeri",
    },
  },
  {
    range: { en: "2020 – 2024", tr: "2020 – 2024" },
    school: "Kırklareli University",
    degree: {
      en: "BSc in Software Engineering",
      tr: "Yazılım Mühendisliği Lisansı",
    },
    detail: {
      en: "GPA 3.34 / 4.00 · Thesis: RetinalVision-XAI",
      tr: "Ortalama 3,34 / 4,00 · Tez: RetinalVision-XAI",
    },
  },
];

export const focusAreas = [
  {
    title: { en: "Applied AI infrastructure", tr: "Uygulamalı yapay zekâ altyapısı" },
    desc: {
      en: "Local multi-model orchestration on Apple Silicon (MLX, mflux, llama.cpp), memory guardrails, license gating, and repeatable benchmarks.",
      tr: "Apple Silicon üzerinde yerel çoklu model orkestrasyonu (MLX, mflux, llama.cpp), bellek sınırları, lisans kontrolü ve tekrarlanabilir ölçümler.",
    },
  },
  {
    title: { en: "Native desktop & mobile apps", tr: "Yerel masaüstü ve mobil uygulamalar" },
    desc: {
      en: "SwiftUI macOS apps, AVKit playback, Sparkle distribution, Tauri/Remotion tooling, Kotlin Android, and Expo/React Native.",
      tr: "SwiftUI macOS uygulamaları, AVKit oynatma, Sparkle dağıtımı, Tauri/Remotion, Kotlin Android ve Expo/React Native.",
    },
  },
  {
    title: { en: "Computer vision & data systems", tr: "Bilgisayarlı görü ve veri sistemleri" },
    desc: {
      en: "Video timeline alignment, audio fingerprinting, Grad-CAM interpretability, SQL/ETL pipelines, and offline-first web software.",
      tr: "Video zaman çizelgesi eşleştirme, ses parmak izi, Grad-CAM yorumlanabilirliği, SQL/ETL hatları ve çevrimdışı web yazılımları.",
    },
  },
];

export const skillGroups = [
  {
    category: { en: "Programming languages", tr: "Programlama dilleri" },
    items: "Python · Swift · TypeScript · JavaScript · C# · Kotlin · SQL",
  },
  {
    category: { en: "AI & machine learning", tr: "Yapay zekâ ve makine öğrenmesi" },
    items: "MLX · mflux · TensorFlow · Keras · OpenCV · scikit-learn · llama.cpp",
  },
  {
    category: { en: "Desktop development", tr: "Masaüstü geliştirme" },
    items: "SwiftUI · AVKit · Sparkle 2 · Tauri · Remotion",
  },
  {
    category: { en: "Mobile development", tr: "Mobil geliştirme" },
    items: "SwiftUI (iOS) · React Native · Expo · Kotlin (Android)",
  },
  {
    category: { en: "Web & backend", tr: "Web ve backend" },
    items: "Next.js · React · FastAPI · .NET",
  },
  {
    category: { en: "Databases & data systems", tr: "Veri tabanları ve veri sistemleri" },
    items: "PostgreSQL · SQLite · Supabase · IndexedDB · SQL reporting",
  },
  {
    category: { en: "Engineering practices", tr: "Mühendislik pratikleri" },
    items: "Git · Docker · Automated testing · Benchmarking · System architecture · Software distribution",
  },
];

export const projectsData: ProjectItem[] = [
  {
    slug: "mygent",
    name: "MyGent",
    category: "products",
    featuredRank: 1,
    domain: { en: "Local AI Studio · macOS", tr: "Yerel Yapay Zekâ Stüdyosu · macOS" },
    status: { en: "v1.0.0-rc2 · Public source", tr: "v1.0.0-rc2 · Açık kaynak" },
    year: "2026",
    role: {
      en: "Architecture, Python backend, native SwiftUI app & benchmarking",
      tr: "Mimari, Python backend, yerel SwiftUI uygulaması ve ölçümleme",
    },
    stack: ["Swift 6", "SwiftUI", "FastAPI", "SQLite WAL", "MLX", "mflux", "llama.cpp", "mlx-audio"],
    tagline: {
      en: "MyGent brings image generation, language models, visual reasoning and speech synthesis into a single native macOS workspace. Built for Apple Silicon, it coordinates local AI models under strict memory constraints without relying on cloud inference for its core workflows.",
      tr: "MyGent; görüntü üretimi, dil modelleri, görsel değerlendirme ve ses sentezini tek bir yerel macOS çalışma alanında birleştirir. Apple Silicon için tasarlanmış olup çekirdek akışlarda bulut çıkarımına bağlı kalmadan yerel modelleri sıkı bellek sınırları altında koordine eder.",
    },
    summary: {
      en: "MyGent turns local generative and evaluation models into a reliable desktop workflow—with global resource locking, a pure SwiftUI Canvas DAG editor, commercial export gating, and reproducible soak tests.",
      tr: "MyGent; yerel üretken ve değerlendirme modellerini global kaynak kilitleme, saf SwiftUI Canvas iş akışı editörü, ticari dışa aktarım kontrolü ve tekrarlanabilir testlerle güvenilir bir masaüstü aracına dönüştürür.",
    },
    heroMedia: {
      src: "/work/mygent/ui-overview-en.webp",
      alt: {
        en: "MyGent native macOS application Overview workspace showing connected local backend, free memory, and worker modes",
        tr: "MyGent yerel macOS uygulamasının bağlı backend, boş bellek ve worker modlarını gösteren Genel Bakış ekranı",
      },
      caption: {
        en: "MyGent native macOS client (SwiftUI) — Overview & Agent Studio.",
        tr: "MyGent yerel macOS istemcisi (SwiftUI) — Genel Bakış ve Ajan Stüdyosu.",
      },
      width: 1500,
      height: 1138,
    },
    gallery: [
      {
        src: "/work/mygent/ui-overview-en.webp",
        alt: { en: "MyGent macOS Overview workspace", tr: "MyGent macOS Genel Bakış ekranı" },
        caption: { en: "Overview workspace (macOS)", tr: "Genel Bakış (macOS)" },
        width: 1500,
        height: 1138,
      },
      {
        src: "/work/mygent/ui-agents.webp",
        alt: { en: "MyGent Agent Studio with 12 configurable templates", tr: "12 şablonlu MyGent Ajan Stüdyosu" },
        caption: { en: "Agent Studio · 12 templates", tr: "Ajan Stüdyosu · 12 şablon" },
        width: 1600,
        height: 1045,
      },
      {
        src: "/work/mygent/s2-outdoor.webp",
        alt: { en: "Single-reference outdoor jacket generation", tr: "Tek referanslı dış mekân ceket üretimi" },
        caption: { en: "Local output · outdoor scene", tr: "Yerel çıktı · dış mekân" },
        width: 512,
        height: 512,
      },
      {
        src: "/work/mygent/s8-mug.webp",
        alt: { en: "Product mug hybrid generation", tr: "Ürün fincanı hibrit üretimi" },
        caption: { en: "Local output · product shot", tr: "Yerel çıktı · ürün çekimi" },
        width: 512,
        height: 512,
      },
    ],
    highlights: [
      { label: { en: "Local models validated", tr: "Doğrulanmış yerel model" }, value: "9" },
      { label: { en: "Workspaces", tr: "Çalışma alanı" }, value: "16" },
      { label: { en: "Automated tests", tr: "Otomatik testler" }, value: "86 Py · 5 Swift" },
      { label: { en: "30-min mixed soak", tr: "30 dk karma test" }, value: "35 / 35" },
    ],
    sections: [
      {
        title: { en: "The problem", tr: "Problem" },
        body: {
          en: "Running image generation, LLM planning, vision review, upscaling, and speech synthesis together on one laptop breaks quickly when models compete for unified memory or fail silently.",
          tr: "Görüntü üretimi, dil modeli planlaması, görsel değerlendirme, büyütme ve ses sentezini tek bir dizüstü bilgisayarda aynı anda çalıştırmak, modeller bellek için çakıştığında veya sessizce hata verdiğinde hızla bozulur.",
        },
      },
      {
        title: { en: "Product & architecture", tr: "Ürün ve mimari" },
        body: {
          en: "A native Swift 6 / SwiftUI macOS client with 16 workspaces (Primary Creative flow + Advanced Studios) and a pure Canvas visual DAG editor auto-starts its loopback (127.0.0.1) FastAPI + SQLite WAL (v11) backend. Every heavy MLX, mflux, llama.cpp, and mlx-audio subprocess executes under one global lock with constant-time auth, SHA-256 checksums, and real kill-based cancellation.",
          tr: "16 çalışma alanı (ana Yaratıcı akış + Gelişmiş Stüdyolar) ve saf SwiftUI Canvas iş akışı editörüne sahip yerel Swift 6 uygulaması, 127.0.0.1 loopback üzerinden FastAPI + SQLite WAL (v11) backend’ini otomatik başlatır. Tüm ağır MLX, mflux, llama.cpp ve mlx-audio alt süreçleri tek bir global kilit, sabit zamanlı doğrulama, SHA-256 kontrolü ve gerçek süreç iptali altında çalışır.",
        },
        bullets: [
          { en: "Image & edit: Z-Image Turbo Q4, FLUX.2 Klein 4B Q4, SeedVR2 3B upscaler", tr: "Görüntü ve düzenleme: Z-Image Turbo Q4, FLUX.2 Klein 4B Q4, SeedVR2 3B" },
          { en: "Reasoning & quality: Qwen3-4B (84.03 tok/s), Qwen3-8B, Qwen2.5-VL-7B, PhotoAgent-7B GGUF", tr: "Planlama ve kalite: Qwen3-4B (84,03 tok/sn), Qwen3-8B, Qwen2.5-VL-7B, PhotoAgent-7B GGUF" },
          { en: "Speech & video: Kokoro-82M (EN), Chatterbox MTL v3 (TR/EN, custom ref WAV voice binding), and static LGPL v2.1+ FFmpeg 7.1.1 VideoToolbox assembly", tr: "Ses ve video: Kokoro-82M (EN), Chatterbox MTL v3 (TR/EN, özel referans WAV ses bağlama) ve statik LGPL v2.1+ FFmpeg 7.1.1 VideoToolbox kurgu" },
          { en: "Product & Campaign Studio: locked product references, up to 15-angle character reference sets (portrait, waist-up, full-body), 4-step guided campaign wizard, pre-generation editable storyboard, and 2× supersampled jitter-free Ken Burns video export", tr: "Ürün ve Kampanya Stüdyosu: kilitli ürün referansları, 15 açıya kadar karakter referans seti (portre, bel üstü, tam boy), 4 adımlı rehberli kampanya sihirbazı, üretim öncesi düzenlenebilir storyboard ve 2× supersampled titreşimsiz Ken Burns video çıktısı" },
        ],
      },
      {
        title: { en: "LoRA training smoke test vs. longer run", tr: "LoRA kısa eğitim testi ve uzun deneme" },
        body: {
          en: "To evaluate on-device character customization accurately, MyGent separates two distinct experiments:",
          tr: "Cihaz içi karakter özelleştirmeyi dürüstçe değerlendirmek için iki ayrı deney ayrıştırıldı:",
        },
        bullets: [
          {
            en: "16-step FLUX.2 Klein rank-4 smoke test (PASS): Completed offline in 115.32 s, producing a SHA-256-verified 0.94 MiB adapter (architecture_validated) and running in the 4-way comparison (prompt_only, single_ref, lora16, lora16+ref). Reference conditioning drove a much stronger visual shift (MAE 64.5) than the 16-step adapter alone (MAE 1.8).",
            tr: "16 adımlık FLUX.2 Klein rank-4 kısa testi (BAŞARILI): Çevrimdışı 115,32 sn’de tamamlandı; SHA-256 doğrulamalı 0,94 MiB adaptör üretildi ve 4’lü karşılaştırmada (prompt_only, single_ref, lora16, lora16+ref) sınandı. Referans koşullanma tek başına adaptöre göre çok daha güçlü etki verdi (MAE 64,5 vs 1,8).",
          },
          {
            en: "96-step training run (safely aborted): Stopped cleanly at step 11/96 when swap growth hit +4432 MB against a +4096 MB guardrail, leaving zero orphan processes.",
            tr: "96 adımlık eğitim denemesi (güvenli durdurma): Swap artışı +4096 MB sınırını (+4432 MB) aştığında adım 11/96’da sıfır artık süreçle durduruldu.",
          },
        ],
      },
      {
        title: { en: "Verified results", tr: "Doğrulanmış sonuçlar" },
        body: {
          en: "A 30-minute mixed-model soak test passed 35/35 runs with 7/7 mid-flight cancellations, -104 MB swap delta, and zero thermal warnings on Apple M4 Pro (24 GB). Unified 12-node EN and TR image-plus-voice campaigns ran end to end and survived backend restarts.",
          tr: "Apple M4 Pro (24 GB) üzerinde 30 dakikalık karma model testi 35/35 başarı, 7/7 çalışma anı iptali, -104 MB swap farkı ve sıfır termal uyarıyla geçti. 12 düğümlü EN ve TR görüntü+ses kampanyaları uçtan uca tamamlandı ve backend yeniden başlatmasına dayandı.",
        },
      },
    ],
    limitations: [
      { en: "The 16-step smoke test confirms technical feasibility, not production-quality identity LoRA training.", tr: "16 adımlık kısa test teknik uygulanabilirliği gösterir; üretime hazır karakter LoRA kalitesi anlamına gelmez." },
      { en: "Standalone v1.0.0-rc2 DMG includes a guided first-launch bootstrapper (isolated Python, MLX, mflux, audio-env, and static LGPL FFmpeg — no Homebrew required), but the app bundle is ad-hoc signed rather than Developer-ID notarized.", tr: "Bağımsız v1.0.0-rc2 DMG paketi rehberli ilk açılış kurulum sihirbazıyla (yalıtılmış Python, MLX, mflux, audio-env ve statik LGPL FFmpeg — Homebrew gerekmez) gelir; ancak paket Developer-ID noter onaylı değil, ad-hoc imzalıdır." },
      { en: "Local video generation remains deferred after hardware feasibility research.", tr: "Yerel video üretimi donanım fizibilite araştırması sonrası ertelendi." },
    ],
    links: [
      { label: { en: "Download v1.0.0-rc2 (DMG)", tr: "v1.0.0-rc2 İndir (DMG)" }, href: "https://github.com/bugragormus/mygent/releases/tag/v1.0.0-rc2", external: true },
      { label: { en: "View source on GitHub", tr: "GitHub’da incele" }, href: "https://github.com/bugragormus/mygent", external: true },
    ],
  },
  {
    slug: "taketrace",
    name: "TakeTrace",
    category: "products",
    featuredRank: 2,
    domain: { en: "Video Conform · macOS", tr: "Video Eşleştirme · macOS" },
    status: { en: "v1.0.0 · Notarized macOS app", tr: "v1.0.0 · Notarizasyonlu macOS" },
    year: "2026",
    role: { en: "Algorithm design, Python engine & macOS app", tr: "Algoritma tasarımı, Python motoru ve macOS uygulaması" },
    stack: ["Python", "NumPy", "FFmpeg", "VideoToolbox", "SwiftUI", "FCP7 XML", "FCPXML v1.10", "CMX 3600 EDL", "CryptoKit (Ed25519)"],
    tagline: {
      en: "Reconstructs a lost editing timeline locally from an exported film and raw camera files.",
      tr: "Dışa aktarılmış film ve ham kamera dosyalarından kayıp kurgu zaman çizelgesini yerelde yeniden kurar.",
    },
    summary: {
      en: "When project files go missing, TakeTrace matches visual and audio fingerprints offline and exports FCP7 XML, FCPXML v1.10, CMX 3600 EDL, and CSV timelines—shipping as an Apple-notarized macOS app with bundled Python and FFmpeg.",
      tr: "Proje dosyası kaybolduğunda TakeTrace görüntü ve ses parmak izlerini çevrimdışı eşleştirerek FCP7 XML, FCPXML v1.10, CMX 3600 EDL ve CSV zaman çizelgeleri üretir; yerleşik Python ve FFmpeg içeren Apple notarizasyonlu macOS uygulaması olarak dağıtılır.",
    },
    heroMedia: {
      src: "/work/taketrace/poster-en.jpg",
      alt: {
        en: "TakeTrace macOS app matching finished video cuts back to original camera files",
        tr: "Bitmiş video kesimlerini orijinal kamera dosyalarıyla eşleştiren TakeTrace macOS uygulaması",
      },
      caption: {
        en: "TakeTrace v1.0.0 running locally on macOS.",
        tr: "macOS üzerinde yerelde çalışan TakeTrace v1.0.0.",
      },
      width: 1280,
      height: 720,
    },
    gallery: [
      {
        src: "/work/taketrace/frames.webp",
        alt: {
          en: "Sample frame contact sheet used in the interactive web demo",
          tr: "Etkileşimli web demosunda kullanılan örnek kare dizisi",
        },
        caption: {
          en: "Interactive Dolomites demo frames (browser-only, no uploads).",
          tr: "Etkileşimli Dolomitler demo kareleri (yalnızca tarayıcıda, yükleme yok).",
        },
        width: 1200,
        height: 675,
      },
    ],
    highlights: [
      { label: { en: "Verified NLEs", tr: "Doğrulanan NLE" }, value: "Resolve · Premiere · FCP" },
      { label: { en: "Frame rates", tr: "Kare hızları" }, value: "9 CFR (incl. 48 fps)" },
      { label: { en: "Export formats", tr: "Çıktı formatları" }, value: "XML · FCPXML · EDL · CSV" },
      { label: { en: "Distribution", tr: "Dağıtım" }, value: "Notarized · 100% local" },
    ],
    sections: [
      {
        title: { en: "The problem", tr: "Problem" },
        body: {
          en: "Losing an NLE project file forces editors to scrub through raw camera cards by hand to recreate a cut. Uploading client footage to a cloud service is slow and frequently restricted.",
          tr: "Kurgu proje dosyasının kaybolması, editörleri ham kamera kayıtlarını elle taramaya zorlar. Müşteri görüntülerini buluta yüklemek hem yavaş hem de çoğu zaman yasaktır.",
        },
      },
      {
        title: { en: "How it works", tr: "Nasıl çalışır?" },
        body: {
          en: "TakeTrace combines parallel FFmpeg/VideoToolbox decoding, 16-band log-frequency audio fingerprinting (with silent-track fallback), chunked dynamic programming with bit-packed backpointers, and 64×36 gradient verification. It handles mixed-FPS conform via exact rational mapping, 90°/270° displaymatrix rotation, locked-off shot micro-gap coalescing, and Stage-2 constant speed-change detection (slow-mo, speed-up, reverse). The native SwiftUI app adds side-by-side/wipe review, manual confirm, frame slip, persistent recent sessions, bundled Python + FFmpeg, and offline Ed25519 licensing via CryptoKit.",
          tr: "TakeTrace; paralel FFmpeg/VideoToolbox çözümleme, 16 bantlı log-frekans ses parmak izi (sessiz kanal korumalı), bit-paketli geri izlemeli parçalı dinamik programlama ve 64×36 gradyan doğrulamasını birleştirir. Tam kesirli oranla karışık FPS conform, 90°/270° displaymatrix döndürme, sabit kamera mikro-boşluk birleştirme ve sabit hız değişimi (slow-mo, speed-up, reverse) tespitini destekler. Yerel SwiftUI uygulaması; yan yana/perde karşılaştırma, elle onay, kare kaydırma, kalıcı son oturumlar, gömülü Python + FFmpeg ve CryptoKit tabanlı çevrimdışı Ed25519 lisanslama sunar.",
        },
      },
      {
        title: { en: "Verified results", tr: "Doğrulanmış sonuçlar" },
        body: {
          en: "Timeline exports are verified in DaVinci Resolve 21 (FCP7 XML + CMX 3600 EDL), Adobe Premiere Pro (FCP7 XML), and Final Cut Pro (FCPXML v1.10 with rational frameDuration, gaps, and timeMap). On real footage, mixed-FPS ProRes testing (23.976–60 fps including 48 fps) scanned 16/16 clips with 5/5 frame-exact matches in 11s, and micro-gap coalescing reduced a locked-off interview cut from 23 fragments to 6 clean cuts. Released as a Developer ID signed, Apple-notarized 27.4 MB arm64 DMG (macOS 14+, Gatekeeper accepted).",
          tr: "Zaman çizelgesi çıktıları DaVinci Resolve 21 (FCP7 XML + CMX 3600 EDL), Adobe Premiere Pro (FCP7 XML) ve Final Cut Pro (rasyonel frameDuration, boşluk ve timeMap destekli FCPXML v1.10) üzerinde doğrulandı. Gerçek çekim testinde karışık FPS ProRes klasörü (48 fps dahil 23.976–60 fps) 16/16 klip taranıp 11 sn’de 5/5 kare-hassas eşleşti; mikro-boşluk birleştirme ise sabit kameralı röportaj kurgusunu 23 parçadan 6 temiz kesime indirdi. Developer ID imzalı ve Apple notarizasyonlu 27.4 MB arm64 DMG (macOS 14+, Gatekeeper onaylı) olarak yayımlandı.",
        },
      },
    ],
    limitations: [
      {
        en: "Constant speed changes (slow-mo, speed-up, reverse) are detected and flagged for Review; variable speed ramps, heavy masks/transitions, and VFR recordings are not reconstructed automatically.",
        tr: "Sabit hız değişimleri (slow-mo, hızlandırma, ters oynatma) tespit edilip Kontrol olarak işaretlenir; değişken hız rampaları, ağır maske/geçiş efektleri ve VFR kayıtlar otomatik yeniden kurulmaz.",
      },
      {
        en: "Produces editable timelines linked to camera originals (XML, FCPXML, EDL, CSV); original .drp/.prproj project files, titles, grades, and audio mixes are not recovered.",
        tr: "Orijinal çekimlere bağlı düzenlenebilir zaman çizelgeleri (XML, FCPXML, EDL, CSV) üretir; özgün .drp/.prproj proje dosyaları, yazılar, renk ayarları ve ses miksi geri getirilmez.",
      },
    ],
    links: [
      { label: { en: "Visit TakeTrace", tr: "TakeTrace’i aç" }, href: "https://taketrace.bugragormus.dev", external: true },
      { label: { en: "Download v1.0.0 DMG", tr: "v1.0.0 DMG indir" }, href: "https://taketrace.bugragormus.dev/#/en/download/", external: true },
    ],
  },
  {
    slug: "oncue",
    name: "OnCue",
    category: "products",
    featuredRank: 3,
    domain: {
      en: "Media Player · macOS, iOS, iPadOS, Android & TV",
      tr: "Medya Oynatıcı · macOS, iOS, iPadOS, Android ve TV",
    },
    status: {
      en: "App Store live · 15 macOS releases · Android ready",
      tr: "App Store yayında · 15 macOS sürümü · Android hazır",
    },
    year: "2026",
    role: {
      en: "Product design, Swift/SwiftUI (Apple) & Kotlin/Compose (Android & TV)",
      tr: "Ürün tasarımı, Swift/SwiftUI (Apple) ve Kotlin/Compose (Android ve TV)",
    },
    stack: [
      "Swift",
      "SwiftUI",
      "AVKit",
      "MPVKit",
      "FFmpeg",
      "Keychain",
      "Sparkle 2",
      "Kotlin",
      "Jetpack Compose",
      "Media3 ExoPlayer",
      "Android Keystore",
    ],
    tagline: {
      en: "A native cross-platform IPTV and media player across macOS, iOS, iPadOS, Android, and Android TV with Multi-View, EPG, DVR, and zero telemetry.",
      tr: "macOS, iOS, iPadOS, Android ve Android TV için Multi-View, EPG, DVR ve sıfır telemetri odaklı yerel medya ve IPTV oynatıcı.",
    },
    summary: {
      en: "Engineered natively without Electron bloat: dual AVKit + MPVKit playback, DVR recording, offline downloads, and Command Palette (⌘K) on Apple; Jetpack Compose, Media3 ExoPlayer, Android Keystore, Leanback D-Pad TV navigation, and ElevenLabs UI SFX on Android & Android TV.",
      tr: "Electron yükü olmadan tamamen yerel geliştirildi: Apple’da çift AVKit + MPVKit motoru, DVR kayıt, çevrimdışı indirme ve Komut Paleti (⌘K); Android ve Android TV’de Jetpack Compose, Media3 ExoPlayer, Android Keystore, Leanback D-Pad kumanda ve ElevenLabs UI ses efektleri.",
    },
    heroMedia: {
      src: "/work/oncue/mac-multiview.webp",
      alt: {
        en: "OnCue native macOS Multi-View 4-screen playback interface",
        tr: "OnCue yerel macOS 4 ekranlı Multi-View oynatma arayüzü",
      },
      caption: {
        en: "OnCue for macOS — 4-screen Multi-View playback.",
        tr: "OnCue macOS — 4 ekranlı Multi-View oynatma.",
      },
      width: 1500,
      height: 1061,
    },
    gallery: [
      {
        src: "/work/oncue/mac-home.webp",
        alt: { en: "OnCue macOS native home interface", tr: "OnCue macOS yerel ana ekran arayüzü" },
        caption: { en: "macOS home screen (SwiftUI)", tr: "macOS ana ekran (SwiftUI)" },
        width: 1504,
        height: 1042,
      },
      {
        src: "/work/oncue/mac-multiview.webp",
        alt: { en: "OnCue macOS 4-screen Multi-View", tr: "OnCue macOS 4 ekranlı Multi-View" },
        caption: { en: "macOS Multi-View (2×2)", tr: "macOS Çoklu Ekran (2×2)" },
        width: 1500,
        height: 1061,
      },
      {
        src: "/work/oncue/ipad-home.webp",
        alt: { en: "OnCue iPadOS Pro 13-inch interface", tr: "OnCue iPadOS Pro 13 inç arayüzü" },
        caption: { en: "iPadOS (App Store live)", tr: "iPadOS (App Store yayında)" },
        width: 1200,
        height: 1600,
      },
      {
        src: "/work/oncue/ios-home.webp",
        alt: { en: "OnCue iPhone iOS interface", tr: "OnCue iPhone iOS arayüzü" },
        caption: { en: "iOS (App Store live)", tr: "iOS (App Store yayında)" },
        width: 720,
        height: 1560,
      },
      {
        src: "/work/oncue/tablet-multiview.png",
        alt: { en: "OnCue Android tablet Multi-View", tr: "OnCue Android tablet Çoklu Ekran" },
        caption: { en: "Android tablet Multi-View", tr: "Android tablet Çoklu Ekran" },
        width: 1280,
        height: 800,
      },
      {
        src: "/work/oncue/tv-home.webp",
        alt: { en: "OnCue Android TV / Google TV Leanback interface", tr: "OnCue Android TV / Google TV Leanback arayüzü" },
        caption: { en: "Android TV / Google TV (D-Pad)", tr: "Android TV / Google TV (D-Pad)" },
        width: 1280,
        height: 720,
      },
    ],
    highlights: [
      { label: { en: "macOS releases", tr: "macOS sürümleri" }, value: "15" },
      { label: { en: "Platforms", tr: "Platformlar" }, value: "5" },
      { label: { en: "Languages", tr: "Dil desteği" }, value: "7 Apple / 4 Android" },
      { label: { en: "Distribution", tr: "Dağıtım" }, value: "App Store · Sparkle 2" },
    ],
    sections: [
      {
        title: { en: "Product experience", tr: "Ürün deneyimi" },
        body: {
          en: "OnCue pairs a quiet dark cinema interface with profiles, Kids Mode, 4-digit parental PIN locks, interactive EPG guides, Multi-View split-screen playback (1× / 2× / 4×), and a built-in Demo Mode so viewers can try every flow before connecting their own Xtream Codes or M3U/M3U8 source. Apple ships with 7 active languages (TR, EN, DE, FR, ES, IT, ZH) and Android/TV with 4 (TR, EN, DE, FR).",
          tr: "OnCue; sakin koyu sinema arayüzünü profiller, Çocuk Modu, 4 haneli ebeveyn PIN kilidi, etkileşimli EPG rehberi, çoklu ekran (1× / 2× / 4×) ve hesap girmeden tüm akışları denemeye imkân veren Demo Moduyla birleştirir. Apple’da 7 (TR, EN, DE, FR, ES, IT, ZH), Android/TV’de 4 aktif dil (TR, EN, DE, FR) sunulur.",
        },
      },
      {
        title: { en: "Apple stack (macOS · iOS · iPadOS)", tr: "Apple mimarisi (macOS · iOS · iPadOS)" },
        body: {
          en: "Built in Swift & SwiftUI with dual AVKit + MPVKit playback (VideoToolbox hardware decoding), FFmpeg-backed DVR live recording, offline downloads, Command Palette (⌘K), trailer previews, channel reordering, and external player handoff. Credentials live in Apple Keychain. macOS ships as Universal 2 with Ed25519-signed Sparkle 2 updates (latest v1.0.5); iOS & iPadOS are live on the App Store.",
          tr: "Swift ve SwiftUI ile çift AVKit + MPVKit oynatma motoru (VideoToolbox donanım çözümleme), FFmpeg destekli DVR canlı yayın kaydı, çevrimdışı indirmeler, Komut Paleti (⌘K), fragman önizleme, kanal sıralama ve harici oynatıcı aktarımı içerir. Kimlik bilgileri Apple Keychain’de saklanır. macOS, Ed25519 imzalı Sparkle 2 güncellemeleriyle Universal 2 (v1.0.5) olarak; iOS ve iPadOS ise App Store’da yayındadır.",
        },
      },
      {
        title: { en: "Android & Android TV stack", tr: "Android ve Android TV mimarisi" },
        body: {
          en: "Written in Kotlin with Jetpack Compose and Media3 ExoPlayer (automatic fallback URL retry, track/speed/aspect controls, PiP, resume, auto next episode). Hardened with Android Keystore (EncryptedSharedPreferences), fail-closed storage, bounded M3U parsing, and 5-attempt / 30s PIN lockout. Includes a dedicated Leanback D-Pad TV UI and lightweight SoundPool UI sound effects generated with ElevenLabs.",
          tr: "Kotlin, Jetpack Compose ve Media3 ExoPlayer (otomatik yedek URL denemesi, ses/altyazı/hız/oran seçimi, PiP, kaldığın yerden devam, otomatik sonraki bölüm) ile geliştirildi. Android Keystore (EncryptedSharedPreferences), fail-closed depolama, sınırlı M3U ayrıştırıcı ve 5 denemede 30 sn PIN kilidiyle güçlendirildi. Özel Leanback D-Pad TV arayüzü ve ElevenLabs ile üretilmiş SoundPool UI ses efektleri içerir.",
        },
      },
    ],
    limitations: [
      { en: "Playback performance is described as hardware-accelerated rather than claiming an unbenchmarked 4K60 specification.", tr: "Ölçülmüş bir 4K60 raporu yayınlanmadığından oynatma donanım hızlandırmalı olarak ifade edilir." },
      { en: "Signed Android & Android TV release packages (.aab / .apk, v1.0.0) are built and emulator-verified; Google Play rollout is pending.", tr: "İmzalı Android ve Android TV release paketleri (.aab / .apk, v1.0.0) hazır ve emülatörde doğrulandı; Google Play yayını beklenmektedir." },
    ],
    links: [
      { label: { en: "Product website", tr: "Ürün sitesi" }, href: "https://oncue.bugragormus.dev/", external: true },
      { label: { en: "App Store (iOS & iPadOS)", tr: "App Store (iOS ve iPadOS)" }, href: "https://apps.apple.com/app/id6833105843", external: true },
      { label: { en: "macOS releases (v1.0.5)", tr: "macOS sürümleri (v1.0.5)" }, href: "https://github.com/bugragormus/OnCue-Releases", external: true },
    ],
  },
  {
    slug: "retinal-vision",
    name: "RetinalVision-XAI",
    category: "ai-research",
    featuredRank: 4,
    domain: { en: "Computer Vision · Thesis", tr: "Bilgisayarlı Görü · Tez" },
    status: { en: "Public research · Demo live", tr: "Açık araştırma · Canlı demo" },
    year: "2024",
    role: { en: "Undergraduate thesis author", tr: "Bitirme tezi yazarı" },
    stack: ["Python", "TensorFlow", "InceptionV3", "Grad-CAM", "Gradio"],
    tagline: {
      en: "Comparative benchmark of six architectures on 4,127 retinal fundus scans with Grad-CAM attention overlays.",
      tr: "4.127 retina fundus görüntüsünde altı mimarinin karşılaştırılması ve Grad-CAM dikkat haritaları.",
    },
    summary: {
      en: "Completed as a Software Engineering graduation thesis across four classes (Normal, Cataract, Glaucoma, Diabetic Retinopathy). InceptionV3 achieved 93.25% accuracy on the academic test set, paired with an interactive Gradio demo.",
      tr: "Dört sınıfı (Normal, Katarakt, Glokom, Diyabetik Retinopati) kapsayan Yazılım Mühendisliği bitirme tezi. InceptionV3 akademik test kümesinde %93,25 doğruluk elde etti ve Gradio arayüzüyle yayına alındı.",
    },
    heroMedia: {
      src: "/work/retinal/gradcam-live.webp",
      alt: {
        en: "RetinalVision-XAI Gradio interface showing diabetic retinopathy probabilities and Grad-CAM lesion heatmap",
        tr: "RetinalVision-XAI Gradio arayüzünde diyabetik retinopati olasılıkları ve Grad-CAM ısı haritası",
      },
      width: 1500,
      height: 940,
    },
    gallery: [
      { src: "/work/retinal/gradcam-live.webp", alt: { en: "Live Grad-CAM diagnosis interface", tr: "Canlı Grad-CAM arayüzü" }, caption: { en: "Live Grad-CAM heatmap overlay", tr: "Canlı Grad-CAM ısı haritası" }, width: 1500, height: 940 },
      { src: "/work/retinal/normal.jpg", alt: { en: "Normal fundus sample", tr: "Normal fundus örneği" }, caption: { en: "Dataset sample · Normal", tr: "Örnek · Normal" }, width: 512, height: 512 },
    ],
    highlights: [
      { label: { en: "Dataset size", tr: "Veri kümesi" }, value: "4,127 scans" },
      { label: { en: "InceptionV3 accuracy", tr: "InceptionV3 doğruluğu" }, value: "93.25%" },
      { label: { en: "Macro F1", tr: "Macro F1" }, value: "0.93" },
      { label: { en: "Architectures compared", tr: "Karşılaştırılan mimari" }, value: "6" },
    ],
    sections: [
      {
        title: { en: "Benchmark results", tr: "Ölçüm sonuçları" },
        body: {
          en: "Comparing transfer learning, hybrid kernel models, and classical baselines revealed clear accuracy gaps across the 4,127-image dataset: InceptionV3 (93.25%), ResNet50 + RBF-SVM (88.40%), Custom CNN (74.66%), ResNet50v2 + GBDT (72.10%), Decision Tree / Random Forest (68.50%), and Linear SVM (64.20%).",
          tr: "Transfer öğrenme, hibrit çekirdek ve klasik modellerin karşılaştırması belirgin farklar gösterdi: InceptionV3 (%93,25), ResNet50 + RBF-SVM (%88,40), Özel CNN (%74,66), ResNet50v2 + GBDT (%72,10), Decision Tree / Random Forest (%68,50) ve Linear SVM (%64,20).",
        },
      },
      {
        title: { en: "Interpretability with Grad-CAM", tr: "Grad-CAM ile yorumlanabilirlik" },
        body: {
          en: "Gradients are backpropagated to InceptionV3’s final convolutional layer (mixed10) to highlight retinal regions influencing each prediction inside the Gradio interface.",
          tr: "Gradyanlar InceptionV3’ün son evrişim katmanına (mixed10) geri yayılarak tahmini etkileyen retina bölgeleri Gradio arayüzünde vurgulanır.",
        },
      },
    ],
    limitations: [
      { en: "Academic research and benchmarking only—not FDA/CE certified or clinically validated.", tr: "Yalnızca akademik araştırmadır; FDA/CE onaylı veya klinik tanı amaçlı değildir." },
    ],
    links: [
      { label: { en: "Live Gradio Space", tr: "Canlı Gradio Space" }, href: "https://huggingface.co/spaces/bugragormus/retinal-vision-xai", external: true },
      { label: { en: "GitHub repository", tr: "GitHub reposu" }, href: "https://github.com/bugragormus/RetinalImagingML", external: true },
    ],
  },
  {
    slug: "moonticket",
    name: "Moon Ticket",
    category: "products",
    domain: { en: "iOS Audio App · SwiftUI", tr: "iOS Ses Uygulaması · SwiftUI" },
    status: { en: "Live on the App Store", tr: "App Store’da yayında" },
    year: "2026",
    role: { en: "Product design, audio pipeline (Studio), iOS app", tr: "Ürün tasarımı, ses üretim hattı (Studio), iOS uygulaması" },
    stack: ["Swift", "SwiftUI", "AVFoundation", "StoreKit 2", "iCloud", "Cloudflare R2", "Python", "FFmpeg"],
    tagline: {
      en: "Fall asleep somewhere else. Atmospheric bedtime audio journeys designed as ticketed nocturnal trips for iPhone.",
      tr: "Başka bir yerde uykuya dal. iPhone için biletli gece yolculukları olarak kurgulanan atmosferik sesli uyku deneyimi.",
    },
    summary: {
      en: "Live on the App Store for iPhone with 12 full journeys across 5 countries, 4 selectable narrator voices, 50 bespoke ambient atmospheres, Midnight Reset, and 24 gapless sleep loops—with no accounts, streaks, or ads.",
      tr: "iPhone için App Store’da yayında: 5 ülkede 12 tam bölüm, 4 seçilebilir anlatıcı sesi, 50 özel ortam atmosferi, Midnight Reset ve 24 kesintisiz uyku döngüsü — hesap, seri baskısı ve reklam olmadan.",
    },
    accentBg: "#100D13",
    accentText: "#F6E6CA",
    heroMedia: {
      src: "/work/moonticket/kyoto-train.webp",
      alt: { en: "MoonTicket Night Train to Kyoto artwork", tr: "MoonTicket Night Train to Kyoto sahne görseli" },
      width: 1200,
      height: 960,
    },
    gallery: [
      { src: "/work/moonticket/01-train.webp", alt: { en: "Moon Ticket Night Train 1968 iPhone screen", tr: "Moon Ticket 1968 Gece Treni iPhone ekranı" }, caption: { en: "Journey ticket view", tr: "Yolculuk bileti" }, width: 900, height: 1956 },
      { src: "/work/moonticket/02-countries.webp", alt: { en: "Moon Ticket five-country destination catalog", tr: "Moon Ticket 5 ülke destinasyon kataloğu" }, caption: { en: "Five countries", tr: "5 ülke kataloğu" }, width: 900, height: 1956 },
      { src: "/work/moonticket/03-voices.webp", alt: { en: "Moon Ticket narrator voice selection screen", tr: "Moon Ticket anlatıcı ses seçimi ekranı" }, caption: { en: "Four narrators", tr: "4 anlatıcı sesi" }, width: 900, height: 1956 },
      { src: "/work/moonticket/04-mixer.webp", alt: { en: "Moon Ticket ambience mixer iPhone screen", tr: "Moon Ticket ortam sesi mikseri ekranı" }, caption: { en: "Ambience mixer", tr: "Ortam mikseri" }, width: 900, height: 1956 },
      { src: "/work/moonticket/05-reset-loops.webp", alt: { en: "Moon Ticket Midnight Reset and Pure Sleep Loops", tr: "Moon Ticket Midnight Reset ve Pure Sleep Loops" }, caption: { en: "Reset & sleep loops", tr: "Reset ve döngüler" }, width: 900, height: 1956 },
      { src: "/work/moonticket/06-timer-offline.webp", alt: { en: "Moon Ticket sleep timer and offline downloads", tr: "Moon Ticket uyku zamanlayıcısı ve çevrimdışı indirme" }, caption: { en: "Timer & offline", tr: "Zamanlayıcı ve çevrimdışı" }, width: 900, height: 1956 },
      { src: "/work/moonticket/07-passport.webp", alt: { en: "Moon Ticket Sleep Passport and country stamps", tr: "Moon Ticket Sleep Passport ve ülke damgaları" }, caption: { en: "Sleep Passport", tr: "Sleep Passport" }, width: 900, height: 1956 },
    ],
    sections: [
      {
        title: { en: "Design philosophy", tr: "Tasarım yaklaşımı" },
        body: {
          en: "Built exclusively for iPhone with low-contrast nocturnal typography, separate narration and environment audio stems, and gentle mastering to prevent sudden peaks at night. Launch ships with 12 complete journeys across Japan, Turkey, Switzerland, Italy, and Scotland, backed by 60 custom 5:4 and 4:5 gouache illustrations.",
          tr: "Yalnızca iPhone için düşük kontrastlı gece tipografisi, ayrı anlatım/ortam ses kanalları ve gece ani ses sıçramalarını önleyen yumuşak mastering ilkeleriyle tasarlandı. İlk sürüm Japonya, Türkiye, İsviçre, İtalya ve İskoçya’da geçen 12 tam bölüm ve 60 özel 5:4 / 4:5 illüstrasyonla yayında.",
        },
      },
      {
        title: { en: "Audio & Studio production pipeline", tr: "Ses ve Studio üretim mimarisi" },
        body: {
          en: "Supports four calm narrator voices (Clara, Arthur, Lily, Brian), 50 bespoke ambient atmospheres with independent layer sliders and a 20-minute post-story tail, the short Midnight Reset series, and 24 gapless Pure Sleep Loops. A custom local Python/FFmpeg Studio panel enforces automated script QA (sleep-curve pacing, sibilance, cliché, and novelty checks) before packaging stems to Cloudflare R2. Favorites and 10 illustrated Sleep Passport stamps sync silently via iCloud without sign-in.",
          tr: "Dört sakin anlatıcı sesi (Clara, Arthur, Lily, Brian), hikâye sonrası 20 dakika devam edebilen 50 özel ortam atmosferi, kısa Midnight Reset serisi ve 24 kesintisiz Pure Sleep Loops içerir. Yerel Python/FFmpeg tabanlı Studio paneli, sesler Cloudflare R2’ye paketlenmeden önce otomatik senaryo QA (uyku eğrisi, sibilans, klişe ve tekrar kontrolü) uygular. Favoriler ve 10 resimli Sleep Passport damgası giriş gerektirmeden iCloud ile senkronize olur.",
        },
      },
      {
        title: { en: "Pricing model", tr: "Ücretlendirme modeli" },
        body: {
          en: "No dark patterns or countdown timers. Night Train to Kyoto, Midnight Reset, and all 24 Pure Sleep Loops remain free. Moon Ticket Pro unlocks the full archive via StoreKit 2 (annual with a 7-day trial, monthly, or one-time lifetime).",
          tr: "Karanlık tasarım kalıpları veya geri sayım baskısı yok. Night Train to Kyoto, Midnight Reset ve 24 Pure Sleep Loops ücretsizdir. Moon Ticket Pro tüm arşivi StoreKit 2 ile açar (7 gün denemeli yıllık, aylık veya tek seferlik ömür boyu).",
        },
      },
    ],
    limitations: [],
    links: [
      { label: { en: "Download on the App Store", tr: "App Store’dan indir" }, href: "https://apps.apple.com/us/app/moon-ticket-sleep-stories/id6851744378", external: true },
      { label: { en: "Website & Support", tr: "Web sitesi ve destek" }, href: "https://moonticket.bugragormus.dev", external: true },
      { label: { en: "Moon Ticket Studio (pipeline)", tr: "Moon Ticket Studio (üretim hattı)" }, href: "/projects/moonticket-studio" },
    ],
  },
  {
    slug: "openswiss",
    name: "OpenSwiss",
    category: "products",
    domain: {
      en: "Open Data · Swiss Alps Telemetry",
      tr: "Açık Veri · İsviçre Alpleri Telemetrisi",
    },
    status: {
      en: "Live · Open source (MIT)",
      tr: "Canlı · Açık kaynak (MIT)",
    },
    year: "2026",
    role: {
      en: "Product design, edge proxy architecture, GIS & multilingual UI",
      tr: "Ürün tasarımı, edge proxy mimarisi, GIS ve çok dilli arayüz",
    },
    stack: [
      "React 19",
      "TypeScript",
      "Tailwind v4",
      "MapLibre GL",
      "Cloudflare Workers",
      "swisstopo WMTS",
      "MeteoSwiss OGD",
      "SLF CAAML",
    ],
    tagline: {
      en: "Live Swiss alpine conditions, official swisstopo hiking maps, DTM2/DTM25 elevation profiles, SLF avalanche danger bulletins, and real-time SBB/cableway departures—powered by four zero-API-key Swiss open government data sources.",
      tr: "Dört resmi ve API anahtarı gerektirmeyen İsviçre açık kamu verisi kaynağını tek ekranda birleştiren canlı alp koşulları, swisstopo harita, yükseklik profili, SLF çığ tehlikesi ve SBB/teleferik kalkış uygulaması.",
    },
    summary: {
      en: "Built as an editorial-precision instrument panel on Cloudflare Workers edge caching, solving MeteoSwiss CORS and Latin-1 encoding constraints, running edge point-in-polygon lookups on the 2.2 MB SLF avalanche GeoJSON (~571 B response), and exporting 9:16 PNG route posters with real stitched swisstopo maps.",
      tr: "Cloudflare Workers edge önbelleklemesi üzerinde çalışan, MeteoSwiss CORS ve Latin-1 (windows-1252) kısıtlarını çözen, 2.2 MB SLF çığ GeoJSON verisini edge'de point-in-polygon ile ~571 bayta indiren ve gerçek swisstopo haritalı 9:16 PNG kart üreten açık kaynak web uygulaması.",
    },
    accentBg: "#F7F7F5",
    accentText: "#D52B1E",
    heroMedia: {
      src: "/work/openswiss/desktop-map.webp",
      alt: {
        en: "OpenSwiss desktop workspace showing official swisstopo topographic map, trail-snapped Gornergrat — Riffelsee route, live MeteoSwiss weather, and elevation profile",
        tr: "OpenSwiss masaüstü görünümü: resmi swisstopo topoğrafik haritası, patikaya oturtulmuş Gornergrat — Riffelsee rotası, canlı MeteoSwiss verisi ve yükseklik profili",
      },
      caption: {
        en: "Desktop workspace at openswiss.bugragormus.dev with official swisstopo tiles, hiking overlay, and live Gornergrat telemetry.",
        tr: "openswiss.bugragormus.dev masaüstü arayüzü: resmi swisstopo altlık, yürüyüş katmanı ve canlı Gornergrat telemetrisi.",
      },
      width: 1024,
      height: 640,
    },
    gallery: [
      {
        src: "/work/openswiss/mobile-view.webp",
        alt: {
          en: "OpenSwiss mobile 390x844 vertical layout showing swisstopo map, route selector, and live telemetry",
          tr: "OpenSwiss 390x844 mobil dikey görünüm: swisstopo harita, rota seçici ve canlı telemetri",
        },
        caption: {
          en: "Mobile 9:16 vertical layout designed for clean readability and short-form video demos.",
          tr: "Kısa dikey video demolarında net okunabilirlik için tasarlanmış 9:16 mobil yerleşim.",
        },
        width: 473,
        height: 1024,
      },
    ],
    highlights: [
      { label: { en: "Official open sources", tr: "Resmi açık kaynak" }, value: "4 (0 keys)" },
      { label: { en: "MeteoSwiss stations", tr: "MeteoSwiss istasyonu" }, value: "158 live" },
      { label: { en: "SLF edge payload", tr: "SLF edge çıktısı" }, value: "~571 B" },
      { label: { en: "Languages", tr: "Dil desteği" }, value: "EN · TR · DE · FR · IT" },
    ],
    sections: [
      {
        title: { en: "Engineering constraints & edge proxy", tr: "Mühendislik kısıtları ve edge proxy" },
        body: {
          en: "Direct browser calls to MeteoSwiss CSV feeds fail due to missing CORS headers and arrive encoded in Windows-1252 (breaking names like Säntis and Genève). OpenSwiss routes MeteoSwiss and SLF requests through a lightweight Cloudflare Worker with explicit edge caching.",
          tr: "MeteoSwiss CSV dosyalarında CORS header'ı bulunmuyor ve Windows-1252 kodlamasıyla geliyor (Säntis, Genève gibi karakterler bozuluyor). OpenSwiss bu kaynakları ve SLF bültenini hafif bir Cloudflare Worker üzerinden önbellekli olarak sunar.",
        },
        bullets: [
          {
            en: "Decodes MeteoSwiss VQHA80.csv and station metadata in Windows-1252 with 10-minute edge cache (s-maxage=600).",
            tr: "MeteoSwiss VQHA80.csv ve istasyon üstverisini Windows-1252 ile çözer; 10 dk edge önbellek kullanır.",
          },
          {
            en: "Runs point-in-polygon matching against the 2.2 MB SLF CAAML GeoJSON directly at the edge, returning ~571 bytes per lookup.",
            tr: "2.2 MB SLF CAAML GeoJSON üzerinde edge'de point-in-polygon araması yaparak ~571 bayt JSON döner.",
          },
          {
            en: "Automatically skips partial/wind-only stations so users always see active temperature and intraday series.",
            tr: "Sadece rüzgar ölçen kısmi istasyonları atlayarak her zaman gerçek sıcaklık ve gün içi seri gösterir.",
          },
        ],
      },
      {
        title: { en: "Trail-snapped routes & 9:16 poster export", tr: "Gerçek patika geometrileri ve 9:16 kart" },
        body: {
          en: "Curated alpine routes use real trail-snapped geometries paired with live swisstopo DTM2/DTM25 elevation profiles. A pure Canvas2D exporter stitches CORS-enabled swisstopo WMTS tiles directly in the browser to create shareable 1080×1920 telemetry posters.",
          tr: "Kürasyonlu Alp rotaları gerçek patika geometrileri ve canlı swisstopo DTM2/DTM25 yükseklik profilleriyle çalışır. Saf Canvas2D üretici, swisstopo WMTS tile'larını tarayıcıda birleştirip 1080×1920 paylaşım kartları üretir.",
        },
      },
    ],
    limitations: [
      {
        en: "Displays live 10-minute station measurements rather than multi-hour weather forecasts.",
        tr: "Çok saatlik hava tahmini yerine 10 dakikalık anlık istasyon ölçümlerini gösterir.",
      },
      {
        en: "The Ebenalp — Seealpsee route uses simplified ridge waypoints due to an OSM routing valley detour.",
        tr: "Ebenalp — Seealpsee rotası, OSM yönlendirmesindeki vadi dolanımı nedeniyle sadeleştirilmiş sırt noktalarını kullanır.",
      },
    ],
    links: [
      {
        label: { en: "Live app", tr: "Canlı uygulama" },
        href: "https://openswiss.bugragormus.dev",
        external: true,
      },
      {
        label: { en: "GitHub repository", tr: "GitHub reposu" },
        href: "https://github.com/bugragormus/openswiss",
        external: true,
      },
    ],
  },
  {
    slug: "oss-index",
    name: "OSS Index",
    category: "applied",
    domain: {
      en: "Open Source Discovery · Public Code",
      tr: "Açık Kaynak Keşfi · Kamu Kodu",
    },
    status: {
      en: "Live · Open source (MIT)",
      tr: "Canlı · Açık kaynak (MIT)",
    },
    year: "2026",
    role: {
      en: "Data pipeline, local embeddings, Astro frontend & upstream QA",
      tr: "Veri hattı, yerel embedding, Astro arayüz ve upstream kalite kontrolü",
    },
    stack: ["Astro 5", "TypeScript", "React", "Tailwind CSS v4", "MiniSearch", "Transformers.js", "Zod", "Cloudflare Workers"],
    tagline: {
      en: "An editorial discovery and search interface for software built by or for the Swiss Confederation, cantons, and municipalities — indexed from swiss/index and publiccode.yml v0.5.0 with zero runtime LLM calls.",
      tr: "İsviçre Federal Yönetimi, kantonlar ve belediyeler tarafından geliştirilen açık kaynak yazılımlar için editoryal keşif ve arama arayüzü — swiss/index ve publiccode.yml v0.5.0 üzerine kurulu, çalışma anında sıfır LLM maliyeti.",
    },
    summary: {
      en: "OSS Index scans 59 public Swiss GitHub organizations, validates 127 publiccode.yml catalogs with Zod, pre-computes local all-MiniLM-L6-v2 embeddings for semantic neighbors, and ships 260 bilingual static pages on Cloudflare edge.",
      tr: "OSS Index, 59 İsviçre kamu GitHub organizasyonunu tarar, 127 publiccode.yml kaydını Zod ile doğrular, yerel all-MiniLM-L6-v2 vektörleriyle semantik benzer araçları eşleştirir ve Cloudflare üzerinde 260 çift dilli statik sayfa sunar.",
    },
    heroMedia: {
      src: "/work/oss-index/desktop-catalog.webp",
      alt: {
        en: "OSS Index desktop homepage showing command-style search bar, live metrics, and proportional publisher and license distribution bars",
        tr: "OSS Index masaüstü ana sayfası: komut çubuğu arama, canlı metrikler ve oransal kurum/lisans dağılım çubukları",
      },
      caption: {
        en: "OSS Index catalog at oss.bugragormus.dev with instant bilingual search and clickable distribution bars.",
        tr: "oss.bugragormus.dev katalog ekranı: anlık çift dilli arama ve tıklanabilir dağılım çubukları.",
      },
      width: 1024,
      height: 640,
    },
    gallery: [
      {
        src: "/work/oss-index/desktop-grid.webp",
        alt: {
          en: "OSS Index filter bar and 3-column card grid with side-by-side compare buttons",
          tr: "OSS Index filtre çubuğu ve yan yana karşılaştırma butonlu 3 sütunlu kart ızgarası",
        },
        caption: {
          en: "Multi-facet filters and side-by-side comparison mode (up to 3 tools).",
          tr: "Çoklu filtreler ve yan yana karşılaştırma modu (en fazla 3 araç).",
        },
        width: 1024,
        height: 640,
      },
      {
        src: "/work/oss-index/desktop-detail.webp",
        alt: {
          en: "OSS Index detail page for swisstopo swissgeol-ocr with Overview and publiccode.yml tabs",
          tr: "swisstopo swissgeol-ocr detay sayfası: Genel bakış ve publiccode.yml sekmeleri",
        },
        caption: {
          en: "Monograph detail view with copyable raw publiccode.yml source tab and automated quality notes.",
          tr: "Kopyalanabilir ham publiccode.yml sekmesi ve otomatik veri kalitesi notları içeren detay sayfası.",
        },
        width: 1024,
        height: 640,
      },
      {
        src: "/work/oss-index/desktop-similar.webp",
        alt: {
          en: "Semantically similar tools matched using build-time local all-MiniLM-L6-v2 embeddings",
          tr: "Build-time yerel all-MiniLM-L6-v2 vektörleriyle eşleştirilen anlamsal olarak benzer araçlar",
        },
        caption: {
          en: "Zero-key semantic neighbor matching computed at build time via Transformers.js.",
          tr: "Transformers.js ile build-time hesaplanan anahtarsız semantik benzer araç eşleştirmesi.",
        },
        width: 1024,
        height: 640,
      },
    ],
    highlights: [
      { label: { en: "Indexed tools", tr: "İndekslenen araç" }, value: "127 (23 orgs)" },
      { label: { en: "Static pages", tr: "Statik sayfa" }, value: "260 EN/TR" },
      { label: { en: "Runtime LLM cost", tr: "Çalışma anı LLM" }, value: "$0 (0 keys)" },
      { label: { en: "Local embeddings", tr: "Yerel embedding" }, value: "all-MiniLM-L6-v2" },
    ],
    sections: [
      {
        title: { en: "Zero-key pipeline & local semantic embeddings", tr: "Anahtarsız pipeline ve yerel semantik vektörler" },
        body: {
          en: "Instead of running a backend database or calling paid LLM APIs per query, a weekly GitHub Actions pipeline scans swiss/index organizations, validates each publiccode.yml file against a Zod schema, and generates q8 local embeddings using Transformers.js (Xenova/all-MiniLM-L6-v2).",
          tr: "Sunucu veritabanı veya sorgu başına ücretli LLM API'si yerine haftalık GitHub Actions pipeline'ı swiss/index organizasyonlarını tarar, her publiccode.yml dosyasını Zod şemasıyla doğrular ve Transformers.js (Xenova/all-MiniLM-L6-v2) ile q8 yerel embedding vektörleri üretir.",
        },
        bullets: [
          {
            en: "Client-side MiniSearch with weighted fields, score cutoffs, and a bilingual EN/TR intent synonym map.",
            tr: "Ağırlıklı alanlar, skor eşiği ve çift dilli EN/TR eşanlamlılık sözlüğüyle istemci taraflı MiniSearch.",
          },
          {
            en: "Build-time cosine similarity surfaces 4 accurate semantic neighbors on every tool detail page with zero runtime model downloads.",
            tr: "Build-time kosinüs benzerliğiyle her detay sayfasında tarayıcıya model indirmeden 4 semantik benzer araç.",
          },
          {
            en: "Optional BYOK --enrich=llm CLI mode exists for forks while keeping the live site completely key-free.",
            tr: "Fork'layanlar için opsiyonel BYOK --enrich=llm CLI modu; canlı site ise tamamen anahtarsız çalışır.",
          },
        ],
      },
      {
        title: { en: "Real upstream data-quality findings", tr: "Gerçek upstream veri kalitesi bulguları" },
        body: {
          en: "Automated normalization surfaced 21 non-fatal schema issues across public Swiss repositories — including missing categories, empty keys parsing as null, and unquoted Markdown links breaking YAML 1.2 parsers. Two minimal fixes were prepared and pushed as fork branches for opendata-swiss/ogdch-handbook and swisstopo/topo-satromo.",
          tr: "Otomatik normalizasyon, İsviçre kamu repolarında 21 şema bulgusu ortaya çıkardı: eksik kategoriler, null olarak parse edilen boş anahtarlar ve katı YAML parser'larını bozan tırnaksız Markdown bağlantıları. opendata-swiss/ogdch-handbook ve swisstopo/topo-satromo için iki minimal düzeltme fork branch'i hazırlandı.",
        },
      },
    ],
    limitations: [
      {
        en: "Only repositories with a root publiccode.yml on GitHub are currently indexed (GitLab orgs and repos without publiccode.yml are not yet included).",
        tr: "Şu an yalnızca GitHub üzerinde kök dizinde publiccode.yml bulunan repolar indeksleniyor (GitLab org'ları ve YAML dosyası olmayan repolar henüz dahil değil).",
      },
      {
        en: "Turkish mode localizes the UI, categories, and filters, while upstream publiccode.yml descriptions fall back honestly to their source language with an EN badge.",
        tr: "Türkçe mod arayüzü, kategorileri ve filtreleri yerelleştirir; üst akış publiccode.yml açıklamaları dürüst biçimde EN rozetiyle kaynak dilinde gösterilir.",
      },
    ],
    links: [
      {
        label: { en: "Live app", tr: "Canlı uygulama" },
        href: "https://oss.bugragormus.dev",
        external: true,
      },
      {
        label: { en: "GitHub repository", tr: "GitHub reposu" },
        href: "https://github.com/bugragormus/oss-index",
        external: true,
      },
    ],
  },
  {
    slug: "settly",
    name: "SETTLY",
    category: "products",
    domain: { en: "Mobile App · Expo & Supabase", tr: "Mobil Uygulama · Expo ve Supabase" },
    status: { en: "In active development", tr: "Aktif geliştirme" },
    year: "2026",
    role: { en: "Mobile engineering & backend schema", tr: "Mobil mühendislik ve backend şeması" },
    stack: ["Expo", "React Native", "TypeScript", "Supabase", "RevenueCat"],
    tagline: {
      en: "A gym-partner mobile app with training-slot matching, profiles, push notifications, and cross-platform subscriptions.",
      tr: "Antrenman saati eşleşmesi, profiller, bildirimler ve abonelik desteğine sahip spor arkadaşı mobil uygulaması.",
    },
    summary: {
      en: "Built with Expo ~58, React Native 0.88, TypeScript, Supabase, Sign in with Apple, RevenueCat subscriptions, and iOS/Android home widgets.",
      tr: "Expo ~58, React Native 0.88, TypeScript, Supabase, Apple ile Giriş, RevenueCat abonelikleri ve iOS/Android widget’larıyla geliştirildi.",
    },
    accentBg: "#121214",
    accentText: "#CCFF00",
    heroMedia: {
      src: "/work/settly/iphone-discover.webp",
      alt: { en: "SETTLY iPhone discovery screen in black and acid green", tr: "Siyah ve asit yeşili SETTLY iPhone keşfet ekranı" },
      width: 900,
      height: 1956,
    },
    gallery: [
      { src: "/work/settly/iphone-discover.webp", alt: { en: "SETTLY discovery screen", tr: "SETTLY keşfet ekranı" }, caption: { en: "Nearby discovery", tr: "Yakın çevre keşfi" }, width: 900, height: 1956 },
      { src: "/work/settly/iphone-profile.webp", alt: { en: "SETTLY profile & weekly goal screen", tr: "SETTLY profil ve haftalık hedef ekranı" }, caption: { en: "Profile & weekly goal", tr: "Profil ve haftalık hedef" }, width: 900, height: 1956 },
    ],
    sections: [
      {
        title: { en: "Core architecture", tr: "Çekirdek mimari" },
        body: {
          en: "Location-based discovery, secure session storage, push notifications, and widget extensions backed by Supabase Postgres and PLpgSQL functions.",
          tr: "Konum tabanlı keşif, güvenli oturum saklama, anlık bildirimler ve Supabase Postgres/PLpgSQL destekli widget eklentileri.",
        },
      },
    ],
    limitations: [
      { en: "Public App Store / Google Play launch is not yet claimed.", tr: "App Store / Google Play yayını henüz iddia edilmemektedir." },
    ],
    links: [],
  },
  {
    slug: "clipcraft-studio",
    name: "ClipCraft Studio",
    category: "products",
    domain: { en: "Video Editor · macOS", tr: "Video Editörü · macOS" },
    status: { en: "10 public releases (v0.8.0)", tr: "10 açık sürüm (v0.8.0)" },
    year: "2026",
    role: { en: "Creator & desktop architecture", tr: "Geliştirici ve masaüstü mimari" },
    stack: [
      "Tauri v2",
      "Rust",
      "Remotion",
      "React 19",
      "TypeScript",
      "FFmpeg / VideoToolbox",
      "whisper.cpp",
      "Gemini API",
      "Zod",
      "Vitest",
    ],
    tagline: {
      en: "Local-first Apple Silicon vertical video studio combining Tauri, Remotion, bundled FFmpeg/whisper.cpp, and opt-in Gemini AI.",
      tr: "Tauri, Remotion, paket içi FFmpeg/whisper.cpp ve isteğe bağlı Gemini AI’yı birleştiren yerel öncelikli Apple Silicon dikey video stüdyosu.",
    },
    summary: {
      en: "Migrated from an earlier Next.js/Supabase/R2 cloud worker architecture to a standalone, Apple-notarized macOS desktop application. Handles iPhone HDR-to-SDR tone mapping, Apple Silicon hardware encoding, word-level Turkish transcription, multi-clip editing, live 9:16 preview, and local 1080×1920 MP4 + PNG cover rendering with signed auto-updates.",
      tr: "Önceki Next.js/Supabase/R2 bulut worker mimarisinden Apple noter onaylı bağımsız macOS masaüstü uygulamasına taşındı. iPhone HDR→SDR renk-doğru dönüşümü, Apple Silicon donanım kodlaması, kelime bazlı Türkçe transkripsiyon, çoklu klip yönetimi, canlı 9:16 önizleme ve imzalı otomatik güncellemelerle yerel 1080×1920 MP4 + PNG kapak üretimi sunar.",
    },
    accentBg: "#18191B",
    accentText: "#F8F8F6",
    heroMedia: {
      src: "/work/clipcraft/mac-editor.webp",
      alt: {
        en: "ClipCraft Studio v0.8.0 macOS desktop project launcher with 8 content presets",
        tr: "8 içerik şablonuyla ClipCraft Studio v0.8.0 macOS proje başlatıcı ekranı",
      },
      caption: {
        en: "ClipCraft Studio v0.8.0 on macOS — project setup and content presets.",
        tr: "macOS üzerinde ClipCraft Studio v0.8.0 — proje kurulumu ve içerik şablonları.",
      },
      width: 1500,
      height: 1060,
    },
    highlights: [
      { label: { en: "Public releases", tr: "Açık sürümler" }, value: "10 (v0.8.0)" },
      { label: { en: "Media pipeline", tr: "Medya hattı" }, value: "VideoToolbox + whisper.cpp" },
      { label: { en: "Distribution", tr: "Dağıtım" }, value: "Signed & Notarized .dmg" },
    ],
    sections: [
      {
        title: { en: "Why move local?", tr: "Neden yerele taşındı?" },
        body: {
          en: "Cloud video rendering introduces slow multi-gigabyte uploads, queue latency, and recurring GPU/worker costs. Moving to Tauri v2 + Remotion keeps raw footage, projects, and 1080×1920 MP4 rendering entirely on the user’s Mac, while optional Gemini multimodal analysis and chat-based plan patching run strictly with the user’s own key stored in macOS Keychain.",
          tr: "Bulutta video üretimi yavaş yükleme süreleri, kuyruk gecikmesi ve sürekli sunucu maliyeti yaratıyordu. Tauri v2 + Remotion geçişiyle ham görüntüler, projeler ve 1080×1920 MP4 çıktısı tamamen kullanıcının Mac’inde kalır; isteğe bağlı Gemini analizi ve sohbetle kurgu düzenleme ise yalnızca macOS Keychain’de saklanan kullanıcı anahtarıyla çalışır.",
        },
      },
      {
        title: { en: "Media & speech engineering", tr: "Medya ve konuşma mühendisliği" },
        body: {
          en: "Built around deterministic, color-accurate local processing so iPhone footage looks identical in preview and final export.",
          tr: "iPhone çekimlerinin önizlemede ve son çıktıda renk kaybı olmadan birebir korunması için deterministik yerel işleme hattı üzerine kuruldu.",
        },
        bullets: [
          {
            en: "Native macOS avconvert HDR/Dolby Vision → bt709 SDR tone mapping and Apple Silicon h264_videotoolbox hardware encoding (with automatic libx264 fallback).",
            tr: "Yerel macOS avconvert ile HDR/Dolby Vision → bt709 SDR renk-doğru dönüşümü ve Apple Silicon h264_videotoolbox donanım hızlandırması (otomatik libx264 yedeğiyle).",
          },
          {
            en: "Dual-stream playback: short-GOP 540p fast-seek proxy for stutter-free WKWebView scrubbing while final MP4 and PNG cover renders read full-resolution 1080p footage.",
            tr: "Çift akış mimarisi: WKWebView’de donmasız canlı önizleme için kısa-GOP 540p proxy; final MP4 ve PNG kapak çıktıları ise tam çözünürlüklü 1080p kaynaktan üretilir.",
          },
          {
            en: "Bundled whisper.cpp (whisper-cli -ojf) extracts word-level Turkish timestamps locally to drive synced Karaoke and 6 other subtitle styles without cloud speech APIs.",
            tr: "Paket içi whisper.cpp (whisper-cli -ojf) ile bulut API’ye gerek kalmadan yerel kelime bazlı Türkçe zaman damgaları çıkarılır ve senkronize Karaoke dahil 7 altyazı stili beslenir.",
          },
        ],
      },
      {
        title: { en: "Editing studio & signed delivery", tr: "Kurgu stüdyosu ve imzalı dağıtım" },
        body: {
          en: "Every edit plan is validated through a strict Zod schema so manual tweaks, multi-clip operations, and AI patches cannot corrupt a project.",
          tr: "Her kurgu planı katı Zod şemasıyla doğrulanır; manuel düzenlemeler, çoklu klip işlemleri ve AI yamaları projeyi bozamaz.",
        },
        bullets: [
          {
            en: "Multi-video source manager (natural numeric sorting, insert at start/middle/end, reorder, remove, split, and playhead-synced trim) plus 10 trending themes, 10 offline fonts, 8 card shapes, 9 synthesized royalty-free SFX, and live-previewed PNG cover export.",
            tr: "Çoklu video kaynak yöneticisi (doğal sayısal sıralama, başa/araya/sona ekleme, sıralama, çıkarma, bölme ve oynatıcıdan kırpma) ile 10 tema, 10 çevrimdışı font, 8 kart şekli, 9 sentezlenmiş telifsiz ses efekti ve canlı önizlemeli PNG kapak dışa aktarımı.",
          },
          {
            en: "Automated GitHub Actions macOS ARM64 pipeline with Apple Developer ID signing, Apple Notarization (.dmg), strict CSP/path-canonicalization hardening, and in-app tauri-plugin-updater auto-updates.",
            tr: "Apple Developer ID imzalama, Apple Notarization (.dmg), katı CSP/yol doğrulama sertleştirmesi ve uygulama içi tauri-plugin-updater otomatik güncellemeleriyle tam otomatik GitHub Actions macOS ARM64 yayın hattı.",
          },
        ],
      },
    ],
    links: [
      { label: { en: "Public releases", tr: "Açık sürümler" }, href: "https://github.com/bugragormus/clipcraft-studio-releases", external: true },
    ],
  },
  {
    slug: "moonticket-studio",
    name: "Moon Ticket Studio",
    category: "applied",
    domain: {
      en: "Internal Tooling · Audio & QA Pipeline",
      tr: "İç Araçlar · Ses ve QA Üretim Hattı",
    },
    status: {
      en: "Active internal platform",
      tr: "Aktif iç üretim platformu",
    },
    year: "2026",
    role: {
      en: "Architecture, Python automation, FFmpeg mastering & local web UI",
      tr: "Mimari, Python otomasyonu, FFmpeg mastering ve yerel web arayüzü",
    },
    stack: [
      "Python",
      "HTTP / Threading",
      "FFmpeg",
      "Kokoro v1.0",
      "ElevenLabs API",
      "BytePlus Seedream",
      "Google Colab (CUDA)",
      "Cloudflare R2",
      "HTML / JS / CSS",
    ],
    accentBg: "#EFF2F5",
    accentText: "#161C22",
    tagline: {
      en: "A local-first web control panel, deterministic QA auditor, hybrid TTS builder, and FFmpeg mastering pipeline powering Moon Ticket.",
      tr: "Moon Ticket’ı besleyen yerel öncelikli web kontrol paneli, deterministik QA denetçisi, hibrit ses sentez ve FFmpeg mastering hattı.",
    },
    summary: {
      en: "Purpose-built to produce, verify, master, and ship long-form bedtime audio reliably from one browser tab—combining a zero-dependency local Python server, a 0-token QA v2 script gate, local/hybrid multi-narrator synthesis, separate-stem FFmpeg mastering, and incremental Cloudflare R2 packaging.",
      tr: "Uzun soluklu uyku seslerini tek tarayıcı sekmesinden güvenilir şekilde üretmek, doğrulamak, masterlamak ve yayınlamak için geliştirildi: bağımlılıksız yerel Python sunucusu, 0-token QA v2 metin denetimi, yerel/hibrit çoklu anlatıcı sentezi, ayrı stem FFmpeg mastering ve artımlı Cloudflare R2 paketleme.",
    },
    highlights: [
      { label: { en: "Catalog & assets", tr: "Katalog ve varlıklar" }, value: "30 scripts · 50 amb" },
      { label: { en: "Script QA gate", tr: "Senaryo QA kapısı" }, value: "0-token · 0–100" },
      { label: { en: "Narrators", tr: "Anlatıcılar" }, value: "4 voices (hybrid)" },
      { label: { en: "Packaging", tr: "Paketleme" }, value: "R2 CDN · SHA-256" },
    ],
    heroMedia: {
      src: "/work/moonticket-studio/01-catalog.webp",
      alt: {
        en: "Moon Ticket Studio catalog board showing episode status badges, audio progress, and R2 sync state",
        tr: "Bölüm durum rozetleri, ses ilerlemesi ve R2 senkron bilgisini gösteren Moon Ticket Studio katalog panosu",
      },
      caption: {
        en: "Catalog & queue view — status filtering, R2 sync badges, and batch production controls.",
        tr: "Katalog ve kuyruk görünümü — durum filtreleri, R2 senkron rozetleri ve toplu üretim kontrolleri.",
      },
      width: 1600,
      height: 970,
    },
    gallery: [
      {
        src: "/work/moonticket-studio/01-catalog.webp",
        alt: { en: "Moon Ticket Studio catalog overview", tr: "Moon Ticket Studio katalog genel görünümü" },
        caption: { en: "Catalog & batch queue", tr: "Katalog ve toplu kuyruk" },
        width: 1600,
        height: 970,
      },
      {
        src: "/work/moonticket-studio/02-episode-studio.webp",
        alt: { en: "Moon Ticket Studio episode editor with dual-stem mix preview, QA v2 report, and human checklist", tr: "Çift stem miks önizleme, QA v2 raporu ve insan kontrol listesi içeren bölüm stüdyosu" },
        caption: { en: "Episode Studio · dual-stem preview & QA v2", tr: "Bölüm Stüdyosu · canlı miks ve QA v2" },
        width: 1600,
        height: 970,
      },
      {
        src: "/work/moonticket-studio/03-ambience-library.webp",
        alt: { en: "Moon Ticket Studio 50-stem shared ambience library with inline players", tr: "Satır içi oynatıcılı 50 stem’lik ortak ambiyans kütüphanesi" },
        caption: { en: "Shared ambience library (50 stems)", tr: "Ortak ambiyans kütüphanesi (50 stem)" },
        width: 1600,
        height: 970,
      },
      {
        src: "/work/moonticket-studio/04-publish-r2.webp",
        alt: { en: "Moon Ticket Studio publish and Cloudflare R2 packaging tab with redacted bucket input", tr: "Bucket adı sansürlenmiş yayın ve Cloudflare R2 paketleme sekmesi" },
        caption: { en: "Validation, CDN packaging & R2 sync", tr: "Doğrulama, CDN paketleme ve R2 senkronu" },
        width: 1600,
        height: 970,
      },
    ],
    sections: [
      {
        title: { en: "Why build a dedicated Studio?", tr: "Neden ayrı bir Studio geliştirildi?" },
        body: {
          en: "Producing dozens of 30+ minute sleep episodes by hand with scattered scripts, ad-hoc CLI flags, and manual audio checks does not scale. Moon Ticket Studio replaces terminal friction with a calm, local-only control center running on 127.0.0.1—turning editorial QA, multi-voice synthesis, human listening sign-off, and CDN deployment into one repeatable workflow.",
          tr: "Onlarca 30+ dakikalık uyku bölümünü dağınık metin dosyaları, karmaşık CLI komutları ve elle ses kontrolleriyle yönetmek sürdürülebilir değildi. Moon Ticket Studio, terminal karmaşasını 127.0.0.1 üzerinde çalışan sakin ve yerel bir kontrol merkeziyle değiştirerek editoryal QA, çoklu ses sentezi, insan dinleme onayı ve CDN dağıtımını tek bir tekrarlanabilir akışa dönüştürür.",
        },
      },
      {
        title: { en: "Local web control panel", tr: "Yerel web kontrol paneli" },
        body: {
          en: "Served by a lightweight threaded Python server (Studio/server.py) and a single-file frontend (Studio/panel/index.html) organized around five core workspaces—Catalog, Episode Studio, Ambience Library, Brand & Asset Packs, and Publish & R2—plus a built-in reference guide tab.",
          tr: "Hafif, çok iş parçacıklı bir Python sunucusu (Studio/server.py) ve tek dosyalı arayüzle (Studio/panel/index.html) beş temel çalışma alanını — Katalog, Bölüm Stüdyosu, Ambiyans Kütüphanesi, Marka & Paketler ve Yayın & R2 — ve yerleşik bir kullanım kılavuzu sekmesini birleştirir.",
        },
        bullets: [
          {
            en: "Sequential batch production queue with live progress tracking, expandable console drawer, and graceful process stop/cancel.",
            tr: "Canlı ilerleme çubuğu, açılır konsol çekmecesi ve güvenli süreç durdurma/iptal desteğine sahip sıralı toplu üretim kuyruğu.",
          },
          {
            en: "Synchronized dual-stem preview player pairing any narrator track with the episode ambience bed, plus phase jump shortcuts and compact 5-layer ambience mixing.",
            tr: "Herhangi bir anlatıcıyı bölüm ambiyansıyla eş zamanlı çalan çift stem önizleme oynatıcı, faz atlama kısayolları ve kompakt 5 katmanlı ambiyans mikseri.",
          },
          {
            en: "Human QA gate (headphone/speaker listening, factual review, rights sign-off), live R2 sync status badges, soft-delete trash archive, and ⌘K episode search.",
            tr: "İnsan QA onay kapısı (kulaklık/hoparlör dinleme, tarihsel doğruluk, hak onayı), canlı R2 senkron rozetleri, geri alınabilir çöp kutusu (.trash/) ve ⌘K bölüm arama.",
          },
        ],
      },
      {
        title: { en: "0-token deterministic QA v2 auditor", tr: "0-token deterministik QA v2 denetçisi" },
        body: {
          en: "Before any audio is synthesized, Studio/audit_episode.py evaluates every script locally—without LLM token cost—and writes structured metrics plus a 0–100 score (Grade A–D) into scorecard.json.",
          tr: "Herhangi bir ses sentezlenmeden önce Studio/audit_episode.py her senaryoyu LLM maliyeti olmadan yerelde denetler ve yapılandırılmış metriklerle birlikte 0–100 arası puanı (A–D) scorecard.json dosyasına yazar.",
        },
        bullets: [
          {
            en: "Wakeful-trigger detection (exclamation marks, questions, urgent phrasing) and strict proper-noun decay keeping named places out of late sleep phases.",
            tr: "Uyandırıcı tetikleyici tespiti (ünlem, soru, telaşlı ifadeler) ve ilerleyen uyku fazlarında özel isimleri engelleyen proper-noun decay kontrolü.",
          },
          {
            en: "Bedtime comfort heuristics: sibilance ratio (s/sh/ch density), cliché words per 1,000, five-sense balance (sight, sound, touch, temperature, smell), and progressive pause growth.",
            tr: "Uyku konforu ölçümleri: sibilans oranı (s/sh/ch yoğunluğu), 1.000 kelimede klişe sayısı, beş duyu dengesi (görme, işitme, dokunma, sıcaklık, koku) ve kademeli duraklama artışı.",
          },
          {
            en: "Cross-episode 3-gram Jaccard similarity checks to prevent repetitive phrasing across the entire catalog.",
            tr: "Tüm katalog genelinde tekrar eden kalıpları önlemek için bölümler arası 3-gram Jaccard benzerlik analizi.",
          },
        ],
      },
      {
        title: { en: "Hybrid synthesis & FFmpeg mastering", tr: "Hibrit ses sentezi ve FFmpeg mastering" },
        body: {
          en: "VOICES.json configures four calm narrators across local and cloud engines: Clara and Arthur Soft 1 run locally and free via Kokoro v1.0, while Lily and Brian support ElevenLabs narration when needed. build_episode.py renders narration and ambience as separate, duration-matched stems so the iOS app can mix them live.",
          tr: "VOICES.json yerel ve bulut motorlarda dört sakin anlatıcı tanımlar: Clara ve Arthur Soft 1 Kokoro v1.0 ile yerelde ve ücretsiz çalışır; Lily ve Brian gerektiğinde ElevenLabs seslendirmesini destekler. build_episode.py anlatım ve ambiyansı ayrı, süre eşli stem’ler olarak üretir; böylece iOS uygulaması bunları canlı miksleyebilir.",
        },
        bullets: [
          {
            en: "PCM WAV intermediate pipeline avoiding MP3 encoder padding glitches during silence padding and multi-phase concatenation.",
            tr: "Sessizlik ekleme ve çok fazlı birleştirme sırasında MP3 kodlayıcı hatalarını önleyen PCM WAV ara katman hattı.",
          },
          {
            en: "Progressive low-pass softening across Anchor → Settle → Drift, gentle de-harshing for male resonance, multi-layer weighted ambience blending, dissolve tails, and peak-ceiling verification.",
            tr: "Anchor → Settle → Drift fazlarında kademeli low-pass yumuşatma, erkek seste tiz sertliği azaltma, ağırlıklı çok katmanlı ambiyans miksleme, dissolve kuyruğu ve tepe seviye (peak) doğrulaması.",
          },
        ],
      },
      {
        title: { en: "Automated asset pipelines & GPU offloading", tr: "Otomatik varlık hatları ve GPU aktarımı" },
        body: {
          en: "Beyond the control panel, a suite of standalone Python scripts automates large-batch media generation with dry-run modes, resume-safe skipping, and strict catalog schemas so dozens of episodes can be expanded without repetitive manual work.",
          tr: "Kontrol panelinin ötesinde, bağımsız Python betikleri; dry-run modları, kaldığı yerden devam etme ve katı katalog şemalarıyla büyük hacimli medya üretimini otomatikleştirerek onlarca bölümün tekrar eden manuel iş olmadan ölçeklenmesini sağlar.",
        },
        bullets: [
          {
            en: "API-driven audio, SFX & music builders (ElevenLabs): batch scripts generate ambient beds, foley/micro-SFX packs, country music beds, and transition stings directly into structured folders with automatic format normalization.",
            tr: "API tabanlı ses, SFX ve müzik üreticileri (ElevenLabs): toplu betikler ortam döngülerini, mikro-SFX paketlerini, ülke müzik yataklarını ve geçiş seslerini otomatik format normalizasyonuyla doğrudan yapılandırılmış klasörlere yazar.",
          },
          {
            en: "Style-locked artwork automation (BytePlus ModelArk / Seedream): generate_artwork_byteplus.py reads season plans (SEASON_2_PLAN.json, SEASON_3_PLAN.json), attaches a base64 --ref image for consistent visual style, and center-crops outputs to exact 5:4 cover (1080×864) and 4:5 player (864×1080) PNGs.",
            tr: "Stil kilitli görsel otomasyonu (BytePlus ModelArk / Seedream): generate_artwork_byteplus.py sezon planlarını (SEASON_2_PLAN.json, SEASON_3_PLAN.json) okur, görsel tutarlılık için base64 --ref referans görselini ekler ve çıktıları tam 5:4 kapak (1080×864) ve 4:5 player (864×1080) PNG ölçülerine kırpar.",
          },
          {
            en: "Cloud GPU offloading (Google Colab): colab_build_voices.ipynb packs scripts and custom blended voice tensors into a lightweight zip, renders multi-voice narration stems on CUDA T4 GPUs with Google Drive persistence, and applies the exact same FFmpeg mastering chain as the local builder.",
            tr: "Bulut GPU aktarımı (Google Colab): colab_build_voices.ipynb senaryoları ve özel harmanlanmış ses tensörlerini hafif bir zip paketinde toplar; Google Drive kalıcılığıyla CUDA T4 GPU üzerinde çoklu anlatıcı stem’lerini yerel FFmpeg mastering zinciriyle birebir üretir.",
          },
        ],
      },
      {
        title: { en: "Validation & Cloudflare R2 delivery", tr: "Doğrulama ve Cloudflare R2 dağıtımı" },
        body: {
          en: "run_pipeline.py orchestrates QA, catalog publishing, schema checks (validate_catalog.py), incremental CDN staging (package_cdn.py → cdn-dist/), and SHA-256-tracked uploads to Cloudflare R2 (upload_r2.py)—skipping unchanged assets automatically so releases stay fast and predictable.",
          tr: "run_pipeline.py; QA, katalog güncelleme, şema doğrulama (validate_catalog.py), artımlı CDN paketleme (package_cdn.py → cdn-dist/) ve SHA-256 takipli Cloudflare R2 yüklemesini (upload_r2.py) tek hatta bağlar; değişmeyen varlıkları otomatik atlayarak yayınları hızlı ve öngörülebilir tutar.",
        },
      },
    ],
    limitations: [
      {
        en: "Runs strictly as a local single-user production workstation (127.0.0.1); not designed as a multi-tenant cloud CMS.",
        tr: "Yalnızca yerel ve tek kullanıcılı üretim istasyonu (127.0.0.1) olarak çalışır; çok kiracılı bir bulut CMS olarak tasarlanmamıştır.",
      },
      {
        en: "Full human listening review on headphones and speaker remains a required manual gate before publishing any new episode.",
        tr: "Yeni bölümler yayınlanmadan önce kulaklık ve hoparlörde insan dinleme onayı zorunlu bir manuel kontrol kapısı olarak korunur.",
      },
    ],
    links: [
      { label: { en: "Moon Ticket (iOS app)", tr: "Moon Ticket (iOS uygulaması)" }, href: "/projects/moonticket" },
      { label: { en: "Live website", tr: "Canlı site" }, href: "https://moonticket.bugragormus.dev", external: true },
    ],
  },
  {
    slug: "nalburos",
    name: "NalburOS",
    category: "applied",
    domain: { en: "POS & Inventory PWA", tr: "POS ve Stok PWA" },
    status: { en: "Live · Active development", tr: "Canlı · Aktif geliştirme" },
    year: "2026",
    role: { en: "Product & full-stack architecture", tr: "Ürün ve full-stack mimari" },
    stack: [
      "Next.js 15",
      "TypeScript",
      "Supabase",
      "PostgreSQL / RLS",
      "IndexedDB",
      "Cloudflare Workers",
      "Zod",
    ],
    accentBg: "#FFFFFF",
    accentText: "#181818",
    tagline: {
      en: "Offline-first hardware-store inventory, POS, and credit-ledger system with immutable stock accounting.",
      tr: "Değiştirilemez stok hareket defteriyle çevrimdışı çalışan nalbur stok, kasa ve cari hesap sistemi.",
    },
    summary: {
      en: "Built for real hardware-retail realities: multi-barcode SKUs, unit conversions, FX-adjusted margin warnings, weighted average cost (WAC), supplier-linked bulk stock entry, partial returns, GİB e-Arşiv Portal prep, and IndexedDB offline sync backed by multi-tenant Supabase RLS.",
      tr: "Hırdavat perakendesinin gerçekleri için tasarlandı: çoklu barkod, birim dönüşümü, kur bazlı marj uyarısı, Ağırlıklı Ortalama Maliyet (WAC), tedarikçi bağlantılı toplu mal kabul, kısmi iade, GİB e-Arşiv Portal hazırlık çıktısı ve çoklu kiracılı Supabase RLS destekli çevrimdışı senkronizasyon.",
    },
    highlights: [
      { label: { en: "Arithmetic", tr: "Aritmetik" }, value: "BigInt / kuruş" },
      { label: { en: "Isolation", tr: "İzolasyon" }, value: "org_id + RLS" },
      { label: { en: "Sync", tr: "Senkron" }, value: "Offline-first PWA" },
    ],
    heroMedia: {
      src: "/work/nalburos/pos.webp",
      alt: { en: "NalburOS point-of-sale interface with quick sale buttons and barcode search", tr: "Barkod arama ve hızlı satış tuşlarıyla NalburOS kasa ekranı" },
      width: 1500,
      height: 940,
    },
    gallery: [
      { src: "/work/nalburos/pos.webp", alt: { en: "NalburOS quick-sale POS view", tr: "NalburOS hızlı satış ekranı" }, caption: { en: "Quick-sale POS", tr: "Hızlı satış kasası" }, width: 1500, height: 940 },
      { src: "/work/nalburos/report.webp", alt: { en: "NalburOS end-of-day financial report", tr: "NalburOS gün sonu ve kasa raporu" }, caption: { en: "End-of-day report", tr: "Gün sonu raporu" }, width: 1500, height: 940 },
    ],
    sections: [
      {
        title: { en: "Key engineering rules", tr: "Temel mühendislik kuralları" },
        body: {
          en: "Every sale, return, and adjustment writes an append-only row in stock_movements rather than mutating a counter in place. Monetary values use integer kuruş / NUMERIC(14,4) instead of floating-point numbers, and every table is strictly isolated per store with org_id and PostgreSQL Row Level Security.",
          tr: "Her satış, iade ve sayım farkı doğrudan sayaç değiştirmek yerine stock_movements tablosuna ekleme-yalnızca (append-only) satır olarak yazılır. Para hesabında float yerine tam sayı kuruş / NUMERIC(14,4) kullanılır ve her tablo org_id ile PostgreSQL Row Level Security (RLS) üzerinden kiracı bazlı izole edilir.",
        },
      },
      {
        title: { en: "Real hardware-store workflows", tr: "Gerçek nalbur iş akışları" },
        body: {
          en: "Designed around day-to-day counter speed, pricing protection, and clear role separation.",
          tr: "Günlük tezgâh hızı, fiyat/marj koruması ve net rol ayrımı etrafında şekillendirildi.",
        },
        bullets: [
          {
            en: "Supplier-linked bulk stock entry with barcode quick-add, Excel/CSV paste, inline new product creation, live WAC calculation, and one-click 40×20mm shelf labels.",
            tr: "Barkod okutma, Excel/CSV yapıştırma, modal içi yeni ürün ekleme, canlı WAC hesabı, tedarikçi cari borçlandırma ve tek tıkla 40×20mm raf etiketi basımıyla toplu mal kabul.",
          },
          {
            en: "Counter flexibility: partial item returns, ad-hoc quick items for unbarcoded parts, default tradesman discounts, mixed payments, and 58/80mm thermal bilgi fişi.",
            tr: "Tezgâh esnekliği: kısmi kalem iadesi, barkodsuz ürünler için muhtelif kalem, sabit usta iskontosu, karma ödeme ve 58/80mm termal bilgi fişi.",
          },
          {
            en: "GİB e-Arşiv Portal preparation modal with copy buttons, VAT breakdown, partial-return net totals, VKN/TCKN checks, CSV export, and cross-device invoiced status tracking.",
            tr: "Tek tıkla kopyalanabilen GİB e-Arşiv Portal hazırlık çıktısı: KDV kırılımı, kısmi iade düşülmüş net tutar, VKN/TCKN kontrolü, CSV indirme ve cihazlar arası Faturalandı takibi.",
          },
          {
            en: "Owner/cashier privacy separation, invite-code team onboarding, WhatsApp statements/quotes/low-stock orders, and Z physical cash count.",
            tr: "Patron / kasiyer gizlilik ayrımı, davet koduyla ekip ekleme, WhatsApp ekstre/teklif/kritik stok siparişi ve gün sonu fiziksel kasa sayımı (Z farkı).",
          },
        ],
      },
    ],
    limitations: [
      {
        en: "Thermal slips are non-fiscal informational receipts (Bilgi Fişi); official ÖKC slips or e-Arşiv/e-Fatura documents are issued separately.",
        tr: "Termal fişler mali değeri olmayan Bilgi Fişi niteliğindedir; resmi ÖKC fişi veya e-Arşiv/e-Fatura ayrıca düzenlenir.",
      },
    ],
    links: [
      {
        label: { en: "Live demo", tr: "Canlı demo" },
        href: "https://nalburos.bugragormus.dev",
        external: true,
      },
    ],
  },
  {
    slug: "ai-cyberchef",
    name: "AI CyberChef",
    category: "applied",
    domain: {
      en: "Developer Tool · Privacy-First Web App",
      tr: "Geliştirici Aracı · Gizlilik Odaklı Web",
    },
    status: {
      en: "v2.1 · Live · Open source (MIT)",
      tr: "v2.1 · Canlı · Açık kaynak (MIT)",
    },
    year: "2026",
    role: {
      en: "Architecture, client-side engine, hybrid AI layer & UI",
      tr: "Mimari, tarayıcı içi motor, hibrit AI katmanı ve arayüz",
    },
    stack: [
      "Next.js 15",
      "TypeScript",
      "Tailwind CSS v4",
      "Cloudflare Workers",
      "vinext",
      "Vercel AI SDK",
      "Zod",
      "fflate",
      "Web Crypto API",
    ],
    accentBg: "#F8F8F6",
    accentText: "#181818",
    tagline: {
      en: "Natural-language recipe builder inspired by GCHQ CyberChef—AI plans the chain, your browser transforms the data locally.",
      tr: "GCHQ CyberChef’ten ilham alan doğal dil tarif oluşturucu — AI zinciri kurar, tarayıcınız veriyi yerelde işler.",
    },
    summary: {
      en: "Zero-raw-payload-exfiltration data transformation workbench running on Cloudflare Workers. Features 25 browser-side operations (Base64, Gzip/Deflate, Regex, JSON, JWT, YAML, CSV, XML, ROT13, SHA-256/512, secret redaction), inline step-by-step diff view, drag-and-drop pipeline editing, BYOK Gemini mode with an offline deterministic fallback, ⌘K command palette, URL hash sharing, and one-click export to official GCHQ CyberChef.",
      tr: "Cloudflare Workers üzerinde çalışan, ham veriyi dışarı çıkarmayan veri dönüştürme çalışma alanı. 25 tarayıcı içi operasyon (Base64, Gzip/Deflate, Regex, JSON, JWT, YAML, CSV, XML, ROT13, SHA-256/512, sır maskeleme), adım içi diff görünümü, sürükle-bırak tarif düzenleme, çevrimdışı kural tabanlı yedekli BYOK Gemini modu, ⌘K komut paleti, URL hash paylaşımı ve resmi GCHQ CyberChef’e tek tık aktarım sunar.",
    },
    highlights: [
      { label: { en: "Browser operations", tr: "Tarayıcı operasyonu" }, value: "25" },
      { label: { en: "Worker startup", tr: "Worker açılışı" }, value: "31 ms" },
      { label: { en: "Unit tests", tr: "Birim test" }, value: "8 / 8 pass" },
      { label: { en: "Raw payload sent", tr: "Gönderilen ham veri" }, value: "0 B" },
    ],
    heroMedia: {
      src: "/work/ai-cyberchef/workbench.webp",
      alt: {
        en: "AI CyberChef warm alabaster workbench showing Broken Log + Base64 + Gzip decoded into syntax-highlighted JSON with inline Diff expanded",
        tr: "Bozuk Log + Base64 + Gzip örneğinin açık Diff sekmesi ve renklendirilmiş JSON çıktısıyla AI CyberChef arayüzü",
      },
      caption: {
        en: "AI CyberChef v2.1 — 3-column hairline workbench with inline Diff and syntax-highlighted JSON output.",
        tr: "AI CyberChef v2.1 — satır içi Diff ve renklendirilmiş JSON çıktısıyla 3 sütunlu çalışma alanı.",
      },
      width: 1024,
      height: 640,
    },
    gallery: [
      {
        src: "/work/ai-cyberchef/workbench.webp",
        alt: {
          en: "AI CyberChef 3-column pipeline with inline diff expanded",
          tr: "Satır içi diff açık halde AI CyberChef 3 sütunlu tarif zinciri",
        },
        caption: {
          en: "Broken Log + Base64 + Gzip pipeline with step-level Diff",
          tr: "Bozuk Log + Base64 + Gzip zinciri ve adım bazlı Diff",
        },
        width: 1024,
        height: 640,
      },
      {
        src: "/work/ai-cyberchef/jwt.webp",
        alt: {
          en: "AI CyberChef JWT Token Inspector with live expiration countdown badge",
          tr: "Canlı süre geri sayım rozetiyle AI CyberChef JWT Token Inspector",
        },
        caption: {
          en: "JWT Token Inspector with live expiration countdown",
          tr: "Canlı süre geri sayım rozetiyle JWT Token çözme",
        },
        width: 1024,
        height: 640,
      },
    ],
    sections: [
      {
        title: { en: "Privacy architecture", tr: "Gizlilik mimarisi" },
        body: {
          en: "Built around one strict invariant: raw logs, tokens, and files never leave the browser. When building a recipe with AI, only the user’s natural-language prompt, active locale (EN/TR), and anonymous structural format flags (e.g. hasJwt, hasBase64, hasGzipInBase64) are sent to /api/recipe.",
          tr: "Tek bir katı kural üzerine kuruldu: ham loglar, token’lar ve dosyalar tarayıcı dışına asla çıkmaz. AI ile tarif oluştururken /api/recipe endpoint’ine yalnızca kullanıcının doğal dil komutu, aktif dil (EN/TR) ve anonim yapı sinyalleri (hasJwt, hasBase64, hasGzipInBase64 gibi) gönderilir.",
        },
        bullets: [
          {
            en: "Zero arbitrary code execution: AI responses are strictly validated with Zod against the registered operation catalog—no eval or generated JavaScript.",
            tr: "Rastgele kod çalıştırma yok: AI yanıtları Zod şemasıyla kayıtlı operasyon kataloğuna karşı doğrulanır; eval veya üretilmiş JS çalıştırılmaz.",
          },
          {
            en: "Three-tier planning: optional server Gemini key with IP rate limiting, browser-only BYOK key (localStorage), and a deterministic offline EN/TR heuristic fallback.",
            tr: "Üç katmanlı planlama: IP limitli sunucu Gemini anahtarı, tarayıcı içi BYOK anahtarı (localStorage) ve çevrimdışı deterministik EN/TR kural tabanlı planlayıcı.",
          },
        ],
      },
      {
        title: { en: "Workbench & edge deployment", tr: "Çalışma alanı ve edge dağıtımı" },
        body: {
          en: "All 25 operations execute in browser memory via Web APIs and fflate, with lossless binary carriers for Base64→Gzip pipelines, per-step timing in milliseconds, inline line-level diffs, drag-and-drop reordering, a ⌘K command palette, client-side #recipe= URL sharing, and one-click export to official GCHQ CyberChef.",
          tr: "25 operasyonun tamamı Web API’leri ve fflate ile tarayıcı belleğinde çalışır: Base64→Gzip zincirleri için kayıpsız ikili taşıma, milisaniye bazlı adım süresi, satır içi diff, sürükle-bırak sıralama, ⌘K komut paleti, #recipe= URL paylaşımı ve resmi GCHQ CyberChef’e tek tık aktarım.",
        },
      },
    ],
    limitations: [
      {
        en: "Independent MIT open-source project inspired by GCHQ CyberChef; not affiliated with or endorsed by GCHQ.",
        tr: "GCHQ CyberChef’ten ilham alan bağımsız, MIT lisanslı açık kaynak projedir; GCHQ ile bağlantılı değildir.",
      },
      {
        en: "Live deployment runs the offline local planner by default; users can enable Gemini AI anytime via BYOK (localStorage) without sending raw payloads.",
        tr: "Canlı yayın varsayılan olarak çevrimdışı yerel planlayıcıyla çalışır; kullanıcılar ham veri göndermeden BYOK (localStorage) ile dilediğinde Gemini AI modunu açabilir.",
      },
    ],
    links: [
      {
        label: { en: "Live app", tr: "Canlı uygulama" },
        href: "https://cyberchef.bugragormus.dev",
        external: true,
      },
      {
        label: { en: "GitHub repository", tr: "GitHub reposu" },
        href: "https://github.com/bugragormus/ai-cyberchef",
        external: true,
      },
    ],
  },
  {
    slug: "padok",
    name: "Padok",
    category: "ai-research",
    domain: { en: "Data Analytics · Static MVP", tr: "Veri Analitiği · Statik MVP" },
    status: { en: "Live static MVP", tr: "Canlı statik MVP" },
    year: "2026",
    role: { en: "Data modeling & GitHub Pages app", tr: "Veri modelleme ve GitHub Pages uygulaması" },
    stack: ["Python", "SQLite", "JavaScript", "GitHub Actions"],
    tagline: {
      en: "Explainable Gazi Derby prep-race analytics covering 2020–2025 historical route reports.",
      tr: "2020–2025 raporlarıyla açıklanabilir Gazi Koşusu hazırlık yarışı analizi.",
    },
    summary: {
      en: "Displays route participation—including non-participation as a signal—alongside historical race outcomes rather than hiding logic inside a black-box score.",
      tr: "Kara kutu bir skor yerine hazırlık koşusu katılımlarını (katılmama bilgisi dahil) geçmiş yarış sonuçlarıyla yan yana sunar.",
    },
    sections: [
      {
        title: { en: "Approach", tr: "Yaklaşım" },
        body: {
          en: "Normalized SQLite ingestion feeds static JSON artifacts deployed through GitHub Actions to GitHub Pages.",
          tr: "Normalize edilmiş SQLite verileri, GitHub Actions ile üretilen statik JSON çıktıları üzerinden GitHub Pages’te sunulur.",
        },
      },
    ],
    links: [
      { label: { en: "Live site", tr: "Canlı site" }, href: "https://bugragormus.github.io/Padok/", external: true },
      { label: { en: "GitHub", tr: "GitHub" }, href: "https://github.com/bugragormus/Padok", external: true },
    ],
  },
  {
    slug: "stock-tracking",
    name: "Indistock",
    category: "applied",
    domain: { en: "SaaS · Automation & Dashboard", tr: "SaaS · Otomasyon ve Panel" },
    status: { en: "Live web app", tr: "Canlı web uygulaması" },
    year: "2026",
    role: { en: "Full-stack, backend & bot", tr: "Full-stack, backend ve bot" },
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Docker",
      "Tailwind CSS",
      "Telegram Bot",
    ],
    tagline: {
      en: "Live stock and price-drop monitor with deduplicated polling, instant Telegram alerts, and a web dashboard across six Inditex brands.",
      tr: "Altı Inditex markasında tekilleştirilmiş tarama, anlık Telegram bildirimi ve web paneli sunan canlı stok ve fiyat indirimi takip platformu.",
    },
    summary: {
      en: "Polls each shared product URL once per cycle with a hybrid fast-HTTP and headless browser engine, guards price-drop alerts with strict numeric validation, and combines user accounts, credit/VIP tiers, and deep-linked Telegram notifications.",
      tr: "Hibrit hızlı HTTP ve headless tarayıcı motoruyla aynı ürün bağlantısını döngüde tek sefer tarar, fiyat indirimi alarmlarını sayısal doğrulamayla korur; hesap, kredi/VIP yönetimi ve eşleştirilmiş Telegram bildirimleriyle çalışır.",
    },
    highlights: [
      { label: { en: "Brands", tr: "Marka" }, value: "6 Inditex" },
      { label: { en: "Alerts", tr: "Bildirim" }, value: "Stock & price" },
      { label: { en: "Polling", tr: "Tarama" }, value: "Deduplicated" },
    ],
    sections: [
      {
        title: { en: "Architecture & Reliability", tr: "Mimari ve Dayanıklılık" },
        body: {
          en: "Built on FastAPI and PostgreSQL with an isolated background worker option and low-memory browser safeguards for container deployments. Shared product URLs are deduplicated per cycle, while a hybrid fast-HTTP and browser fallback flow keeps checks responsive.",
          tr: "FastAPI ve PostgreSQL üzerine kurulu sistem, web sunucusundan ayrılabilen bağımsız worker ve düşük bellekli tarayıcı kısıtlamalarıyla konteyner ortamında kararlı çalışır. Ortak ürün URL’leri döngü başına tekilleştirilir; hibrit hızlı HTTP ve tarayıcı yedeği akışı tepki süresini kısaltır.",
        },
      },
      {
        title: { en: "Accurate Price & Stock Alerts", tr: "Doğru Fiyat ve Stok Alarmları" },
        body: {
          en: "Numeric price comparison prevents false discount alerts and preserves the last valid price during transient fetch failures. Users connect their Telegram account via deep-link codes to receive size-level restock and real price-drop notifications with discount percentages.",
          tr: "Sayısal fiyat karşılaştırması hatalı indirim alarmlarını önler ve geçici okuma hatalarında son geçerli fiyatı korur. Kullanıcılar Telegram hesaplarını deep-link koduyla bağlayarak beden bazlı stok ve indirim oranını içeren gerçek fiyat düşüşü bildirimleri alır.",
        },
      },
      {
        title: { en: "Accounts, Tiers & Checkout Flow", tr: "Hesap, Paket ve Ödeme Akışı" },
        body: {
          en: "Includes session/email/Google authentication, credit packages and VIP tier management, an admin dashboard, transactional email support, and an integrated 3D Secure iFrame payment & webhook architecture.",
          tr: "Oturum, e-posta ve Google giriş desteği, kredi paketi ve VIP üyelik yönetimi, yönetim paneli, e-posta altyapısı ve entegre 3D Secure iFrame ödeme/webhook mimarisi içerir.",
        },
      },
    ],
    links: [
      { label: { en: "Visit site", tr: "Siteye git" }, href: "https://indistock.bugragormus.dev", external: true },
    ],
  },
  {
    slug: "finance-report",
    name: "Finance Report Engine",
    category: "applied",
    domain: { en: "Data Tool · Streamlit", tr: "Veri Aracı · Streamlit" },
    status: { en: "Public", tr: "Açık kaynak" },
    year: "2025",
    role: { en: "Python developer", tr: "Python geliştirici" },
    stack: ["Python", "Streamlit"],
    tagline: {
      en: "Focused Streamlit web interface for reviewing and summarizing financial reports.",
      tr: "Finansal raporları incelemek ve özetlemek için Streamlit tabanlı web arayüzü.",
    },
    summary: {
      en: "Compact reporting tool written in Python with modular configuration.",
      tr: "Modüler yapılandırmaya sahip Python tabanlı raporlama aracı.",
    },
    sections: [],
    links: [
      { label: { en: "GitHub", tr: "GitHub" }, href: "https://github.com/bugragormus/Finance-Report", external: true },
    ],
  },
  {
    slug: "fabriebank",
    name: "FabrieBank",
    category: "applied",
    domain: { en: "Backend · Internship", tr: "Backend · Staj" },
    status: { en: "Public", tr: "Açık kaynak" },
    year: "2023",
    role: { en: "Software Developer Intern (VakıfBank)", tr: "Yazılım Geliştirme Stajyeri (VakıfBank)" },
    stack: ["C#", ".NET", "PostgreSQL"],
    tagline: {
      en: "Layered banking application separating API, admin, business logic, and data access layers.",
      tr: "API, yönetim, iş mantığı ve veri erişim katmanlarını ayıran katmanlı bankacılık uygulaması.",
    },
    summary: {
      en: "Developed during the 2023 summer internship at Türkiye Vakıflar Bankası T.A.O.",
      tr: "2023 yaz stajında Türkiye Vakıflar Bankası T.A.O. bünyesinde geliştirildi.",
    },
    sections: [],
    links: [
      { label: { en: "GitHub", tr: "GitHub" }, href: "https://github.com/bugragormus/FabrieBank", external: true },
    ],
  },
  {
    slug: "troysarl",
    name: "Troysarl",
    category: "applied",
    domain: { en: "Web Portal", tr: "Web Portalı" },
    status: { en: "Live website", tr: "Canlı site" },
    year: "2026",
    role: { en: "Full-stack web developer", tr: "Full-stack web geliştirici" },
    stack: ["Next.js 15", "TypeScript", "Supabase", "Cloudinary"],
    tagline: {
      en: "Production client web portal live at troysarl.com.",
      tr: "troysarl.com adresinde yayında olan müşteri web portalı.",
    },
    summary: {
      en: "Responsive Next.js frontend backed by Supabase, Cloudinary media delivery, and automated tests.",
      tr: "Supabase, Cloudinary medya dağıtımı ve otomatik testlerle desteklenen Next.js uygulaması.",
    },
    sections: [],
    links: [
      { label: { en: "Visit site", tr: "Siteye git" }, href: "https://troysarl.com", external: true },
    ],
  },
  {
    slug: "prompt-ledger",
    name: "PromptLedger",
    category: "products",
    domain: { en: "AI Registry · Web App", tr: "AI Kayıt Paneli · Web Uygulaması" },
    status: { en: "v1.2 · Live on Cloudflare", tr: "v1.2 · Cloudflare’de yayında" },
    year: "2026",
    role: {
      en: "Product design, React SPA, Cloudflare Worker API & D1 schema",
      tr: "Ürün tasarımı, React SPA, Cloudflare Worker API ve D1 şeması",
    },
    stack: ["React 19", "TypeScript", "Tailwind CSS v4", "Cloudflare Workers", "Hono", "D1 (SQLite)", "GitHub OAuth", "Zod", "Vitest"],
    tagline: {
      en: "Lightweight AI Model & Prompt Registry for small teams and indie developers — inspired by GCHQ Bailo, without the enterprise bloat.",
      tr: "Küçük ekipler ve indie geliştiriciler için kurumsal şişkinlikten arındırılmış hafif AI Model ve Prompt kayıt paneli — GCHQ Bailo’dan ilham alınmıştır.",
    },
    summary: {
      en: "Track which model, thinking_level, prompt version, eval score, HTTP 400 guardrail status, and monthly cost power every AI feature in your product. Runs at $0 on Cloudflare Workers + D1 with instant unauthenticated demo sandbox, GitHub OAuth sync, unified/side-by-side diffs, custom models, and Bailo-compatible JSON export.",
      tr: "Ürününüzdeki her AI özelliğinde hangi modelin, thinking_level ayarının, prompt sürümünün, eval skorunun, HTTP 400 guardrail durumunun ve aylık maliyetin çalıştığını tek panelde takip edin. Cloudflare Workers + D1 üzerinde $0 maliyetle çalışır; girişsiz demo sandbox, GitHub OAuth senkronu, yan yana diff, özel model ekleme ve Bailo-uyumlu JSON dışa aktarımı sunar.",
    },
    accentBg: "#0B0D11",
    accentText: "#F3F4F6",
    heroMedia: {
      src: "/work/prompt-ledger/dashboard-dark.webp",
      alt: {
        en: "PromptLedger dark mode overview dashboard with KPI strip and active HTTP 400 warning banner",
        tr: "PromptLedger koyu tema özet paneli: KPI şeridi ve aktif HTTP 400 uyarı bandı",
      },
      caption: {
        en: "PromptLedger Overview — live HTTP 400 guardrail detection on Gemini 4 configs.",
        tr: "PromptLedger Genel Bakış — Gemini 4 yapılandırmalarında canlı HTTP 400 tespiti.",
      },
      width: 1024,
      height: 640,
    },
    gallery: [
      {
        src: "/work/prompt-ledger/dashboard-dark.webp",
        alt: { en: "PromptLedger dashboard overview", tr: "PromptLedger özet paneli" },
        caption: { en: "Overview & HTTP 400 traps", tr: "Özet ve HTTP 400 uyarıları" },
        width: 1024,
        height: 640,
      },
      {
        src: "/work/prompt-ledger/prompts-diff.webp",
        alt: { en: "Side-by-side prompt version diff with inline eval scores", tr: "Satır içi eval skorlu yan yana prompt diff görünümü" },
        caption: { en: "Side-by-side diff & eval scores", tr: "Yan yana diff ve eval skorları" },
        width: 1024,
        height: 640,
      },
      {
        src: "/work/prompt-ledger/model-matrix.webp",
        alt: { en: "Model reference matrix with local MLX/Ollama and custom models", tr: "Yerel MLX/Ollama ve özel model destekli model matrisi" },
        caption: { en: "Model matrix & custom models", tr: "Model matrisi ve özel modeller" },
        width: 1024,
        height: 640,
      },
      {
        src: "/work/prompt-ledger/cost-chart.webp",
        alt: { en: "Monthly token cost simulator and stacked bar comparison chart", tr: "Aylık token maliyet simülatörü ve karşılaştırma grafiği" },
        caption: { en: "Monthly cost simulator", tr: "Aylık maliyet simülatörü" },
        width: 1024,
        height: 640,
      },
    ],
    highlights: [
      { label: { en: "Edge startup", tr: "Edge başlatma" }, value: "5–16 ms" },
      { label: { en: "Main JS bundle", tr: "Ana JS paketi" }, value: "425 kB" },
      { label: { en: "Unit tests", tr: "Birim testleri" }, value: "12 / 12" },
      { label: { en: "Infra cost", tr: "Altyapı maliyeti" }, value: "$0 / mo" },
    ],
    sections: [
      {
        title: { en: "The problem", tr: "Problem" },
        body: {
          en: "Enterprise ML governance tools like GCHQ Bailo are built for large organizations with MongoDB stacks, approval committees, and RBAC matrices. Solo developers and small studios just need one fast place to see which model, thinking level, prompt version, and cost run inside each AI feature—and catch breaking API mistakes before shipping.",
          tr: "GCHQ Bailo gibi kurumsal ML yönetişim araçları MongoDB yığınları, onay komiteleri ve karmaşık rol matrisleriyle büyük kurumlara hitap eder. Tek geliştiriciler ve küçük stüdyoların ihtiyacı ise her AI özelliğinde hangi modelin, thinking seviyesinin, prompt sürümünün ve maliyetin çalıştığını 10 saniyede görüp kırıcı API hatalarını yayına çıkmadan yakalamaktır.",
        },
      },
      {
        title: { en: "Architecture & reliability", tr: "Mimari ve güvenilirlik" },
        body: {
          en: "Deployed as a single Cloudflare Worker serving static React 19 SPA assets alongside a Hono REST API backed by Cloudflare D1 (SQLite). Authentication uses GitHub OAuth with CSRF state cookies and HMAC-SHA256 signed HttpOnly session cookies. Logged-out visitors land directly on a populated demo workspace with localStorage sandbox editing; first-time signed-in users can import the demo workspace to D1 with one click via a batched, ID-remapped POST /api/import endpoint.",
          tr: "Statik React 19 SPA varlıklarını ve Cloudflare D1 (SQLite) destekli Hono REST API’yi tek bir Cloudflare Worker altında sunar. Kimlik doğrulama CSRF korumalı GitHub OAuth ve HMAC-SHA256 imzalı HttpOnly oturum çereziyle çalışır. Giriş yapmamış ziyaretçiler doğrudan dolu bir demo alanında localStorage sandbox ile deneyebilir; ilk kez giriş yapan kullanıcılar tek tıkla demo projelerini D1 bulutuna aktarabilir.",
        },
        bullets: [
          {
            en: "Live Gemini 4 guardrail engine flags HTTP 400 traps (thinking_budget, MINIMAL, XHIGH on gemini-4-carbon), parallel tool signature order, continuation stability, and caching prefix thresholds (< 4,096 tokens).",
            tr: "Canlı Gemini 4 guardrail motoru HTTP 400 tuzaklarını (thinking_budget, MINIMAL, gemini-4-carbon üzerinde XHIGH), paralel tool signature sırasını, continuation sabitliğini ve 4.096 token cache eşiklerini anlık yakalar.",
          },
          {
            en: "Prompt versioning with unified/side-by-side diff, inline eval status/score/notes (pass/fail, 0–100), one-click Activate, and copy-ready Interactions API snippets (Python & TypeScript).",
            tr: "Birleşik/yan yana diff, satır içi eval durumu/skoru/notu (geçti/başarısız, 0–100), tek tıkla aktif etme ve kopyalamaya hazır Interactions API kod parçaları (Python ve TypeScript).",
          },
          {
            en: "Multi-provider support: Gemini 4 reference matrix, Local (MLX / Ollama) $0 preset, custom user-defined models, ⌘K command palette, full EN/TR i18n, and Bailo-compatible JSON export.",
            tr: "Çoklu sağlayıcı desteği: Gemini 4 referans matrisi, Local (MLX / Ollama) $0 hazır ayarı, kullanıcı tanımlı özel modeller, ⌘K komut paleti, tam EN/TR desteği ve Bailo-uyumlu JSON dışa aktarımı.",
          },
        ],
      },
    ],
    limitations: [
      {
        en: "No live LLM eval runner yet—prompt eval scores are lightweight manual snapshots to keep v1 free of stored user API keys.",
        tr: "Henüz canlı LLM eval çalıştırıcısı yok; v1’de kullanıcı API anahtarı saklamamak için eval skorları hafif manuel kayıtlar olarak tutulur.",
      },
      {
        en: "Integrates with the Bailo ecosystem via Bailo-compatible JSON export rather than syncing to a live enterprise Bailo server.",
        tr: "Canlı bir kurumsal Bailo sunucusuna bağlanmak yerine Bailo-uyumlu JSON dışa aktarımıyla köprü kurar.",
      },
    ],
    links: [
      { label: { en: "Open live app", tr: "Uygulamayı aç" }, href: "https://ledger.bugragormus.dev", external: true },
      { label: { en: "View source on GitHub", tr: "GitHub’da incele" }, href: "https://github.com/bugragormus/prompt-ledger", external: true },
    ],
  },
];

export const archiveList = [
  { name: "Feature-Extraction-ResNet-SVM", year: "2024", label: { en: "Research notebooks", tr: "Araştırma defterleri" } },
  { name: "Data-Analysis-and-Machine-Learning-Template", year: "2025", label: { en: "Streamlit template", tr: "Streamlit şablonu" } },
  { name: "DerinOgrenmeFinal", year: "2024", label: { en: "Coursework (group)", tr: "Ders projesi (grup)" } },
  { name: "OpenCV_Template_Mapping", year: "2023", label: { en: "Coursework (pair)", tr: "Ders projesi (ikili)" } },
];

export const retinalChartRows = [
  { label: "InceptionV3", value: 93.25 },
  { label: "ResNet50 + RBF-SVM", value: 88.40 },
  { label: "Custom CNN", value: 74.66 },
  { label: "ResNet50v2 + GBDT", value: 72.10 },
  { label: "DT / Random Forest", value: 68.50 },
  { label: "Linear SVM", value: 64.20 },
];

export function t(val: LocalizedText, locale: Locale): string {
  return val[locale];
}

export function getProject(slug: string): ProjectItem | undefined {
  return projectsData.find((p) => p.slug === slug);
}
