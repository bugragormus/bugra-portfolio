import type { Locale } from "@/context/PortfolioLocaleContext";

export type ProjectGroup =
  | "products"
  | "research"
  | "applied"
  | "archive";

export interface LocalizedText {
  en: string;
  tr: string;
}

export interface ProjectLink {
  label: LocalizedText;
  href: string;
  external?: boolean;
}

export interface ProjectEvidenceItem {
  label: LocalizedText;
  value: string;
  scope?: LocalizedText;
}

export interface ProjectRecord {
  slug: string;
  index: string;
  name: string;
  group: ProjectGroup;
  featured?: boolean;
  domain: LocalizedText;
  status: LocalizedText;
  year: string;
  role: LocalizedText;
  visibility: "public" | "private-approved";
  stack: string[];
  premise: LocalizedText;
  context: LocalizedText;
  constraints: LocalizedText;
  architectureNote: LocalizedText;
  architectureSteps: {
    label: LocalizedText;
    detail: LocalizedText;
  }[];
  decisions: LocalizedText[];
  evidence: ProjectEvidenceItem[];
  limitations: LocalizedText[];
  ecosystem?: LocalizedText;
  links: ProjectLink[];
  visualKind:
    | "mygent-pipeline"
    | "taketrace-timeline"
    | "retinal-benchmark"
    | "oncue-ecosystem"
    | "clipcraft-local"
    | "none";
  visualCaption: LocalizedText;
}

export const siteCopy = {
  role: {
    en: "Software & AI Systems Engineer",
    tr: "Yazılım ve Yapay Zekâ Sistemleri Mühendisi",
  },
  nav: {
    work: { en: "Work", tr: "Projeler" },
    about: { en: "About", tr: "Hakkımda" },
    contact: { en: "Contact", tr: "İletişim" },
  },
  hero: {
    kicker: {
      en: "Software & AI Systems Engineer",
      tr: "Yazılım ve Yapay Zekâ Sistemleri Mühendisi",
    },
    line1: {
      en: "I build software.",
      tr: "Yazılım geliştiriyorum.",
    },
    line2: {
      en: "From local models to finished products.",
      tr: "Yerel modellerden bitmiş ürünlere.",
    },
    intro: {
      en: "My work spans applied AI infrastructure, computer vision, native desktop and mobile apps, and data systems. I take complex technical problems from early benchmarks to usable software—and document what works and what doesn’t.",
      tr: "Çalışmalarım uygulamalı yapay zekâ altyapısı, bilgisayarlı görü, yerel masaüstü/mobil uygulamalar ve veri sistemleri etrafında şekilleniyor. Karmaşık teknik problemleri ilk ölçümlerden kullanılabilir yazılımlara taşıyor, neyin çalışıp neyin çalışmadığını açıkça belgeliyorum.",
    },
    primaryCta: { en: "Explore work", tr: "Projeleri incele" },
    secondaryCta: { en: "Résumé", tr: "Özgeçmiş" },
  },
  sections: {
    selectedWork: { en: "Selected work", tr: "Seçili çalışmalar" },
    selectedRange: "01 — 04",
    experience: { en: "Experience", tr: "Deneyim" },
    moreWork: { en: "More work", tr: "Diğer çalışmalar" },
    viewAllWork: { en: "View full index", tr: "Tüm dizini gör" },
    aboutTeaser: { en: "About", tr: "Hakkımda" },
    contactBand: {
      en: "Have a project or a role in mind? Let’s talk.",
      tr: "Bir proje ya da pozisyon mu düşünüyorsun? Yazabilirsin.",
    },
  },
  groups: {
    products: { en: "Products", tr: "Ürünler" },
    research: { en: "Research & experiments", tr: "Araştırma ve deneyler" },
    applied: { en: "Applied engineering", tr: "Uygulamalı mühendislik" },
    archive: { en: "Archive & templates", tr: "Arşiv ve şablonlar" },
  } as Record<ProjectGroup, LocalizedText>,
  caseStudy: {
    backToWork: { en: "All work", tr: "Tüm çalışmalar" },
    status: { en: "Status", tr: "Durum" },
    year: { en: "Year", tr: "Yıl" },
    role: { en: "Role", tr: "Rol" },
    stack: { en: "Stack", tr: "Teknolojiler" },
    problem: { en: "Context & problem", tr: "Bağlam ve problem" },
    constraints: { en: "Constraints", tr: "Kısıtlar" },
    architecture: { en: "System architecture", tr: "Sistem mimarisi" },
    decisions: { en: "Engineering decisions", tr: "Mühendislik kararları" },
    evidence: { en: "Documented evidence", tr: "Belgelenmiş bulgular" },
    limitations: { en: "Limitations & open work", tr: "Sınırlılıklar ve açık konular" },
    nextProject: { en: "Next project", tr: "Sıradaki proje" },
    diagramNote: {
      en: "Factual architecture diagram (not a product screenshot).",
      tr: "Gerçek sistem şeması (ürün ekran görüntüsü değildir).",
    },
  },
  about: {
    title: { en: "About", tr: "Hakkımda" },
    lead: {
      en: "I’m Buğra Görmüş, a software and AI systems engineer based in Lugano, Switzerland.",
      tr: "Lugano, İsviçre’de yaşayan bir yazılım ve yapay zekâ sistemleri mühendisiyim.",
    },
    body1: {
      en: "I’m currently studying Artificial Intelligence at USI (Università della Svizzera italiana) while building independent tools across native macOS, mobile, computer vision, and local AI orchestration.",
      tr: "USI’da (Università della Svizzera italiana) Yapay Zekâ yüksek lisansı yaparken; yerel macOS, mobil, bilgisayarlı görü ve yerel yapay zekâ orkestrasyonu alanlarında bağımsız ürünler geliştiriyorum.",
    },
    body2: {
      en: "Before moving to Lugano, I worked on industrial production tracking and reporting software at Kale Group and built a layered banking application during my internship at Türkiye Vakıflar Bankası.",
      tr: "Lugano’ya taşınmadan önce Kale Group’ta endüstriyel üretim takip ve raporlama yazılımları üzerinde çalıştım; Türkiye Vakıflar Bankası stajımda ise katmanlı bir bankacılık uygulaması geliştirdim.",
    },
    experienceHeading: { en: "Experience", tr: "Deneyim" },
    educationHeading: { en: "Education", tr: "Eğitim" },
    capabilitiesHeading: { en: "Selected capabilities", tr: "Çalışma alanları" },
  },
  contact: {
    title: { en: "Contact", tr: "İletişim" },
    lead: {
      en: "If you’d like to discuss a software engineering role, applied AI work, or a product collaboration, reach out directly by email.",
      tr: "Bir yazılım mühendisliği pozisyonu, uygulamalı yapay zekâ çalışması ya da ürün iş birliği için doğrudan e-posta ile ulaşabilirsin.",
    },
    emailLabel: { en: "Email", tr: "E-posta" },
    copyLabel: { en: "Copy", tr: "Kopyala" },
    copiedLabel: { en: "Copied", tr: "Kopyalandı" },
    cvLabel: { en: "Résumé (PDF)", tr: "Özgeçmiş (PDF)" },
    draftNote: {
      en: "This opens your default email client so you can review and send the message yourself. No form data is stored or sent through this site.",
      tr: "Bu işlem varsayılan e-posta uygulamanı açar; mesajı kontrol edip kendin gönderirsin. Bu site üzerinden hiçbir form verisi saklanmaz veya gönderilmez.",
    },
    draftHeading: { en: "Start an email draft", tr: "E-posta taslağı oluştur" },
    nameField: { en: "Name", tr: "Ad" },
    messageField: { en: "Message", tr: "Mesaj" },
    openDraftBtn: { en: "Open email draft", tr: "E-posta taslağını aç" },
  },
  footer: {
    rights: "Buğra Görmüş",
    cv: { en: "Résumé", tr: "Özgeçmiş" },
  },
};

export const contactInfo = {
  email: "bugra.gormus@hotmail.com",
  github: "https://github.com/bugragormus",
  linkedin: "https://linkedin.com/in/bugragormus",
  cvHref: "/Bugra_Gormus_CV.pdf",
};

