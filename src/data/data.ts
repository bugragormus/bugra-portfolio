export type Lang = "en" | "tr";
export type ViewMode = "recruiter" | "engineer";
export type CategoryId = "all" | "native" | "ml" | "data" | "full";
export type PageKey = "home" | "projects" | "about" | "contact";

export interface ProjectMeta {
  categories: Exclude<CategoryId, "all">[];
  stack: string[];
  url: string | null;
}

export interface PortfolioData {
  name: string;
  site: string;
  city: string;
  region: string;
  email: string;
  cv: string;
  social: Record<string, string>;
  categories: CategoryId[];
  featured: string[];
  projects: Record<string, ProjectMeta>;
  jobs: { company: string; start: string; end: string }[];
  schools: { name: string; start: string; end: string }[];
  certificates: [string, string, string][];
  lab: {
    synthetic: boolean;
    controls: ("weight" | "stamina" | "form" | "mud")[];
    min: number[];
    max: number[];
    defaults: number[];
    runners: {
      name: string;
      base: number;
      load: number;
      endurance: number;
      form: number;
      mud: number;
    }[];
  };
}

export const portfolioData: PortfolioData = {
  name: "Buğra Görmüş",
  site: "https://bugragormus.dev",
  city: "Lugano",
  region: "Ticino",
  email: "bugra.gormus@hotmail.com",
  cv: "Bugra_Gormus_CV.pdf",
  social: {
    GitHub: "https://github.com/bugragormus",
    LinkedIn: "https://linkedin.com/in/bugragormus",
  },
  categories: ["all", "native", "ml", "data", "full"],
  featured: ["taketrace", "oncue", "padok", "retinal"],
  projects: {
    taketrace: {
      categories: ["native"],
      stack: ["macOS", "SwiftUI", "Python", "FFmpeg"],
      url: "https://taketrace.bugragormus.dev",
    },
    oncue: {
      categories: ["native"],
      stack: ["macOS", "Swift", "SwiftUI", "AVKit", "Sparkle 2", "Keychain", "Kotlin"],
      url: "https://oncue.bugragormus.dev/index.html",
    },
    padok: {
      categories: ["ml", "data"],
      stack: ["Python", "SQLite", "GitHub Actions"],
      url: "https://bugragormus.github.io/Padok/",
    },
    retinal: {
      categories: ["ml"],
      stack: ["TensorFlow", "InceptionV3", "Grad-CAM", "Gradio"],
      url: "https://huggingface.co/spaces/bugragormus/retinal-vision-xai",
    },
    clipcraft: {
      categories: ["native", "full"],
      stack: ["Tauri", "Remotion", "TypeScript", "Vitest"],
      url: "https://github.com/bugragormus/clipcraft-studio-releases",
    },
    settly: {
      categories: ["full"],
      stack: ["Expo", "React Native", "TypeScript", "Supabase", "RevenueCat"],
      url: null,
    },
    nalburos: {
      categories: ["full", "data"],
      stack: ["Next.js", "TypeScript", "Supabase", "IndexedDB", "PWA"],
      url: null,
    },
    stocktracker: {
      categories: ["full", "data"],
      stack: ["Python", "Docker", "Telegram Bot", "Tailwind CSS"],
      url: null,
    },
    studio: {
      categories: ["native", "full"],
      stack: ["Node.js", "Puppeteer", "TTS", "FFmpeg"],
      url: null,
    },
    kale: {
      categories: ["data", "ml"],
      stack: ["ERP", "IoT", "SQL", "ETL"],
      url: null,
    },
    finance: {
      categories: ["data"],
      stack: ["Python", "Streamlit"],
      url: null,
    },
    fabrie: {
      categories: ["full"],
      stack: ["C#", ".NET Core", "PostgreSQL"],
      url: null,
    },
    lunasol: {
      categories: ["full"],
      stack: ["Next.js", "Supabase", "next-intl", "Cloudinary"],
      url: null,
    },
    troysarl: {
      categories: ["full"],
      stack: ["Next.js", "TypeScript", "Supabase", "Cloudinary"],
      url: "https://troysarl.com",
    },
  },
  jobs: [
    { company: "Kale Group", start: "2025-02", end: "2025-09" },
    { company: "Türkiye Vakıflar Bankası T.A.O.", start: "2023-07", end: "2023-09" },
  ],
  schools: [
    { name: "USI · Università della Svizzera italiana", start: "2025-09", end: "2027-06" },
    { name: "Kırklareli Üniversitesi", start: "2020", end: "2024" },
  ],
  certificates: [
    ["AI Agents Fundamentals", "Hugging Face", "2025"],
    ["Google Project Management", "Coursera", "2023"],
    ["Flutter Bootcamp", "Google Academy", "2023"],
    ["HarvardX Data Science", "", "2023"],
  ],
  lab: {
    synthetic: true,
    controls: ["weight", "stamina", "form", "mud"],
    min: [48, 0, 0, 0],
    max: [65, 100, 100, 100],
    defaults: [55, 45, 70, 15],
    runners: [
      { name: "A", base: 65, load: 1.3, endurance: 0.06, form: 0.18, mud: -0.14 },
      { name: "B", base: 62, load: 0.48, endurance: 0.17, form: 0.06, mud: 0.11 },
      { name: "C", base: 63, load: 0.84, endurance: 0.11, form: 0.14, mud: 0.02 },
      { name: "D", base: 61, load: 0.25, endurance: 0.2, form: 0.02, mud: 0.15 },
    ],
  },
};

export const projectIds = Object.keys(portfolioData.projects);
