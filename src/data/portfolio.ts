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
    en: "Software Engineer & Independent Developer",
    tr: "Yazılım Mühendisi ve Bağımsız Geliştirici",
  },
  nav: {
    work: { en: "Work", tr: "Projeler" },
    about: { en: "About", tr: "Hakkımda" },
    contact: { en: "Contact", tr: "İletişim" },
  },
  hero: {
    headline: {
      en: "Building software at the intersection of AI, engineering and product.",
      tr: "Yapay zekâ, mühendislik ve ürün kesişiminde yazılım geliştiriyorum.",
    },
    subcopy: {
      en: "I build native desktop and mobile apps, applied AI systems, and independent software products. Currently pursuing an MSc in Artificial Intelligence at USI in Switzerland.",
      tr: "Yerel masaüstü ve mobil uygulamalar, uygulamalı yapay zekâ sistemleri ve bağımsız yazılım ürünleri geliştiriyorum. İsviçre’de USI’da Yapay Zekâ yüksek lisansı yapıyorum.",
    },
    selectedWork: { en: "Selected work", tr: "Seçili işler" },
    resume: { en: "Résumé", tr: "Özgeçmiş" },
    contact: { en: "Contact", tr: "İletişim" },
  },
  home: {
    selectedTitle: { en: "Selected work", tr: "Seçili projeler" },
    moreTitle: { en: "More products", tr: "Diğer ürünler" },
    allWorkLink: { en: "Browse all work", tr: "Tüm projelere git" },
    experienceTitle: { en: "Experience & education", tr: "Deneyim ve eğitim" },
    introTitle: { en: "About", tr: "Kısaca" },
    introBody: {
      en: "I work across applied AI infrastructure, computer vision, native macOS/mobile development, and data systems. I prefer small, fast feedback loops—benchmarking early, building clean interfaces, and documenting real limits honestly.",
      tr: "Uygulamalı yapay zekâ altyapısı, bilgisayarlı görü, yerel macOS/mobil geliştirme ve veri sistemleri üzerine çalışıyorum. Hızlı ölçüm döngülerini, sade arayüzleri ve gerçek sınırları açıkça belgelemeyi önemsiyorum.",
    },
    moreAbout: { en: "Read more about me", tr: "Hakkımda daha fazlası" },
    contactTitle: {
      en: "Interested in working together?",
      tr: "Birlikte çalışmak ister misin?",
    },
    contactBody: {
      en: "Open to conversations about software engineering roles, applied AI projects, and product collaborations.",
      tr: "Yazılım mühendisliği pozisyonları, uygulamalı yapay zekâ çalışmaları ve ürün iş birlikleri için yazabilirsin.",
    },
    caseStudyLink: { en: "Read case study", tr: "İncele" },
  },
  workPage: {
    title: { en: "Work", tr: "Projeler" },
    subtitle: {
      en: "Independent products, applied AI systems, research benchmarks, and engineering tools.",
      tr: "Bağımsız ürünler, uygulamalı yapay zekâ sistemleri, araştırma ölçümleri ve mühendislik araçları.",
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
      en: "I’m Buğra Görmüş, a software engineer and independent developer based in Lugano, Switzerland.",
      tr: "Lugano, İsviçre’de yaşayan bir yazılım mühendisi ve bağımsız geliştiriciyim.",
    },
    paragraphs: {
      en: [
        "I’m studying Artificial Intelligence at USI (Università della Svizzera italiana) while building independent software across macOS, iOS, Android, and the web.",
        "Most of my recent work sits where machine learning meets real-world product engineering: running eight local models safely on a single laptop in MyGent, reconstructing lost video edits offline in TakeTrace, and shipping native media software with OnCue and ClipCraft Studio.",
        "Previously, I built production tracking and SQL financial reporting systems at Kale Group and developed a layered C#/.NET banking application during my internship at Türkiye Vakıflar Bankası.",
      ],
      tr: [
        "USI’da (Università della Svizzera italiana) Yapay Zekâ yüksek lisansı yaparken macOS, iOS, Android ve web platformlarında bağımsız yazılımlar geliştiriyorum.",
        "Son çalışmalarımın çoğu makine öğrenmesi ile gerçek ürün mühendisliğinin kesişiminde yer alıyor: MyGent ile tek bir dizüstü bilgisayarda sekiz yerel modeli güvenli şekilde çalıştırmak, TakeTrace ile kayıp video kurgularını çevrimdışı kurtarmak, OnCue ve ClipCraft Studio ile yerel medya uygulamaları yayınlamak.",
        "Daha önce Kale Group’ta üretim takip ve SQL tabanlı finansal raporlama sistemleri üzerinde çalıştım; Türkiye Vakıflar Bankası stajımda ise katmanlı bir C#/.NET bankacılık uygulaması geliştirdim.",
      ],
    },
    experienceTitle: { en: "Experience", tr: "Deneyim" },
    educationTitle: { en: "Education", tr: "Eğitim" },
    focusTitle: { en: "Focus areas", tr: "Odak alanları" },
  },
  contact: {
    title: { en: "Contact", tr: "İletişim" },
    lead: {
      en: "Have a role, a product idea, or a technical question? Send an email directly or prepare a quick draft below.",
      tr: "Bir pozisyon, ürün fikri ya da teknik bir soru için doğrudan e-posta gönderebilir veya aşağıdan hızlı bir taslak hazırlayabilirsin.",
    },
    email: { en: "Email", tr: "E-posta" },
    copy: { en: "Copy", tr: "Kopyala" },
    copied: { en: "Copied", tr: "Kopyalandı" },
    resume: { en: "Résumé (PDF)", tr: "Özgeçmiş (PDF)" },
    draftTitle: { en: "Write a message", tr: "Mesaj yaz" },
    nameLabel: { en: "Name", tr: "Ad" },
    messageLabel: { en: "Message", tr: "Mesaj" },
    sendBtn: { en: "Open email draft", tr: "E-posta taslağını aç" },
    draftNote: {
      en: "Opens your email app with this message pre-filled. Nothing is sent or stored on this site.",
      tr: "Bu mesajla varsayılan e-posta uygulamanı açar. Sitede hiçbir veri saklanmaz veya gönderilmez.",
    },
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
    range: { en: "2025 – 2027", tr: "2025 – 2027" },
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

export const projectsData: ProjectItem[] = [
  {
    slug: "mygent",
    name: "MyGent",
    category: "products",
    featuredRank: 1,
    domain: { en: "Local AI Studio · macOS", tr: "Yerel Yapay Zekâ Stüdyosu · macOS" },
    status: { en: "Active prototype · Public source", tr: "Aktif prototip · Açık kaynak" },
    year: "2026",
    role: {
      en: "Architecture, Python backend, native SwiftUI app & benchmarking",
      tr: "Mimari, Python backend, yerel SwiftUI uygulaması ve ölçümleme",
    },
    stack: ["Swift 6", "SwiftUI", "FastAPI", "SQLite WAL", "MLX", "mflux", "llama.cpp", "mlx-audio"],
    tagline: {
      en: "A native macOS studio orchestrating eight local image, language, vision, upscale, and voice models on 24 GB Apple Silicon.",
      tr: "24 GB birleşik bellekli Apple Silicon Mac’te sekiz yerel görüntü, dil, görme, büyütme ve ses modelini yöneten yerel stüdyo.",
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
        width: 1500,
        height: 980,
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
      { label: { en: "Local models orchestrated", tr: "Yönetilen yerel model" }, value: "8" },
      { label: { en: "30-min mixed soak", tr: "30 dk karma test" }, value: "35 / 35" },
      { label: { en: "Automated tests", tr: "Otomatik testler" }, value: "69 Py · 5 Swift" },
      { label: { en: "Workflow nodes", tr: "İş akışı düğümü" }, value: "22 typed" },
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
          en: "A native Swift 6 / SwiftUI macOS client with 11 workspaces and a pure Canvas visual DAG editor talks over loopback (127.0.0.1) to a FastAPI + SQLite WAL backend. Every heavy MLX, mflux, llama.cpp, and mlx-audio subprocess executes under one global lock with constant-time auth, SHA-256 checksums, and real kill-based cancellation.",
          tr: "11 çalışma alanı ve saf SwiftUI Canvas iş akışı editörüne sahip yerel Swift 6 uygulaması, 127.0.0.1 loopback üzerinden FastAPI + SQLite WAL backend’ine bağlanır. Tüm ağır MLX, mflux, llama.cpp ve mlx-audio alt süreçleri tek bir global kilit, sabit zamanlı doğrulama, SHA-256 kontrolü ve gerçek süreç iptali altında çalışır.",
        },
        bullets: [
          { en: "Image & edit: Z-Image Turbo Q4, FLUX.2 Klein 4B Q4, SeedVR2 3B upscaler", tr: "Görüntü ve düzenleme: Z-Image Turbo Q4, FLUX.2 Klein 4B Q4, SeedVR2 3B" },
          { en: "Reasoning & quality: Qwen3-4B (84.03 tok/s), Qwen2.5-VL-7B, PhotoAgent-7B GGUF", tr: "Planlama ve kalite: Qwen3-4B (84,03 tok/sn), Qwen2.5-VL-7B, PhotoAgent-7B GGUF" },
          { en: "Speech: Kokoro-82M (EN, RTF 0.24–0.27) and Chatterbox MTL v3 (TR/EN, reference conditioning)", tr: "Ses: Kokoro-82M (EN, RTF 0,24–0,27) ve Chatterbox MTL v3 (TR/EN, referans koşullu)" },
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
      { en: "The macOS .app bundle is ad-hoc signed and expects local uv/MLX tooling (not Developer-ID notarized).", tr: "macOS .app paketi ad-hoc imzalıdır ve yerel uv/MLX araçlarına bağlıdır (Developer-ID noter onaylı değildir)." },
      { en: "Local video generation remains deferred after hardware feasibility research.", tr: "Yerel video üretimi donanım fizibilite araştırması sonrası ertelendi." },
    ],
    links: [
      { label: { en: "View source on GitHub", tr: "GitHub’da incele" }, href: "https://github.com/bugragormus/mygent", external: true },
    ],
  },
  {
    slug: "taketrace",
    name: "TakeTrace",
    category: "products",
    featuredRank: 2,
    domain: { en: "Video Conform · macOS", tr: "Video Eşleştirme · macOS" },
    status: { en: "Working prototype", tr: "Çalışan prototip" },
    year: "2026",
    role: { en: "Algorithm design, Python engine & macOS app", tr: "Algoritma tasarımı, Python motoru ve macOS uygulaması" },
    stack: ["Python", "NumPy", "FFmpeg", "VideoToolbox", "SwiftUI", "FCP7 XML"],
    tagline: {
      en: "Reconstructs a lost editing timeline locally from an exported film and raw camera files.",
      tr: "Dışa aktarılmış film ve ham kamera dosyalarından kayıp kurgu zaman çizelgesini yerelde yeniden kurar.",
    },
    summary: {
      en: "When project files go missing, TakeTrace matches visual and audio fingerprints offline and writes FCP7 XML + CSV timelines—leaving ambiguous cuts blank rather than guessing the wrong clip.",
      tr: "Proje dosyası kaybolduğunda TakeTrace görüntü ve ses parmak izlerini çevrimdışı eşleştirerek FCP7 XML ve CSV zaman çizelgesi üretir; belirsiz kesimleri tahmin etmek yerine boş bırakır.",
    },
    heroMedia: {
      src: "/work/taketrace/frames.webp",
      alt: {
        en: "Sample frame contact sheet used by TakeTrace to match edited cuts back to original source clips",
        tr: "TakeTrace’in kurgu kesimlerini orijinal kaynak kliplerle eşleştirmek için kullandığı örnek kare dizisi",
      },
      caption: {
        en: "Real sample frames from TakeTrace matching validation.",
        tr: "TakeTrace eşleştirme doğrulamasından gerçek örnek kareler.",
      },
      width: 1200,
      height: 675,
    },
    gallery: [
      {
        src: "/work/taketrace/poster-en.jpg",
        alt: { en: "TakeTrace product promo frame", tr: "TakeTrace ürün tanıtım karesi" },
        caption: { en: "TakeTrace workflow preview", tr: "TakeTrace akış önizlemesi" },
        width: 1280,
        height: 720,
      },
    ],
    highlights: [
      { label: { en: "Controlled test", tr: "Kontrollü test" }, value: "6 / 6 cuts" },
      { label: { en: "DaVinci Resolve 21", tr: "DaVinci Resolve 21" }, value: "3 / 3 online" },
      { label: { en: "Audio fingerprint", tr: "Ses parmak izi" }, value: "16 log-bands" },
      { label: { en: "Privacy model", tr: "Gizlilik modeli" }, value: "100% local" },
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
          en: "TakeTrace combines parallel FFmpeg/VideoToolbox decoding, 16-band log-frequency audio fingerprinting, chunked dynamic programming with bit-packed backpointers, and a second-pass 64×36 gradient verification check. Embedded SMPTE timecode is carried into FCP7 XML (xmeml v5) and CSV outputs.",
          tr: "TakeTrace; paralel FFmpeg/VideoToolbox çözümleme, 16 bantlı log-frekans ses parmak izi, bit-paketli geri izlemeli parçalı dinamik programlama ve 64×36 gradyan doğrulamasını birleştirerek SMPTE zaman kodunu FCP7 XML (xmeml v5) ve CSV çıktısına aktarır.",
        },
      },
      {
        title: { en: "Verified results", tr: "Doğrulanmış sonuçlar" },
        body: {
          en: "In a controlled 12-second 24 fps test (3 source clips, 6 cuts), TakeTrace passed standard, reversed-order, missing-clip, and duplicate-clip checks. The exported XML imported cleanly into DaVinci Resolve 21 on macOS with 3/3 online clips and exact 00:00:12:00 duration. Cropped stress tests recovered 6/6 cuts (within ±1 frame on one off-center cut).",
          tr: "12 saniyelik 24 fps kontrollü testte (3 kaynak klip, 6 kesim) standart, ters sıra, eksik klip ve yinelenen klip senaryoları geçti. Üretilen XML macOS’ta DaVinci Resolve 21’e 3/3 çevrimiçi ve tam 00:00:12:00 süresiyle aktarıldı. Kırpmalı stres testlerinde 6/6 kesim (±1 kare toleransla) kurtarıldı.",
        },
      },
    ],
    limitations: [
      { en: "Premiere Pro XML import has not been tested yet.", tr: "Premiere Pro içe aktarım testi henüz yapılmadı." },
      { en: "Focuses on normal-speed straight cuts; effects, titles, and speed ramps are not reconstructed.", tr: "Normal hızlı düz kesimlere odaklanır; efekt, yazı ve hız değişimleri geri kurulmaz." },
    ],
    links: [
      { label: { en: "Visit TakeTrace", tr: "TakeTrace’i aç" }, href: "https://taketrace.bugragormus.dev", external: true },
    ],
  },
  {
    slug: "oncue",
    name: "OnCue",
    category: "products",
    featuredRank: 3,
    domain: { en: "Media Player · macOS & Android", tr: "Medya Oynatıcı · macOS ve Android" },
    status: { en: "15 public macOS releases", tr: "15 açık macOS sürümü" },
    year: "2026",
    role: { en: "Product design, Swift/SwiftUI macOS & Kotlin Android", tr: "Ürün tasarımı, Swift/SwiftUI macOS ve Kotlin Android" },
    stack: ["Swift", "SwiftUI", "AVKit", "Sparkle 2", "Keychain", "Kotlin"],
    tagline: {
      en: "A native media and IPTV player built on Apple AVKit with profiles, parental PIN lock, EPG guide, and Multi-View.",
      tr: "Profiller, ebeveyn PIN kilidi, EPG yayın akışı ve Multi-View özellikleriyle Apple AVKit tabanlı yerel medya oynatıcı.",
    },
    summary: {
      en: "Built natively to avoid Electron overhead, OnCue connects to a viewer’s own Xtream Codes source with hardware-accelerated decoding, Keychain credential storage, Sparkle 2 updates, and a Kotlin Android companion.",
      tr: "Electron yükünden kaçınmak için tamamen yerel yazılan OnCue; donanım hızlandırmalı oynatma, Keychain şifre saklama, Sparkle 2 güncellemeleri ve Kotlin Android eşlikçisi sunar.",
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
        src: "/work/oncue/mac-multiview.webp",
        alt: { en: "OnCue macOS 4-screen Multi-View", tr: "OnCue macOS 4 ekranlı Multi-View" },
        caption: { en: "macOS Multi-View (2×2)", tr: "macOS Çoklu Ekran (2×2)" },
        width: 1500,
        height: 1061,
      },
      {
        src: "/work/oncue/tablet-multiview.png",
        alt: { en: "OnCue Android tablet Multi-View", tr: "OnCue Android tablet Çoklu Ekran" },
        caption: { en: "Android tablet Multi-View", tr: "Android tablet Çoklu Ekran" },
        width: 1280,
        height: 800,
      },
      {
        src: "/work/oncue/tablet-home.png",
        alt: { en: "OnCue home screen interface", tr: "OnCue ana ekran arayüzü" },
        caption: { en: "Android home screen", tr: "Android ana ekran" },
        width: 1280,
        height: 800,
      },
    ],
    highlights: [
      { label: { en: "Public releases", tr: "Açık sürümler" }, value: "15" },
      { label: { en: "Binary target", tr: "Derleme hedefi" }, value: "Universal 2" },
      { label: { en: "Platforms", tr: "Platformlar" }, value: "macOS + Android" },
      { label: { en: "Updater", tr: "Güncelleyici" }, value: "Sparkle 2" },
    ],
    sections: [
      {
        title: { en: "Product experience", tr: "Ürün deneyimi" },
        body: {
          en: "OnCue pairs a quiet dark cinema interface with fast profile switching, 4-digit parental PIN locks for restricted categories, an interactive EPG grid, and Multi-View split-screen playback. Viewers bring their own playlists or Xtream Codes credentials.",
          tr: "OnCue; sakin koyu sinema arayüzünü hızlı profil geçişi, kilitli kategoriler için 4 haneli ebeveyn PIN’i, etkileşimli EPG rehberi ve Multi-View bölünmüş ekran izlemeyle birleştirir.",
        },
      },
      {
        title: { en: "Engineering approach", tr: "Mühendislik yaklaşımı" },
        body: {
          en: "Uses native SwiftUI and Apple AVKit / VideoToolbox hardware decoding on macOS, stores credentials in Keychain, and ships Universal 2 builds outside the Mac App Store via Sparkle 2 delta updates. The companion app is written in Kotlin for Android phone, tablet, and TV layouts.",
          tr: "macOS’ta yerel SwiftUI ve Apple AVKit / VideoToolbox donanım çözümlemesini kullanır; kimlik bilgilerini Keychain’de saklar ve Sparkle 2 delta güncellemeleriyle Universal 2 olarak dağıtılır. Eşlikçi uygulama Kotlin ile telefon, tablet ve TV için geliştirildi.",
        },
      },
    ],
    limitations: [
      { en: "Playback performance is described as hardware-accelerated rather than claiming an unbenchmarked 4K60 specification.", tr: "Ölçülmüş bir 4K60 raporu yayınlanmadığından oynatma donanım hızlandırmalı olarak ifade edilir." },
      { en: "Android companion Play Store rollout is still pending verification.", tr: "Android eşlikçisinin Play Store yayını doğrulama aşamasındadır." },
    ],
    links: [
      { label: { en: "Product website", tr: "Ürün sitesi" }, href: "https://oncue.bugragormus.dev/index.html", external: true },
      { label: { en: "macOS releases", tr: "macOS sürümleri" }, href: "https://github.com/bugragormus/OnCue-Releases", external: true },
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
    name: "MoonTicket",
    category: "products",
    domain: { en: "iOS Audio App · SwiftUI", tr: "iOS Ses Uygulaması · SwiftUI" },
    status: { en: "Pre-launch", tr: "Yayın öncesi" },
    year: "2026",
    role: { en: "Product design, audio spec, iOS app", tr: "Ürün tasarımı, ses şartnamesi, iOS uygulaması" },
    stack: ["Swift", "SwiftUI", "AVFoundation", "Python"],
    tagline: {
      en: "Atmospheric bedtime audio journeys—each ticket opens a different year, city, and calm nocturnal soundscape.",
      tr: "Her biletin başka bir yılı, şehri ve sakin gece ses manzarasını açtığı iPhone sesli uyku uygulaması.",
    },
    summary: {
      en: "Designed for zero friction before sleep: no accounts, no streaks, no ads, and separate narration and ambient tracks so listeners can dial in their own calm.",
      tr: "Uykudan önce sıfır sürtünme için tasarlandı: hesap yok, seri baskısı yok, reklam yok; anlatım ve ortam sesleri ayrı kanallarda dengelenir.",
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
      { src: "/work/moonticket/01-train.webp", alt: { en: "MoonTicket Night Train 1968 iPhone screen", tr: "MoonTicket 1968 Gece Treni iPhone ekranı" }, caption: { en: "Journey ticket view", tr: "Yolculuk bileti" }, width: 900, height: 1956 },
      { src: "/work/moonticket/02-countries.webp", alt: { en: "MoonTicket destination catalog iPhone screen", tr: "MoonTicket destinasyon kataloğu ekranı" }, caption: { en: "Destinations", tr: "Rotalar" }, width: 900, height: 1956 },
      { src: "/work/moonticket/04-mixer.webp", alt: { en: "MoonTicket ambience mixer iPhone screen", tr: "MoonTicket ortam sesi mikseri ekranı" }, caption: { en: "Ambience mixer", tr: "Ortam mikseri" }, width: 900, height: 1956 },
    ],
    sections: [
      {
        title: { en: "Design philosophy", tr: "Tasarım yaklaşımı" },
        body: {
          en: "Built exclusively for iPhone with low-contrast nocturnal typography, separate narration and environment audio stems, and gentle mastering to prevent sudden peaks at night.",
          tr: "Yalnızca iPhone için düşük kontrastlı gece tipografisi, ayrı anlatım/ortam ses kanalları ve gece ani ses sıçramalarını önleyen yumuşak mastering ilkeleriyle tasarlandı.",
        },
      },
    ],
    limitations: [
      { en: "Working title; trademark and App Store launch are pending.", tr: "Çalışma adıdır; marka ve App Store çıkışı beklenmektedir." },
    ],
    links: [],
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
      en: "A gym-partner mobile app with real-time matching, push notifications, widgets, and cross-platform subscriptions.",
      tr: "Gerçek zamanlı eşleşme, bildirimler, widget’lar ve abonelik desteğine sahip spor arkadaşı mobil uygulaması.",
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
    stack: ["Tauri", "Remotion", "React", "TypeScript", "Vitest"],
    tagline: {
      en: "Local-first Apple Silicon video editing studio powered by Tauri and Remotion.",
      tr: "Tauri ve Remotion destekli, yerel öncelikli Apple Silicon video kurgu stüdyosu.",
    },
    summary: {
      en: "Migrated from an earlier Next.js/Supabase/R2 cloud worker architecture to run directly in macOS WKWebView with local MP4 rendering and signed auto-update releases.",
      tr: "Önceki bulut worker mimarisinden doğrudan macOS WKWebView içinde yerel MP4 üreten ve imzalı güncellemelerle dağıtılan masaüstü uygulamasına taşındı.",
    },
    accentBg: "#18191B",
    accentText: "#F8F8F6",
    heroMedia: {
      src: "/work/clipcraft/mac-editor.webp",
      alt: { en: "ClipCraft Studio v0.8.0 macOS desktop editor window", tr: "ClipCraft Studio v0.8.0 macOS masaüstü editör penceresi" },
      caption: { en: "ClipCraft Studio v0.8.0 on macOS.", tr: "macOS üzerinde ClipCraft Studio v0.8.0." },
      width: 1500,
      height: 1060,
    },
    highlights: [
      { label: { en: "Public releases", tr: "Açık sürümler" }, value: "10 (v0.8.0)" },
      { label: { en: "Render target", tr: "Çıktı hedefi" }, value: "Local MP4" },
    ],
    sections: [
      {
        title: { en: "Why move local?", tr: "Neden yerele taşındı?" },
        body: {
          en: "Cloud video rendering adds upload delays and recurring server cost. Moving to Tauri + Remotion lets creators keep projects on their Mac while keeping optional Gemini analysis strictly opt-in.",
          tr: "Bulutta video üretimi yükleme gecikmesi ve sunucu maliyeti yaratıyordu. Tauri + Remotion geçişiyle projeler Mac’te kalır; isteğe bağlı Gemini analizi yalnızca kullanıcı anahtarıyla çalışır.",
        },
      },
    ],
    links: [
      { label: { en: "Public releases", tr: "Açık sürümler" }, href: "https://github.com/bugragormus/clipcraft-studio-releases", external: true },
    ],
  },
  {
    slug: "nalburos",
    name: "NalburOS",
    category: "applied",
    domain: { en: "POS & Inventory PWA", tr: "POS ve Stok PWA" },
    status: { en: "In development", tr: "Geliştirme aşamasında" },
    year: "2026",
    role: { en: "Product & full-stack architecture", tr: "Ürün ve full-stack mimari" },
    stack: ["Next.js 15", "TypeScript", "Supabase", "IndexedDB", "Zod"],
    tagline: {
      en: "Offline-first hardware-store inventory, POS, and credit-ledger system with immutable stock accounting.",
      tr: "Değiştirilemez stok hareket defteriyle çevrimdışı çalışan nalbur stok, kasa ve cari hesap sistemi.",
    },
    summary: {
      en: "Built for real hardware-retail realities: multi-barcode SKUs, unit conversions, FX-adjusted margin warnings, integer-based currency arithmetic, and IndexedDB offline sync.",
      tr: "Hırdavat perakendesinin gerçekleri için tasarlandı: çoklu barkod, birim dönüşümü, kur bazlı marj uyarısı, tam sayı kuruş aritmetiği ve IndexedDB çevrimdışı senkronizasyon.",
    },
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
          en: "Every sale, return, and adjustment writes an append-only row in stock_movements rather than mutating a counter in place. Monetary values use integer kuruş / NUMERIC(14,4) instead of floating-point numbers.",
          tr: "Her satış, iade ve sayım farkı doğrudan sayaç değiştirmek yerine stock_movements tablosuna ekleme-yalnızca (append-only) satır olarak yazılır. Para hesabında float yerine tam sayı kuruş / NUMERIC(14,4) kullanılır.",
        },
      },
    ],
    links: [],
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
    slug: "medya-studyosu",
    name: "Medya Stüdyosu",
    category: "applied",
    domain: { en: "Local Media Automation", tr: "Yerel Medya Otomasyonu" },
    status: { en: "Public local tool", tr: "Açık yerel araç" },
    year: "2026",
    role: { en: "Solo developer", tr: "Geliştirici" },
    stack: ["Node.js 22", "FFmpeg", "Puppeteer", "Ollama"],
    tagline: {
      en: "Local content pipeline turning scripts into landscape and portrait video drafts using Ollama and FFmpeg.",
      tr: "Ollama ve FFmpeg kullanarak senaryoları yatay ve dikey video taslaklarına dönüştüren yerel üretim aracı.",
    },
    summary: {
      en: "Runs locally at 127.0.0.1:4173 with no automatic social uploading—outputs stay local for human review.",
      tr: "127.0.0.1:4173 üzerinde yerel çalışır; otomatik yükleme yapmaz ve çıktıları insan incelemesi için yerelde saklar.",
    },
    sections: [],
    links: [
      { label: { en: "GitHub", tr: "GitHub" }, href: "https://github.com/bugragormus/youtube-otomasyon", external: true },
    ],
  },
  {
    slug: "stock-tracking",
    name: "Inditex Stock Tracker",
    category: "applied",
    domain: { en: "Automation & Dashboard", tr: "Otomasyon ve Panel" },
    status: { en: "Private project", tr: "Özel proje" },
    year: "2026",
    role: { en: "Backend, dashboard & bot", tr: "Backend, panel ve bot" },
    stack: ["Python", "Docker", "Tailwind CSS", "Telegram Bot"],
    tagline: {
      en: "Containerized stock monitor with deduplicated URL polling and instant Telegram alerts across six brands.",
      tr: "Altı markada tekilleştirilmiş URL sorgulama ve anlık Telegram uyarısı sunan Docker tabanlı stok takip aracı.",
    },
    summary: {
      en: "Polls each shared product page once per cycle across subscribers and sends size-level restock alerts.",
      tr: "Aynı ürünü takip eden tüm kullanıcılar için döngüde tek istek atarak beden bazlı stok uyarısı gönderir.",
    },
    sections: [],
    links: [],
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
    slug: "lunasol",
    name: "Lunasol Events",
    category: "applied",
    domain: { en: "Multilingual Web", tr: "Çok Dilli Web" },
    status: { en: "Client project", tr: "Müşteri projesi" },
    year: "2026",
    role: { en: "Full-stack web developer", tr: "Full-stack web geliştirici" },
    stack: ["Next.js 16", "TypeScript", "Supabase", "next-intl"],
    tagline: {
      en: "Multilingual event website built with Next.js 16, next-intl, and Supabase.",
      tr: "Next.js 16, next-intl ve Supabase ile geliştirilen çok dilli etkinlik sitesi.",
    },
    summary: {
      en: "Supports localized pages and Cloudinary asset delivery.",
      tr: "Yerelleştirilmiş sayfalar ve Cloudinary medya dağıtımı sunar.",
    },
    sections: [],
    links: [],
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