export const experienceList = [
  {
    period: "Feb 2025 – Sep 2025",
    company: "Kale Group",
    role: {
      en: "Data Scientist & Software Developer",
      tr: "Veri Bilimci ve Yazılım Geliştirici",
    },
    summary: {
      en: "Built internal production tracking, SQL-based financial reporting workflows, and statistical forecasting tooling on the factory network. Specific internal systems and metrics remain anonymized pending employer disclosure.",
      tr: "Fabrika ağında üretim takip, SQL tabanlı finansal raporlama akışları ve istatistiksel tahminleme araçları geliştirdim. Şirket içi sistem ayrıntıları ve metrikler gizlilik gereği anonim tutulmuştur.",
    },
  },
  {
    period: "Jul 2023 – Sep 2023",
    company: "Türkiye Vakıflar Bankası T.A.O.",
    role: {
      en: "Software Developer Intern",
      tr: "Yazılım Geliştirme Stajyeri",
    },
    summary: {
      en: "Developed FabrieBank, a layered C# (.NET) and PostgreSQL banking application separating API, admin, business logic, and data access.",
      tr: "API, yönetim, iş mantığı ve veri erişim katmanlarını ayıran C# (.NET) ve PostgreSQL tabanlı FabrieBank uygulamasını geliştirdim.",
    },
  },
];

export const educationList = [
  {
    period: "Sep 2025 – Jun 2027",
    school: "USI · Università della Svizzera italiana",
    degree: {
      en: "MSc in Artificial Intelligence",
      tr: "Yapay Zekâ Yüksek Lisansı",
    },
    detail: {
      en: "Lugano, Switzerland. YLSY scholarship recipient.",
      tr: "Lugano, İsviçre. YLSY bursiyeri.",
    },
  },
  {
    period: "Sep 2020 – Jul 2024",
    school: "Kırklareli University",
    degree: {
      en: "BSc in Software Engineering",
      tr: "Yazılım Mühendisliği Lisansı",
    },
    detail: {
      en: "GPA 3.34 / 4.00. Undergraduate thesis: RetinalVision-XAI.",
      tr: "Ortalama 3,34 / 4,00. Bitirme tezi: RetinalVision-XAI.",
    },
  },
];

export const capabilityGroups = [
  {
    title: {
      en: "Applied AI infrastructure",
      tr: "Uygulamalı yapay zekâ altyapısı",
    },
    body: {
      en: "Local multi-model orchestration on Apple Silicon (MLX, mflux, llama.cpp), resource locking, memory guardrails, license gating, and reproducible benchmarks.",
      tr: "Apple Silicon üzerinde yerel çoklu model orkestrasyonu (MLX, mflux, llama.cpp), kaynak kilitleme, bellek güvenlik sınırları, lisans kontrolü ve tekrarlanabilir ölçümler.",
    },
    projects: "MyGent · RetinalVision-XAI · Padok",
  },
  {
    title: {
      en: "Native desktop & mobile",
      tr: "Yerel masaüstü ve mobil",
    },
    body: {
      en: "Swift 6 / SwiftUI macOS apps, pure Canvas editors, AVKit hardware playback, Sparkle updates, Tauri/Remotion tooling, Kotlin Android, and Expo/React Native.",
      tr: "Swift 6 / SwiftUI macOS uygulamaları, saf Canvas editörleri, AVKit donanım hızlandırmalı oynatma, Sparkle güncellemeleri, Tauri/Remotion, Kotlin Android ve Expo/React Native.",
    },
    projects: "MyGent · OnCue · ClipCraft Studio · MoonTicket · SETTLY",
  },
  {
    title: {
      en: "Computer vision, data & systems",
      tr: "Bilgisayarlı görü, veri ve sistemler",
    },
    body: {
      en: "Frame-level video alignment, audio spectral fingerprinting, Grad-CAM interpretability, SQL/ETL pipelines, offline-first IndexedDB ledgers, and .NET/PostgreSQL backends.",
      tr: "Kare bazlı video eşleştirme, ses spektral parmak izi, Grad-CAM yorumlanabilirliği, SQL/ETL hatları, çevrimdışı IndexedDB defterleri ve .NET/PostgreSQL servisleri.",
    },
    projects: "TakeTrace · RetinalVision-XAI · NalburOS · FabrieBank",
  },
];

export const projects: ProjectRecord[] = [
  {
    slug: "mygent",
    index: "01",
    name: "MyGent",
    group: "products",
    featured: true,
    domain: {
      en: "Applied AI Infrastructure / macOS",
      tr: "Uygulamalı Yapay Zekâ Altyapısı / macOS",
    },
    status: {
      en: "Active prototype · Public source",
      tr: "Aktif prototip · Açık kaynak",
    },
    year: "2026",
    role: {
      en: "Solo architecture, backend, native macOS UI & benchmarking",
      tr: "Mimari, backend, yerel macOS arayüzü ve ölçümleme",
    },
    visibility: "public",
    stack: [
      "Swift 6",
      "SwiftUI Canvas",
      "FastAPI",
      "SQLite WAL",
      "Python 3.12",
      "MLX",
      "mflux",
      "llama.cpp",
      "mlx-audio",
    ],
    premise: {
      en: "A local AI creator studio orchestrating eight image, language, vision, reward, upscale, and speech models on a 24 GB Apple Silicon Mac.",
      tr: "24 GB birleşik bellekli Apple Silicon Mac üzerinde sekiz yerel görüntü, dil, görme, ödül, büyütme ve ses modelini tek çatı altında çalıştıran stüdyo.",
    },
    context: {
      en: "Running generative, evaluation, and audio models together on a single laptop usually breaks down over memory contention, unverified licenses, and opaque failures. MyGent treats local inference as a systems engineering problem: deterministic workflows, explicit resource locking, provenance tracking, and honest guardrails.",
      tr: "Üretken görüntü, değerlendirme ve ses modellerini tek bir dizüstü bilgisayarda bir arada çalıştırmak çoğu zaman bellek çakışması, belirsiz lisanslar ve sessiz hatalarla sonuçlanır. MyGent yerel çıkarımı bir sistem mühendisliği problemi olarak ele alır: deterministik iş akışları, açık kaynak kilitleme, köken takibi ve dürüst güvenlik sınırları.",
    },
    constraints: {
      en: "Single Apple M4 Pro (14-core, 24 GB unified memory) running macOS alongside the IDE and OS. No cloud inference required for core workflows.",
      tr: "İşletim sistemi ve geliştirme araçlarıyla ortak kullanılan tek bir Apple M4 Pro (14 çekirdek, 24 GB birleşik bellek). Çekirdek akışlar bulut çıkarımı gerektirmez.",
    },
    architectureNote: {
      en: "Native SwiftUI desktop communicates over loopback (127.0.0.1) with constant-time bearer auth to a FastAPI + SQLite WAL backend. All heavy MLX, mflux, llama.cpp, and mlx-audio subprocesses share one global lock with shell=False execution and SHA-256 asset checks.",
      tr: "Yerel SwiftUI masaüstü uygulaması 127.0.0.1 loopback ve sabit zamanlı bearer doğrulamasıyla FastAPI + SQLite WAL backend’ine bağlanır. Tüm ağır MLX, mflux, llama.cpp ve mlx-audio alt süreçleri tek bir global kilit altında, shell=False ve SHA-256 doğrulamasıyla çalışır.",
    },
    architectureSteps: [
      {
        label: { en: "SwiftUI App", tr: "SwiftUI Uygulaması" },
        detail: { en: "11 workspaces · native Canvas DAG editor", tr: "11 çalışma alanı · saf Canvas DAG editörü" },
      },
      {
        label: { en: "FastAPI + SQLite WAL", tr: "FastAPI + SQLite WAL" },
        detail: { en: "Loopback auth · v1–v6 migrations · SSE", tr: "Loopback doğrulama · v1–v6 migration · SSE" },
      },
      {
        label: { en: "Global Heavy Lock", tr: "Global Ağır Kilit" },
        detail: { en: "One heavy model active · real kill cancel", tr: "Aynı anda tek ağır model · gerçek iptal" },
      },
      {
        label: { en: "8 Local Models", tr: "8 Yerel Model" },
        detail: { en: "Image, edit, LLM, VLM, reward, upscale, TTS", tr: "Görüntü, düzenleme, LLM, VLM, ödül, upscale, TTS" },
      },
    ],
    decisions: [
      {
        en: "Built the Visual Workflow Studio (22 typed nodes, Kahn cycle detection, 7 templates) using pure native SwiftUI Canvas instead of embedding a WebView.",
        tr: "Görsel iş akışı editörü (22 tipli düğüm, Kahn döngü tespiti, 7 şablon) WebView gömmek yerine saf SwiftUI Canvas ile yazıldı.",
      },
      {
        en: "Enforced license and provenance gating at the API layer: unverified models and reference-conditioned voices return HTTP 403 COMMERCIAL_EXPORT_BLOCKED.",
        tr: "Lisans ve köken kontrolü doğrudan API katmanında uygulanır: doğrulanmamış modeller ve referans ses profilleri HTTP 403 COMMERCIAL_EXPORT_BLOCKED döndürür.",
      },
      {
        en: "Kept reviewer errors honest—no fake quality scores (scores: null) and automatic fallback to manual review.",
        tr: "Değerlendirici hatalarında sahte kalite puanı üretilmez (scores: null); akış doğrudan manuel incelemeye düşer.",
      },
    ],
    evidence: [
      {
        label: { en: "Integrated local models", tr: "Entegre yerel model" },
        value: "8 models",
        scope: {
          en: "Z-Image Turbo Q4, FLUX.2 Klein 4B Q4, Qwen3-4B (84.03 tok/s), Qwen2.5-VL-7B, PhotoAgent-7B, SeedVR2 3B, Kokoro-82M, Chatterbox MTL v3",
          tr: "Z-Image Turbo Q4, FLUX.2 Klein 4B Q4, Qwen3-4B (84,03 tok/sn), Qwen2.5-VL-7B, PhotoAgent-7B, SeedVR2 3B, Kokoro-82M, Chatterbox MTL v3",
        },
      },
      {
        label: { en: "30-min mixed-model soak", tr: "30 dk karma model testi" },
        value: "35 / 35 passed",
        scope: {
          en: "7/7 mid-flight cancellations, -104.0 MB swap delta, zero thermal warnings (docs/BENCHMARKS.md)",
          tr: "7/7 çalışma anı iptali, -104,0 MB swap farkı, sıfır termal uyarı (docs/BENCHMARKS.md)",
        },
      },
      {
        label: { en: "Test baseline (Dec 2026)", tr: "Test durumu (Ara 2026)" },
        value: "69 Python · 5 Swift",
        scope: {
          en: "Backend: 69 passed, 1 skipped, 1 warning. Swift: 5 passed, 0 failed.",
          tr: "Backend: 69 geçti, 1 atlandı, 1 uyarı. Swift: 5 geçti, 0 hata.",
        },
      },
      {
        label: { en: "LoRA swap guardrail", tr: "LoRA swap güvenlik sınırı" },
        value: "Aborted @ 11/96",
        scope: {
          en: "+4432.38 MB exceeded the +4096 MB guardrail; terminated cleanly with ZERO_ORPHANS.",
          tr: "+4432,38 MB, +4096 MB sınırını aştı; sıfır artık süreçle güvenli durduruldu.",
        },
      },
    ],
    limitations: [
      {
        en: "The packaged .app bundle is ad-hoc signed and depends on external uv/MLX tooling; it is not Developer-ID notarized or clean-Mac self-contained.",
        tr: "Paketlenen .app dosyası ad-hoc imzalıdır ve harici uv/MLX araçlarına bağlıdır; Developer-ID noter onaylı değildir.",
      },
      {
        en: "96-step LoRA training requires further memory-budget tuning after the step 11/96 guardrail stop. Video generation (Phase 6.5B) is intentionally deferred.",
        tr: "96 adımlık LoRA eğitimi adım 11/96 durdurması sonrası ek bellek ayarı bekliyor. Video üretimi (Phase 6.5B) bilinçli olarak ertelendi.",
      },
      {
        en: "Interactive macOS GUI screenshots and VoiceOver checks are pending manual capture (non-interactive shell screencapture is TCC-blocked).",
        tr: "Etkileşimli macOS ekran görüntüleri ve VoiceOver kontrolü manuel çekim bekliyor (shell ortamında screencapture TCC engelli).",
      },
    ],
    links: [
      {
        label: { en: "Source on GitHub", tr: "GitHub kaynağı" },
        href: "https://github.com/bugragormus/mygent",
        external: true,
      },
    ],
    visualKind: "mygent-pipeline",
    visualCaption: {
      en: "Local execution architecture across the 8 verified models under a single heavy-slot lock on Apple M4 Pro (24 GB).",
      tr: "Apple M4 Pro (24 GB) üzerinde tek ağır kilit altında çalışan 8 doğrulanmış modelin yerel yürütme mimarisi.",
    },
  },
  {
    slug: "taketrace",
    index: "02",
    name: "TakeTrace",
    group: "products",
    featured: true,
    domain: {
      en: "Computer Vision & DSP / Video Conform",
      tr: "Bilgisayarlı Görü ve DSP / Video Conform",
    },
    status: {
      en: "Prototype · Synthetic + Resolve 21 tested",
      tr: "Prototip · Sentetik + Resolve 21 doğrulandı",
    },
    year: "2026",
    role: {
      en: "Algorithm design, Python engine, native macOS wrapper",
      tr: "Algoritma tasarımı, Python motoru, yerel macOS arayüzü",
    },
    visibility: "private-approved",
    stack: ["Python", "NumPy", "FFmpeg", "ffprobe", "VideoToolbox", "SwiftUI", "FCP7 XML"],
    premise: {
      en: "Reconstructs a cut list locally from an exported video and raw camera footage—leaving ambiguous cuts unresolved instead of silently guessing.",
      tr: "Yalnızca dışa aktarılmış video ve ham kamera dosyalarından yerel olarak kesim listesi çıkarır; belirsiz kesimleri tahmin etmek yerine açıkça işaretler.",
    },
    context: {
      en: "When an editing project file is lost, editors still have the exported cut and the original camera cards. Rebuilding the timeline by hand is slow and error-prone; uploading terabytes of client footage to a cloud tool is often unacceptable.",
      tr: "Kurgu proje dosyası kaybolduğunda elde genellikle yalnızca dışa aktarılmış video ve ham kamera kayıtları kalır. Zaman çizelgesini elle yeniden kurmak zaman alır; müşteri görüntülerini buluta yüklemek ise çoğu zaman kabul edilmez.",
    },
    constraints: {
      en: "Runs fully offline. Supports standard constant frame rates (23.976–60 fps). Focuses on straight normal-speed cuts without effects, speed ramps, or transitions.",
      tr: "Tamamen çevrimdışı çalışır. Sabit kare hızlarını (23.976–60 fps) destekler. Efekt, hız değişimi ve geçiş içermeyen normal hızlı düz kesimlere odaklanır.",
    },
    architectureNote: {
      en: "Combines visual similarity, chunked dynamic programming with bit-packed backpointers, second-pass 64×36 gradient verification, and 16-band log-frequency audio fingerprinting before writing FCP7 XML (xmeml v5) and CSV outputs with embedded SMPTE timecode.",
      tr: "Görsel benzerlik, bit-paketli geri izlemeli parçalı dinamik programlama, ikinci geçiş 64×36 gradyan doğrulaması ve 16 bantlı log-frekans ses parmak izini birleştirerek gömülü SMPTE zaman kodlu FCP7 XML (xmeml v5) ve CSV çıktısı üretir.",
    },
    architectureSteps: [
      {
        label: { en: "Decode & Fingerprint", tr: "Çözümleme ve Parmak İzi" },
        detail: { en: "Parallel FFmpeg / VideoToolbox + 16-band audio", tr: "Paralel FFmpeg / VideoToolbox + 16 bant ses" },
      },
      {
        label: { en: "Chunked DP Alignment", tr: "Parçalı DP Hizalama" },
        detail: { en: "Sequence + visual distance, bit-packed trace", tr: "Kare sırası + görsel mesafe, bit-paketli iz" },
      },
      {
        label: { en: "Verification Pass", tr: "Doğrulama Geçişi" },
        detail: { en: "64×36 gradient check & local crop recovery", tr: "64×36 gradyan kontrolü ve yerel kırpma kurtarma" },
      },
      {
        label: { en: "FCP7 XML / CSV", tr: "FCP7 XML / CSV" },
        detail: { en: "SMPTE timecode · blank gaps on uncertain cuts", tr: "SMPTE zaman kodu · belirsiz kesimlerde boşluk" },
      },
    ],
    decisions: [
      {
        en: "Three explicit match states (matched, review, missing). Uncertain or missing sections remain blank in XML rather than risking a wrong clip relink.",
        tr: "Üç açık eşleşme durumu (eşleşti, kontrol, eksik). Belirsiz veya kayıp bölümler yanlış klip bağlamak yerine XML’de boş bırakılır.",
      },
      {
        en: "Removed earlier 24M-cell and 12-source caps via chunked DP computation and bit-packed backpointers.",
        tr: "Parçalı DP hesabı ve bit-paketli geri izleme ile önceki 24M hücre ve 12 kaynak sınırları kaldırıldı.",
      },
      {
        en: "Added automatic silent-stream detection so audio fingerprinting gracefully falls back to visual-only matching.",
        tr: "Sessiz ses kanalları otomatik algılanarak eşleştirme güvenli biçimde yalnızca görüntü moduna düşer.",
      },
    ],
    evidence: [
      {
        label: { en: "Controlled synthetic test", tr: "Kontrollü sentetik test" },
        value: "6 / 6 cuts",
        scope: {
          en: "12 s, 24 fps test (3 clips) passed standard, reversed order, missing clip, and duplicate clip scenarios.",
          tr: "12 sn, 24 fps test (3 klip); standart, ters sıra, eksik klip ve yinelenen klip senaryolarını geçti.",
        },
      },
      {
        label: { en: "DaVinci Resolve 21 import", tr: "DaVinci Resolve 21 içe aktarım" },
        value: "3 / 3 online",
        scope: {
          en: "Exported XML relinked all 3 clips on macOS with exact 00:00:12:00 duration.",
          tr: "Üretilen XML macOS üzerinde 3/3 klip çevrimiçi ve tam 00:00:12:00 süresiyle bağlandı.",
        },
      },
      {
        label: { en: "Cropped stress tests", tr: "Kırpmalı stres testleri" },
        value: "±1 frame max",
        scope: {
          en: "6/6 cuts recovered on both demo_crop.mp4 and off-center stress.mp4 (one cut within ±1 frame).",
          tr: "demo_crop.mp4 ve merkez dışı stress.mp4 üzerinde 6/6 kesim bulundu (bir kesimde ±1 kare).",
        },
      },
    ],
    limitations: [
      {
        en: "Premiere Pro import has not been tested yet.",
        tr: "Premiere Pro içe aktarım testi henüz yapılmadı.",
      },
      {
        en: "Does not recover effects, titles, color grades, transitions, or speed ramps.",
        tr: "Efekt, yazı, renk ayarı, geçiş veya hız değişimleri geri kurulmaz.",
      },
      {
        en: "Source repository is private; no broad real-footage accuracy percentage is claimed.",
        tr: "Kaynak repo özeldir; gerçek çekimlere yönelik genel doğruluk yüzdesi iddia edilmez.",
      },
    ],
    links: [
      {
        label: { en: "Product page", tr: "Ürün sayfası" },
        href: "https://taketrace.bugragormus.dev",
        external: true,
      },
    ],
    visualKind: "taketrace-timeline",
    visualCaption: {
      en: "Factual representation of the 12-second controlled synthetic validation timeline (6 cuts across 3 source clips; ambiguous gaps left open).",
      tr: "12 saniyelik kontrollü sentetik doğrulama çizelgesinin temsili diyagramı (3 kaynak klipten 6 kesim; belirsiz aralıklar boş bırakılır).",
    },
  },
  {
    slug: "retinal-vision",
    index: "03",
    name: "RetinalVision-XAI",
    group: "research",
    featured: true,
    domain: {
      en: "Computer Vision Research / Thesis",
      tr: "Bilgisayarlı Görü Araştırması / Tez",
    },
    status: {
      en: "Public research · Not clinical",
      tr: "Açık araştırma · Klinik değildir",
    },
    year: "2024",
    role: {
      en: "Undergraduate thesis author, model benchmarking, Grad-CAM UI",
      tr: "Bitirme tezi yazarı, model karşılaştırması, Grad-CAM arayüzü",
    },
    visibility: "public",
    stack: ["Python", "TensorFlow", "Keras", "InceptionV3", "Grad-CAM", "Gradio"],
    premise: {
      en: "A comparative benchmark of six architectures on 4,127 retinal fundus images paired with Grad-CAM heatmaps to inspect model attention.",
      tr: "4.127 retina fundus görüntüsünde altı mimarinin karşılaştırmalı ölçümü ve model odağını incelemek için Grad-CAM ısı haritaları.",
    },
    context: {
      en: "Completed as a Software Engineering graduation thesis at Kırklareli University covering four classes: Normal, Cataract, Glaucoma, and Diabetic Retinopathy. The focus was comparing transfer learning, hybrid kernel models, and classical baselines while making predictions inspectable.",
      tr: "Kırklareli Üniversitesi Yazılım Mühendisliği bitirme tezi olarak dört sınıfı (Normal, Katarakt, Glokom, Diyabetik Retinopati) kapsar. Amaç; transfer öğrenme, hibrit çekirdek modelleri ve klasik temelleri karşılaştırırken tahminleri incelenebilir kılmaktı.",
    },
    constraints: {
      en: "Academic dataset evaluation only. Not certified by FDA, CE, or any medical regulator and not intended for clinical diagnosis.",
      tr: "Yalnızca akademik veri kümesi değerlendirmesidir. FDA, CE veya herhangi bir tıbbi otorite onayı yoktur; klinik tanı için kullanılamaz.",
    },
    architectureNote: {
      en: "Input fundus images pass through an InceptionV3 backbone. Gradients are backpropagated to the final convolutional layer (mixed10) to produce bilinearly upsampled Grad-CAM heatmaps served via a Gradio interface on Hugging Face Spaces.",
      tr: "Fundus görüntüleri InceptionV3 omurgasından geçer. Gradyanlar son evrişim katmanına (mixed10) geri yayılarak Grad-CAM ısı haritaları üretilir ve Hugging Face Spaces üzerinde Gradio ile sunulur.",
    },
    architectureSteps: [
      {
        label: { en: "Fundus Image", tr: "Fundus Görüntüsü" },
        detail: { en: "4 classes · 4,127 dataset scans", tr: "4 sınıf · 4.127 veri kümesi görüntüsü" },
      },
      {
        label: { en: "InceptionV3", tr: "InceptionV3" },
        detail: { en: "Transfer learning · last conv mixed10", tr: "Transfer öğrenme · son katman mixed10" },
      },
      {
        label: { en: "Grad-CAM", tr: "Grad-CAM" },
        detail: { en: "Gradient-weighted lesion activation map", tr: "Gradyan ağırlıklı aktivasyon ısı haritası" },
      },
      {
        label: { en: "Gradio Demo", tr: "Gradio Arayüzü" },
        detail: { en: "Interactive Hugging Face Space", tr: "Etkileşimli Hugging Face Space" },
      },
    ],
    decisions: [
      {
        en: "Evaluated six distinct families (InceptionV3, ResNet50+RBF-SVM, Custom CNN, ResNet50v2+GBDT, Random Forest/Decision Tree, Linear SVM) rather than reporting a single model in isolation.",
        tr: "Tek bir modeli raporlamak yerine altı farklı mimari ailesi (InceptionV3, ResNet50+RBF-SVM, özel CNN, ResNet50v2+GBDT, Random Forest/Decision Tree, Linear SVM) karşılaştırıldı.",
      },
      {
        en: "Paired class outputs with Grad-CAM overlays so predictions could be visually questioned rather than treated as black-box labels.",
        tr: "Sınıf çıktıları kara kutu etiketler yerine görsel olarak sorgulanabilmesi için Grad-CAM katmanlarıyla eşleştirildi.",
      },
    ],
    evidence: [
      {
        label: { en: "InceptionV3 (benchmark leader)", tr: "InceptionV3 (en yüksek sonuç)" },
        value: "93.25% acc",
        scope: { en: "Macro F1: 0.93 · DR recall: 100.0% on thesis test split", tr: "Macro F1: 0,93 · tez test kümesinde DR duyarlılığı: %100,0" },
      },
      {
        label: { en: "ResNet50 + RBF-SVM hybrid", tr: "ResNet50 + RBF-SVM hibrit" },
        value: "88.40% acc",
        scope: { en: "Macro F1: 0.87 (per README benchmark table)", tr: "Macro F1: 0,87 (README ölçüm tablosu)" },
      },
      {
        label: { en: "Custom CNN (KerasTuner)", tr: "Özel CNN (KerasTuner)" },
        value: "74.66% acc",
        scope: { en: "Macro F1: 0.73 (per README benchmark table)", tr: "Macro F1: 0,73 (README ölçüm tablosu)" },
      },
      {
        label: { en: "Classical baselines", tr: "Klasik temel modeller" },
        value: "64.2%–72.1%",
        scope: { en: "Linear SVM 64.20%, DT/RF 68.50%, ResNet50v2+GBDT 72.10%", tr: "Linear SVM %64,20, DT/RF %68,50, ResNet50v2+GBDT %72,10" },
      },
    ],
    limitations: [
      {
        en: "Not clinically validated; results reflect only the 4,127-image academic dataset.",
        tr: "Klinik olarak doğrulanmamıştır; sonuçlar yalnızca 4.127 görüntülük akademik veri kümesine aittir.",
      },
      {
        en: "Dataset split provenance should be re-audited before citing external generalization.",
        tr: "Dış genelleme iddiası öncesi veri bölünmesi ayrıca incelenmelidir.",
      },
    ],
    links: [
      {
        label: { en: "GitHub repository", tr: "GitHub reposu" },
        href: "https://github.com/bugragormus/RetinalImagingML",
        external: true,
      },
      {
        label: { en: "Live Gradio Space", tr: "Canlı Gradio Space" },
        href: "https://huggingface.co/spaces/bugragormus/retinal-vision-xai",
        external: true,
      },
    ],
    visualKind: "retinal-benchmark",
    visualCaption: {
      en: "Accuracy comparison across six architectures reported in RetinalImagingML/README.md (4,127 fundus images; research benchmark only).",
      tr: "RetinalImagingML/README.md dosyasında raporlanan altı mimarinin doğruluk karşılaştırması (4.127 fundus görüntüsü; yalnızca araştırma ölçümü).",
    },
  },
  {
    slug: "oncue",
    index: "04",
    name: "OnCue",
    group: "products",
    featured: true,
    domain: {
      en: "Native Desktop & Mobile / Media Player",
      tr: "Yerel Masaüstü ve Mobil / Medya Oynatıcı",
    },
    status: {
      en: "Shipped macOS releases · Android companion",
      tr: "Yayınlanan macOS sürümleri · Android eşlikçisi",
    },
    year: "2026",
    role: {
      en: "Product design, Swift/SwiftUI macOS app, Kotlin Android companion",
      tr: "Ürün tasarımı, Swift/SwiftUI macOS uygulaması, Kotlin Android eşlikçisi",
    },
    visibility: "private-approved",
    stack: ["Swift", "SwiftUI", "AVKit", "Sparkle 2", "Keychain", "Kotlin"],
    premise: {
      en: "A native macOS media and IPTV player built on Apple AVKit with profiles, parental PIN lock, EPG schedules, and a Kotlin Android companion.",
      tr: "Profiller, ebeveyn PIN kilidi, EPG yayın akışı ve Kotlin Android eşlikçisiyle Apple AVKit tabanlı yerel macOS medya ve IPTV oynatıcı.",
    },
    context: {
      en: "Most desktop IPTV clients wrap web players or Electron shells. OnCue uses native SwiftUI, Apple AVKit/VideoToolbox hardware decoding, and Keychain storage to keep playback responsive while supporting user profiles and parental controls. The viewer supplies their own media source.",
      tr: "Masaüstü IPTV istemcilerinin çoğu web oynatıcılarını veya Electron kabuklarını kullanır. OnCue, oynatmayı tepkisel tutmak için yerel SwiftUI, Apple AVKit/VideoToolbox donanım çözümlemesi ve Keychain saklama kullanır; kullanıcı kendi medya kaynağını bağlar.",
    },
    constraints: {
      en: "Distributed outside the Mac App Store using Universal 2 packaging and Sparkle 2 delta auto-updates.",
      tr: "Mac App Store dışında Universal 2 paketleme ve Sparkle 2 delta otomatik güncelleme ile dağıtılır.",
    },
    architectureNote: {
      en: "Groups three repositories into one product ecosystem: the private macOS Swift source, the public OnCue-Releases update feed (15 releases), and the private Kotlin Android companion app.",
      tr: "Üç repoyu tek ürün ekosistemi altında birleştirir: özel macOS Swift kaynağı, açık OnCue-Releases güncelleme kanalı (15 sürüm) ve özel Kotlin Android eşlikçi uygulaması.",
    },
    architectureSteps: [
      {
        label: { en: "User Source / EPG", tr: "Kullanıcı Kaynağı / EPG" },
        detail: { en: "Xtream Codes · Keychain credentials", tr: "Xtream Codes · Keychain kimlik bilgileri" },
      },
      {
        label: { en: "AVKit / VideoToolbox", tr: "AVKit / VideoToolbox" },
        detail: { en: "Hardware-accelerated native playback", tr: "Donanım hızlandırmalı yerel oynatma" },
      },
      {
        label: { en: "Profiles & Multi-View", tr: "Profiller ve Multi-View" },
        detail: { en: "4-digit parental PIN · split streams", tr: "4 haneli ebeveyn PIN · bölünmüş yayın" },
      },
      {
        label: { en: "Sparkle 2 + Android", tr: "Sparkle 2 + Android" },
        detail: { en: "15 macOS releases · Kotlin companion", tr: "15 macOS sürümü · Kotlin eşlikçi" },
      },
    ],
    decisions: [
      {
        en: "Avoided Electron in favor of native SwiftUI and AVKit for macOS-native decoding and energy behavior.",
        tr: "macOS uyumlu donanım çözümleme ve düşük kaynak tüketimi için Electron yerine yerel SwiftUI ve AVKit tercih edildi.",
      },
      {
        en: "Separated public distribution artifacts (OnCue-Releases) from private application source code.",
        tr: "Herkese açık dağıtım paketleri (OnCue-Releases) özel uygulama kaynak kodundan ayrıldı.",
      },
    ],
    evidence: [
      {
        label: { en: "Public macOS releases", tr: "Açık macOS sürümleri" },
        value: "15 releases",
        scope: {
          en: "Verified via OnCue-Releases (latest tag v1.0.5; earlier v1.2.7–v1.1.0 tag history also present).",
          tr: "OnCue-Releases üzerinde doğrulandı (son etiket v1.0.5; daha eski v1.2.7–v1.1.0 etiket serisi de mevcut).",
        },
      },
      {
        label: { en: "Packaging target", tr: "Paketleme hedefi" },
        value: "Universal 2",
        scope: {
          en: "Documented for Apple Silicon and Intel macOS with Sparkle 2 updates.",
          tr: "Apple Silicon ve Intel macOS ile Sparkle 2 güncellemeleri için belgelendi.",
        },
      },
    ],
    limitations: [
      {
        en: "No reproducible playback benchmark artifact is currently published for 4K 60fps HDR claims, so playback is described neutrally as hardware-accelerated.",
        tr: "4K 60fps HDR iddiası için yayınlanmış bir ölçüm çıktısı olmadığından oynatma yalnızca donanım hızlandırmalı olarak tanımlanır.",
      },
      {
        en: "OnCue-Android Play Store release status is not verified as publicly live.",
        tr: "OnCue-Android Google Play yayın durumu henüz herkese açık olarak doğrulanmamıştır.",
      },
    ],
    ecosystem: {
      en: "Groups OnCue (macOS), OnCue-Releases (public updates), and OnCue-Android (Kotlin companion).",
      tr: "OnCue (macOS), OnCue-Releases (açık güncellemeler) ve OnCue-Android (Kotlin eşlikçi) tek çatı altında.",
    },
    links: [
      {
        label: { en: "Product page", tr: "Ürün sayfası" },
        href: "https://oncue.bugragormus.dev/index.html",
        external: true,
      },
      {
        label: { en: "Public releases", tr: "Açık sürümler" },
        href: "https://github.com/bugragormus/OnCue-Releases",
        external: true,
      },
    ],
    visualKind: "oncue-ecosystem",
    visualCaption: {
      en: "OnCue multi-repo product ecosystem: macOS Swift/AVKit source, Sparkle 2 release feed, and Kotlin Android companion.",
      tr: "OnCue çok repolu ürün ekosistemi: macOS Swift/AVKit kaynağı, Sparkle 2 sürüm akışı ve Kotlin Android eşlikçisi.",
    },
  },
  {
    slug: "clipcraft-studio",
    index: "05",
    name: "ClipCraft Studio",
    group: "products",
    domain: {
      en: "Native Desktop / Video Editor",
      tr: "Yerel Masaüstü / Video Editörü",
    },
    status: {
      en: "10 public releases (latest v0.8.0)",
      tr: "10 açık sürüm (son sürüm v0.8.0)",
    },
    year: "2026",
    role: {
      en: "Creator, desktop packaging, architecture",
      tr: "Geliştirici, masaüstü paketleme, mimari",
    },
    visibility: "private-approved",
    stack: ["Tauri", "Remotion", "React", "TypeScript", "Vitest", "Biome"],
    premise: {
      en: "Local Apple Silicon video editing studio running a React editor inside Tauri WKWebView with local MP4 rendering.",
      tr: "React editörünü Tauri WKWebView içinde çalıştıran ve MP4 çıktısını yerelde üreten Apple Silicon video kurgu stüdyosu.",
    },
    context: {
      en: "Migrated from an earlier Next.js/Supabase/R2 cloud architecture to a local-first macOS desktop application so projects stay on device and rendering requires no server.",
      tr: "Projelerin cihazda kalması ve MP4 üretiminin sunucu gerektirmemesi için önceki Next.js/Supabase/R2 bulut mimarisinden yerel öncelikli bir macOS masaüstü uygulamasına taşındı.",
    },
    constraints: {
      en: "Core editing and rendering work offline. Optional Gemini analysis/chat features require internet access and a user-supplied API key.",
      tr: "Temel kurgu ve render çevrimdışı çalışır. İsteğe bağlı Gemini analizi internet ve kullanıcı API anahtarı gerektirir.",
    },
    architectureNote: {
      en: "Monorepo workspace combining Tauri desktop shell, Remotion programmatic rendering, TypeScript editor UI, Vitest tests, and Biome checks.",
      tr: "Tauri masaüstü kabuğu, Remotion programatik render, TypeScript arayüzü, Vitest testleri ve Biome kontrollerini birleştiren monorepo.",
    },
    architectureSteps: [],
    decisions: [
      {
        en: "Moved MP4 rendering off cloud workers onto local Apple Silicon hardware to eliminate upload waits and server costs.",
        tr: "Yükleme beklemesi ve sunucu maliyetini ortadan kaldırmak için MP4 render bulut worker’lardan yerel Apple Silicon donanımına taşındı.",
      },
    ],
    evidence: [
      {
        label: { en: "Public releases", tr: "Açık sürümler" },
        value: "10 releases (v0.8.0)",
        scope: {
          en: "Verified via clipcraft-studio-releases on GitHub.",
          tr: "GitHub clipcraft-studio-releases üzerinden doğrulandı.",
        },
      },
    ],
    limitations: [
      {
        en: "Source repository is private; earlier Vercel deployment link returns HTTP 404 and is intentionally omitted.",
        tr: "Kaynak repo özeldir; eski Vercel bağlantısı HTTP 404 döndüğü için bilinçli olarak kaldırılmıştır.",
      },
    ],
    ecosystem: {
      en: "Groups clipcraft-studio (private monorepo) and clipcraft-studio-releases (public releases).",
      tr: "clipcraft-studio (özel monorepo) ve clipcraft-studio-releases (açık sürümler).",
    },
    links: [
      {
        label: { en: "Public releases", tr: "Açık sürümler" },
        href: "https://github.com/bugragormus/clipcraft-studio-releases",
        external: true,
      },
    ],
    visualKind: "clipcraft-local",
    visualCaption: {
      en: "Migration from cloud-worker video rendering to local Tauri + Remotion desktop rendering.",
      tr: "Bulut worker tabanlı video üretiminden yerel Tauri + Remotion masaüstü render mimarisine geçiş.",
    },
  },
  {
    slug: "settly",
    index: "06",
    name: "SETTLY",
    group: "products",
    domain: {
      en: "Mobile App / Expo & React Native",
      tr: "Mobil Uygulama / Expo ve React Native",
    },
    status: {
      en: "Private product · Active development",
      tr: "Özel ürün · Aktif geliştirme",
    },
    year: "2026",
    role: {
      en: "Mobile engineering, Supabase schema, subscriptions & widgets",
      tr: "Mobil mühendislik, Supabase şeması, abonelik ve widget’lar",
    },
    visibility: "private-approved",
    stack: ["Expo", "React Native", "TypeScript", "Supabase", "RevenueCat"],
    premise: {
      en: "Cross-platform mobile app connecting nearby gym-goers with push notifications, home-screen widgets, and subscription support.",
      tr: "Yakındaki spor salonu kullanıcılarını bildirimler, ana ekran widget’ları ve abonelik desteğiyle buluşturan çapraz platform mobil uygulama.",
    },
    context: {
      en: "Built on Expo ~58 / React Native 0.88 with Supabase backend, Sign in with Apple, RevenueCat subscriptions, Google Mobile Ads (verified via app-ads.txt on this domain), and iOS/Android widgets.",
      tr: "Expo ~58 / React Native 0.88 üzerinde Supabase backend, Apple ile Giriş, RevenueCat abonelikleri, Google Mobile Ads (bu alan adındaki app-ads.txt ile doğrulanır) ve iOS/Android widget desteğiyle geliştirildi.",
    },
    constraints: {
      en: "Sensitive keys, store credentials, and ad unit IDs are excluded from public documentation.",
      tr: "Hassas anahtarlar, mağaza bilgileri ve reklam birimi kimlikleri kamuya açık belgelerin dışındadır.",
    },
    architectureNote: {
      en: "TypeScript mobile client backed by Supabase Postgres/Auth/PLpgSQL functions with secure token storage.",
      tr: "Güvenli oturum saklama ve Supabase Postgres/Auth/PLpgSQL fonksiyonlarıyla desteklenen TypeScript mobil istemcisi.",
    },
    architectureSteps: [],
    decisions: [],
    evidence: [
      {
        label: { en: "Domain verification", tr: "Alan adı doğrulaması" },
        value: "app-ads.txt live",
        scope: { en: "Served at bugragormus.dev/app-ads.txt (HTTP 200).", tr: "bugragormus.dev/app-ads.txt adresinde aktif (HTTP 200)." },
      },
    ],
    limitations: [
      {
        en: "Source repository is private; public store launch status is not claimed.",
        tr: "Kaynak repo özeldir; herkese açık mağaza yayını iddia edilmemektedir.",
      },
    ],
    links: [],
    visualKind: "none",
    visualCaption: { en: "", tr: "" },
  },
  {
    slug: "moonticket",
    index: "07",
    name: "MoonTicket",
    group: "products",
    domain: {
      en: "iOS Audio App / SwiftUI",
      tr: "iOS Ses Uygulaması / SwiftUI",
    },
    status: {
      en: "Pre-launch working title",
      tr: "Yayın öncesi çalışma adı",
    },
    year: "2026",
    role: {
      en: "Product spec, design system, iOS SwiftUI + AVFoundation app",
      tr: "Ürün şartnamesi, tasarım sistemi, iOS SwiftUI + AVFoundation uygulaması",
    },
    visibility: "private-approved",
    stack: ["Swift", "SwiftUI", "AVFoundation", "Python"],
    premise: {
      en: "iPhone-only atmospheric sleep-story app structured around calm nocturnal journeys and separate narration/ambience audio layers.",
      tr: "Sakin gece yolculukları ve ayrı anlatım/ortam ses katmanları üzerine kurulu, yalnızca iPhone hedefli sesli uyku uygulaması.",
    },
    context: {
      en: "Designed around zero friction at launch—no account wall, no streaks, no ads, and strict audio mastering rules keeping narration and ambient soundscapes as separate tracks.",
      tr: "Açılışta sıfır sürtünme ilkesiyle tasarlandı: hesap zorunluluğu yok, seri baskısı yok, reklam yok; anlatım ve ortam sesleri her zaman ayrı kanallarda tutulur.",
    },
    constraints: {
      en: "iPhone-only target (iPad/Catalyst disabled). Working title trademark and domain availability still pending before App Store release.",
      tr: "Yalnızca iPhone hedefi. Mağaza çıkışı öncesi çalışma adı marka ve alan adı kontrolü bekliyor.",
    },
    architectureNote: {
      en: "SwiftUI client with custom night-mode design tokens (MoonTicket-UI) and verified episode catalog JSON.",
      tr: "Özel gece modu tasarım token’ları (MoonTicket-UI) ve doğrulanmış bölüm kataloğu JSON yapısına sahip SwiftUI istemcisi.",
    },
    architectureSteps: [],
    decisions: [],
    evidence: [],
    limitations: [
      {
        en: "Pre-launch; not yet released on the App Store.",
        tr: "Yayın öncesi aşamadadır; henüz App Store’da değildir.",
      },
    ],
    links: [],
    visualKind: "none",
    visualCaption: { en: "", tr: "" },
  },
  {
    slug: "nalburos",
    index: "08",
    name: "NalburOS",
    group: "products",
    domain: {
      en: "Web PWA / Offline-First POS",
      tr: "Web PWA / Çevrimdışı Öncelikli POS",
    },
    status: {
      en: "In development · Private",
      tr: "Geliştirme aşamasında · Özel",
    },
    year: "2026",
    role: {
      en: "System design, Next.js PWA, Supabase schema & offline queue",
      tr: "Sistem tasarımı, Next.js PWA, Supabase şeması ve çevrimdışı kuyruk",
    },
    visibility: "private-approved",
    stack: ["Next.js 15", "TypeScript", "Supabase", "Dexie / IndexedDB", "Zod"],
    premise: {
      en: "Offline-first hardware-store inventory, POS, and credit-ledger PWA built on an immutable stock-movement ledger and integer money math.",
      tr: "Değiştirilemez stok hareket defteri ve tam sayı para aritmetiği üzerine kurulu, çevrimdışı çalışan nalbur stok, POS ve cari hesap PWA’sı.",
    },
    context: {
      en: "Models domain realities of hardware retail: multi-barcode SKUs (piece/box), unit conversions (roll/meter), FX-adjusted pricing hints, and credit accounts for tradespeople.",
      tr: "Hırdavat perakendesinin gerçeklerini modeller: çoklu barkod (adet/kutu), birim dönüşümü (rulo/metre), kur bazlı fiyat önerisi ve ustalar için cari hesap.",
    },
    constraints: {
      en: "No floating-point currency math (integer kuruş / NUMERIC(14,4)); no direct fiscal receipt issuance—focuses on pre-accounting, stock, and audit log.",
      tr: "Para hesabında float kullanılmaz (tam sayı kuruş / NUMERIC(14,4)); mali fiş yerine ön muhasebe, stok, cari ve denetim kaydı katmanına odaklanır.",
    },
    architectureNote: {
      en: "Next.js 15 PWA with Dexie/IndexedDB local sync queue for offline checkout, syncing into PostgreSQL/Supabase Realtime with append-only stock_movements.",
      tr: "Çevrimdışı kasa için Dexie/IndexedDB yerel senkron kuyruğu ve ekleme-yalnızca (append-only) stock_movements tablosuna sahip PostgreSQL/Supabase Realtime.",
    },
    architectureSteps: [],
    decisions: [],
    evidence: [],
    limitations: [
      {
        en: "In development; not deployed as a live commercial service.",
        tr: "Geliştirme aşamasındadır; canlı ticari hizmet olarak yayında değildir.",
      },
    ],
    links: [],
    visualKind: "none",
    visualCaption: { en: "", tr: "" },
  },
  {
    slug: "padok",
    index: "09",
    name: "Padok",
    group: "research",
    domain: {
      en: "Applied Analytics / Static MVP",
      tr: "Uygulamalı Analitik / Statik MVP",
    },
    status: {
      en: "Public static MVP",
      tr: "Açık statik MVP",
    },
    year: "2026",
    role: {
      en: "Data modeling, ingestion scripts, GitHub Pages app",
      tr: "Veri modelleme, veri alma betikleri, GitHub Pages uygulaması",
    },
    visibility: "public",
    stack: ["Python", "JavaScript", "SQLite", "GitHub Actions", "GitHub Pages"],
    premise: {
      en: "Explainable Gazi Derby route analytics MVP comparing historical prep-race signals across 2020–2025 reports.",
      tr: "2020–2025 raporları üzerinde Gazi Koşusu rota sinyallerini açıklanabilir metriklerle inceleyen statik MVP.",
    },
    context: {
      en: "Instead of collapsing a race into an opaque black-box score, Padok exposes prep-race participation (including non-participation as a signal) alongside historical outcomes.",
      tr: "Yarışı tek bir kara kutu puana indirgemek yerine, hazırlık koşusu katılımlarını (katılmama bilgisi dahil) geçmiş sonuçlarla yan yana gösterir.",
    },
    constraints: {
      en: "Intentionally static, dependency-light MVP. Earlier portfolio claims of '100k+ records' were removed as unverified in repository documentation.",
      tr: "Bilinçli olarak bağımlılığı düşük statik MVP. Önceki sitedeki '100k+ kayıt' iddiası repo belgelerinde doğrulanamadığı için kaldırılmıştır.",
    },
    architectureNote: {
      en: "TJK ingestion scripts normalize data into SQLite and export static JSON artifacts served on GitHub Pages.",
      tr: "TJK veri betikleri kayıtları SQLite’a normalize eder ve GitHub Pages üzerinde sunulan statik JSON çıktılarını üretir.",
    },
    architectureSteps: [],
    decisions: [],
    evidence: [
      {
        label: { en: "Live static site", tr: "Canlı statik site" },
        value: "HTTP 200",
        scope: { en: "2020–2025 historical route reports published on GitHub Pages.", tr: "GitHub Pages üzerinde 2020–2025 rota raporları yayında." },
      },
    ],
    limitations: [
      {
        en: "Not a betting tool or validated predictive engine.",
        tr: "Bahis aracı veya doğrulanmış bir tahmin motoru değildir.",
      },
    ],
    links: [
      {
        label: { en: "Live site", tr: "Canlı site" },
        href: "https://bugragormus.github.io/Padok/",
        external: true,
      },
      {
        label: { en: "GitHub repository", tr: "GitHub reposu" },
        href: "https://github.com/bugragormus/Padok",
        external: true,
      },
    ],
    visualKind: "none",
    visualCaption: { en: "", tr: "" },
  },
  {
    slug: "medya-studyosu",
    index: "10",
    name: "Medya Stüdyosu",
    group: "applied",
    domain: {
      en: "Media Automation / Local Pipeline",
      tr: "Medya Otomasyonu / Yerel İş Akışı",
    },
    status: {
      en: "Public local tool",
      tr: "Açık yerel araç",
    },
    year: "2026",
    role: {
      en: "Solo developer",
      tr: "Geliştirici",
    },
    visibility: "public",
    stack: ["Node.js 22", "FFmpeg", "Puppeteer", "Ollama", "Gemini (optional)"],
    premise: {
      en: "Local content production panel turning prompts into landscape and portrait video assets without auto-uploading.",
      tr: "Otomatik yükleme yapmadan fikirleri yatay ve dikey video çıktılarına dönüştüren yerel içerik üretim paneli.",
    },
    context: {
      en: "Runs at 127.0.0.1:4173 using local Ollama (qwen3:8b) by default so core script/quiz generation requires no paid API key. Optional Gemini support requires user key.",
      tr: "Varsayılan olarak yerel Ollama (qwen3:8b) ile 127.0.0.1:4173 adresinde çalışır; isteğe bağlı Gemini desteği kullanıcı anahtarı gerektirir.",
    },
    constraints: {
      en: "Explicitly performs no automatic upload to YouTube; outputs remain local drafts for review.",
      tr: "YouTube’a otomatik yükleme yapmaz; çıktılar inceleme için yerel taslak olarak kalır.",
    },
    architectureNote: {
      en: "Node.js orchestrates Puppeteer visual capture, TTS, and FFmpeg compositing.",
      tr: "Node.js; Puppeteer görsel üretimini, seslendirmeyi ve FFmpeg birleştirmesini koordine eder.",
    },
    architectureSteps: [],
    decisions: [],
    evidence: [],
    limitations: [
      {
        en: "Generated ideas and titles are not measured SEO/trend scores.",
        tr: "Üretilen fikir ve başlıklar ölçülmüş SEO/trend puanı değildir.",
      },
    ],
    links: [
      {
        label: { en: "GitHub repository", tr: "GitHub reposu" },
        href: "https://github.com/bugragormus/youtube-otomasyon",
        external: true,
      },
    ],
    visualKind: "none",
    visualCaption: { en: "", tr: "" },
  },
  {
    slug: "stock-tracking",
    index: "11",
    name: "Inditex Stock Tracker",
    group: "applied",
    domain: {
      en: "Web Dashboard & Automation",
      tr: "Web Paneli ve Otomasyon",
    },
    status: {
      en: "Private project",
      tr: "Özel proje",
    },
    year: "2026",
    role: {
      en: "Scraper architecture, dashboard, Telegram bot",
      tr: "Veri izleme mimarisi, panel, Telegram botu",
    },
    visibility: "private-approved",
    stack: ["Python", "Docker Compose", "Tailwind CSS", "Telegram Bot"],
    premise: {
      en: "Containerized stock monitor with deduplicated URL polling and instant Telegram restock alerts across six apparel brands.",
      tr: "Altı giyim markasında tekilleştirilmiş URL sorgulama ve anlık Telegram stok bildirimi sunan Docker tabanlı takip sistemi.",
    },
    context: {
      en: "Monitors size availability while polling each shared product URL once per cycle across subscribers.",
      tr: "Aynı ürünü birden fazla kullanıcı takip etse de her döngüde tek istek atarak beden durumlarını günceller.",
    },
    constraints: {
      en: "Private repository; target scraping implementation details are omitted from public docs.",
      tr: "Özel repodur; hedef kazıyıcı ayrıntıları kamuya açık belgelerin dışındadır.",
    },
    architectureNote: {
      en: "Python polling service packaged with Docker Compose, paired with a web dashboard and one-click Telegram sync.",
      tr: "Docker Compose ile paketlenmiş Python servisi, web paneli ve tek tıkla Telegram eşleştirmesi.",
    },
    architectureSteps: [],
    decisions: [],
    evidence: [],
    limitations: [],
    links: [],
    visualKind: "none",
    visualCaption: { en: "", tr: "" },
  },
  {
    slug: "finance-report",
    index: "12",
    name: "Finance Report Engine",
    group: "applied",
    domain: {
      en: "Data Analysis / Streamlit",
      tr: "Veri Analizi / Streamlit",
    },
    status: {
      en: "Public tool",
      tr: "Açık araç",
    },
    year: "2025",
    role: {
      en: "Python developer",
      tr: "Python geliştirici",
    },
    visibility: "public",
    stack: ["Python", "Streamlit"],
    premise: {
      en: "Dedicated web interface for reviewing and summarizing financial reports.",
      tr: "Finansal raporları incelemek ve özetlemek için Streamlit tabanlı web arayüzü.",
    },
    context: {
      en: "Compact reporting tool written in Python with configurable views.",
      tr: "Yapılandırılabilir görünümlere sahip Python tabanlı raporlama aracı.",
    },
    constraints: {
      en: "Public source code; not positioned as an enterprise accounting system.",
      tr: "Açık kaynak kodludur; kurumsal muhasebe sistemi olarak konumlandırılmaz.",
    },
    architectureNote: {
      en: "Streamlit frontend with modular Python utilities and configuration.",
      tr: "Modüler Python araçları ve yapılandırmaya sahip Streamlit arayüzü.",
    },
    architectureSteps: [],
    decisions: [],
    evidence: [],
    limitations: [],
    links: [
      {
        label: { en: "GitHub repository", tr: "GitHub reposu" },
        href: "https://github.com/bugragormus/Finance-Report",
        external: true,
      },
    ],
    visualKind: "none",
    visualCaption: { en: "", tr: "" },
  },
  {
    slug: "fabriebank",
    index: "13",
    name: "FabrieBank",
    group: "applied",
    domain: {
      en: "Backend Engineering / Internship",
      tr: "Backend Mühendisliği / Staj",
    },
    status: {
      en: "Public internship project",
      tr: "Açık staj projesi",
    },
    year: "2023",
    role: {
      en: "Software Developer Intern (VakıfBank)",
      tr: "Yazılım Geliştirme Stajyeri (VakıfBank)",
    },
    visibility: "public",
    stack: ["C#", ".NET", "SQL", "PostgreSQL"],
    premise: {
      en: "Layered banking application separating API, admin UI, business logic, and data access layers.",
      tr: "API, yönetim paneli, iş mantığı ve veri erişim katmanlarını ayıran katmanlı bankacılık uygulaması.",
    },
    context: {
      en: "Built during the 2023 summer internship at Türkiye Vakıflar Bankası T.A.O. Organized into FabrieBank.API, FabrieBank.Admin, FabrieBank.BLL, and FabrieBank.DAL.",
      tr: "2023 yaz stajında Türkiye Vakıflar Bankası T.A.O. bünyesinde FabrieBank.API, Admin, BLL ve DAL katmanlarıyla geliştirildi.",
    },
    constraints: {
      en: "Internship learning project; unverified ACID/double-entry guarantees were removed from the description.",
      tr: "Staj projesidir; doğrulanmamış ACID/çift kayıt iddiaları açıklamadan çıkarılmıştır.",
    },
    architectureNote: {
      en: "Classic N-tier .NET solution with SQL persistence.",
      tr: "SQL veri tabanlı klasik katmanlı .NET çözümü.",
    },
    architectureSteps: [],
    decisions: [],
    evidence: [],
    limitations: [],
    links: [
      {
        label: { en: "GitHub repository", tr: "GitHub reposu" },
        href: "https://github.com/bugragormus/FabrieBank",
        external: true,
      },
    ],
    visualKind: "none",
    visualCaption: { en: "", tr: "" },
  },
  {
    slug: "lunasol",
    index: "14",
    name: "Lunasol Events",
    group: "applied",
    domain: {
      en: "Web / Multilingual Site",
      tr: "Web / Çok Dilli Site",
    },
    status: {
      en: "Client web project · Private",
      tr: "Müşteri web projesi · Özel",
    },
    year: "2026",
    role: {
      en: "Full-stack web developer",
      tr: "Full-stack web geliştirici",
    },
    visibility: "private-approved",
    stack: ["Next.js 16", "TypeScript", "Supabase", "next-intl", "Cloudinary"],
    premise: {
      en: "Multilingual event website backed by Supabase and Cloudinary asset delivery.",
      tr: "Supabase ve Cloudinary medya dağıtımıyla desteklenen çok dilli etkinlik web sitesi.",
    },
    context: {
      en: "Built with Next.js 16 App Router, React 19, next-intl localization, and Framer Motion.",
      tr: "Next.js 16 App Router, React 19, next-intl yerelleştirme ve Framer Motion ile geliştirildi.",
    },
    constraints: {
      en: "Private repository; no client data disclosed.",
      tr: "Özel repodur; müşteri verisi paylaşılmaz.",
    },
    architectureNote: { en: "Localized Next.js frontend with Supabase backend.", tr: "Supabase destekli çok dilli Next.js arayüzü." },
    architectureSteps: [],
    decisions: [],
    evidence: [],
    limitations: [],
    links: [],
    visualKind: "none",
    visualCaption: { en: "", tr: "" },
  },
  {
    slug: "troysarl",
    index: "15",
    name: "Troysarl Portal",
    group: "applied",
    domain: {
      en: "Web / Production Client Site",
      tr: "Web / Canlı Müşteri Sitesi",
    },
    status: {
      en: "Live website",
      tr: "Canlı web sitesi",
    },
    year: "2026",
    role: {
      en: "Full-stack web developer",
      tr: "Full-stack web geliştirici",
    },
    visibility: "public",
    stack: ["Next.js 15", "TypeScript", "Supabase", "Cloudinary", "Playwright", "Jest"],
    premise: {
      en: "Production web portal and client platform live at troysarl.com.",
      tr: "troysarl.com adresinde yayında olan canlı web portalı ve müşteri platformu.",
    },
    context: {
      en: "Built with Next.js, TypeScript, Supabase, Cloudinary, and automated unit/E2E test tooling.",
      tr: "Next.js, TypeScript, Supabase, Cloudinary ve otomatik birim/E2E test araçlarıyla geliştirildi.",
    },
    constraints: {
      en: "Client-facing details kept concise.",
      tr: "Müşteri kaynaklı ayrıntılar kısa tutulmuştur.",
    },
    architectureNote: { en: "Next.js web application with Supabase and Cloudinary.", tr: "Supabase ve Cloudinary kullanan Next.js web uygulaması." },
    architectureSteps: [],
    decisions: [],
    evidence: [
      {
        label: { en: "Live deployment", tr: "Canlı yayın" },
        value: "HTTP 200",
        scope: { en: "troysarl.com", tr: "troysarl.com" },
      },
    ],
    limitations: [],
    links: [
      {
        label: { en: "Visit troysarl.com", tr: "troysarl.com’a git" },
        href: "https://troysarl.com",
        external: true,
      },
    ],
    visualKind: "none",
    visualCaption: { en: "", tr: "" },
  },
];

export const archiveEntries = [
  {
    name: "Feature-Extraction-ResNet-SVM",
    year: "2024",
    type: { en: "Research archive", tr: "Araştırma arşivi" },
    note: {
      en: "Notebooks exploring pretrained ResNet variants with SVM classifiers.",
      tr: "Önceden eğitilmiş ResNet türevleri ve SVM sınıflandırıcılarını inceleyen notebook’lar.",
    },
  },
  {
    name: "Data-Analysis-and-Machine-Learning-Template",
    year: "2025",
    type: { en: "Template", tr: "Şablon" },
    note: {
      en: "Reusable Streamlit starting template for exploratory data analysis and modeling.",
      tr: "Keşifsel veri analizi ve modelleme için yeniden kullanılabilir Streamlit başlangıç şablonu.",
    },
  },
  {
    name: "DerinOgrenmeFinal",
    year: "2024",
    type: { en: "Group coursework (4 students)", tr: "Grup ödevi (4 öğrenci)" },
    note: {
      en: "Pneumonia X-ray classification comparison (Kırklareli University).",
      tr: "Zatürre X-ray sınıflandırma karşılaştırması (Kırklareli Üniversitesi).",
    },
  },
  {
    name: "OpenCV_Template_Mapping",
    year: "2023",
    type: { en: "Pair coursework (2 students)", tr: "İkili ödev (2 öğrenci)" },
    note: {
      en: "Template matching and complexity analysis in Python/OpenCV.",
      tr: "Python/OpenCV ile şablon eşleştirme ve karmaşıklık analizi.",
    },
  },
];

export const retinalBenchmarkRows = [
  { model: "InceptionV3 (Transfer Learning)", acc: 93.25 },
  { model: "ResNet50 + RBF-SVM Hybrid", acc: 88.40 },
  { model: "Custom CNN (KerasTuner)", acc: 74.66 },
  { model: "ResNet50v2 + GBDT", acc: 72.10 },
  { model: "Decision Tree & Random Forest", acc: 68.50 },
  { model: "Linear SVM", acc: 64.20 },
];

export function pickText(text: LocalizedText, locale: Locale): string {
  return text[locale];
}

export function getFeaturedProjects(): ProjectRecord[] {
  return projects.filter((p) => p.featured);
}

export function getProjectBySlug(slug: string): ProjectRecord | undefined {
  return projects.find((p) => p.slug === slug);
}
