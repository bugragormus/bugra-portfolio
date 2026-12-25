"use client";

import type { ProjectRecord } from "@/data/portfolio";
import { pickText, retinalBenchmarkRows, siteCopy } from "@/data/portfolio";
import { useLocale } from "@/context/PortfolioLocaleContext";

interface TechnicalVisualProps {
  kind: ProjectRecord["visualKind"];
  caption: string;
  compact?: boolean;
}

export default function TechnicalVisual({
  kind,
  caption,
  compact = false,
}: TechnicalVisualProps) {
  const { locale } = useLocale();
  if (kind === "none") return null;

  return (
    <figure className="w-full">
      {kind === "mygent-pipeline" && (
        <div
          className="w-full border"
          style={{
            backgroundColor: "var(--ink)",
            borderColor: "var(--ink)",
            color: "var(--paper)",
            borderRadius: "var(--radius)",
            padding: compact ? "clamp(20px, 3vw, 36px)" : "clamp(24px, 4vw, 48px)",
          }}
          role="img"
          aria-label="MyGent local execution architecture: SwiftUI app, FastAPI SQLite loopback backend, single global heavy-slot lock, and 8 local models on Apple M4 Pro 24 GB."
        >
          <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-[#3A3C38]">
            <span className="font-mono text-[0.75rem] tracking-[0.08em] uppercase text-[#B5B3AA]">
              APPLE M4 PRO · 24 GB UNIFIED MEMORY · 127.0.0.1 LOOPBACK
            </span>
            <span className="font-mono text-[0.75rem] text-[#E07A64]">
              SINGLE HEAVY-SLOT LOCK
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-6">
            {[
              { name: "Z-Image Turbo Q4", meta: "mflux · 5.50 GB · img" },
              { name: "FLUX.2 Klein 4B Q4", meta: "mflux · 4.30 GB · edit" },
              { name: "Qwen3-4B-4bit", meta: "mlx-lm · 84.03 tok/s" },
              { name: "Qwen2.5-VL-7B", meta: "mlx-vlm · JSON review" },
              { name: "PhotoAgent-7B GGUF", meta: "llama.cpp · 2.26–2.29 s" },
              { name: "SeedVR2 3B", meta: "mflux · 512→1024 upscale" },
              { name: "Kokoro-82M bf16", meta: "mlx-audio · EN RTF 0.24" },
              { name: "Chatterbox MTL v3", meta: "mlx-audio · TR/EN clone" },
            ].map((item) => (
              <div
                key={item.name}
                className="border border-[#3A3C38] px-3.5 py-3"
                style={{ borderRadius: "2px", backgroundColor: "#262825" }}
              >
                <div className="text-[0.875rem] font-medium text-[#F5F3EE]">
                  {item.name}
                </div>
                <div className="font-mono text-[0.75rem] text-[#B5B3AA] mt-1">
                  {item.meta}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 mt-6 pt-4 border-t border-[#3A3C38] font-mono text-[0.75rem] text-[#B5B3AA]">
            <span>30-min soak: 35 / 35 passed · 7 / 7 cancels</span>
            <span>69 Python tests · 5 Swift tests</span>
          </div>
        </div>
      )}

      {kind === "taketrace-timeline" && (
        <div
          className="w-full border"
          style={{
            backgroundColor: "var(--white)",
            borderColor: "var(--line)",
            borderRadius: "var(--radius)",
            padding: compact ? "20px 24px" : "28px 32px",
          }}
          role="img"
          aria-label="Diagram of TakeTrace 12-second synthetic conform test timeline with six cuts across three source clips and an example ambiguous gap left unresolved."
        >
          <div className="flex flex-wrap justify-between gap-2 pb-4 border-b" style={{ borderColor: "var(--line)" }}>
            <span className="font-mono-meta">FCP7 XML (xmeml v5) · 24 FPS · 00:00:12:00</span>
            <span className="font-mono-meta" style={{ color: "var(--accent)" }}>
              DaVinci Resolve 21 relinked
            </span>
          </div>

          <div className="grid grid-cols-12 gap-1.5 py-6">
            {[
              { span: "col-span-2", label: "A012", status: "matched", bg: "#20211F", fg: "#F5F3EE" },
              { span: "col-span-2", label: "B022", status: "matched", bg: "#3B4A44", fg: "#F5F3EE" },
              { span: "col-span-2", label: "C014", status: "matched", bg: "#20211F", fg: "#F5F3EE" },
              { span: "col-span-2", label: "A012", status: "matched", bg: "#20211F", fg: "#F5F3EE" },
              { span: "col-span-2", label: "B022", status: "review", bg: "#F5F3EE", fg: "#AD432B" },
              { span: "col-span-2", label: "C014", status: "matched", bg: "#20211F", fg: "#F5F3EE" },
            ].map((clip, i) => (
              <div
                key={i}
                className={`${clip.span} px-2 py-4 flex flex-col justify-between border`}
                style={{
                  backgroundColor: clip.bg,
                  color: clip.fg,
                  borderColor: clip.status === "review" ? "var(--accent)" : clip.bg,
                  borderStyle: clip.status === "review" ? "dashed" : "solid",
                  borderRadius: "2px",
                  minHeight: "76px",
                }}
              >
                <span className="font-mono text-[0.75rem]">{clip.label}</span>
                <span className="font-mono text-[0.6875rem] opacity-80">
                  {clip.status}
                </span>
              </div>
            ))}
          </div>

          <div className="flex justify-between font-mono-meta pt-3 border-t" style={{ borderColor: "var(--line)" }}>
            <span>00:00</span>
            <span>00:04</span>
            <span>00:08</span>
            <span>00:12</span>
          </div>
        </div>
      )}

      {kind === "retinal-benchmark" && (
        <div
          className="w-full border"
          style={{
            backgroundColor: "var(--white)",
            borderColor: "var(--line)",
            borderRadius: "var(--radius)",
            padding: compact ? "20px 24px" : "28px 32px",
          }}
          role="img"
          aria-label="Bar chart of test accuracy for six retinal image classification architectures from RetinalImagingML README."
        >
          <div className="flex flex-wrap justify-between gap-2 pb-4 border-b" style={{ borderColor: "var(--line)" }}>
            <span className="font-mono-meta">4,127 FUNDUS IMAGES · 6 ARCHITECTURES</span>
            <span className="font-mono-meta">RESEARCH ONLY</span>
          </div>

          <div className="flex flex-col gap-3.5 pt-5">
            {retinalBenchmarkRows.map((row, idx) => (
              <div key={row.model} className="grid grid-cols-12 items-center gap-3">
                <div
                  className="col-span-6 sm:col-span-5 text-[0.8125rem] truncate"
                  style={{ color: idx === 0 ? "var(--ink)" : "var(--muted)", fontWeight: idx === 0 ? 600 : 400 }}
                >
                  {row.model}
                </div>
                <div className="col-span-4 sm:col-span-5 h-2.5" style={{ backgroundColor: "#ECE9E2", borderRadius: "1px" }}>
                  <div
                    className="h-full"
                    style={{
                      width: `${row.acc}%`,
                      backgroundColor: idx === 0 ? "var(--accent)" : "#575B54",
                      borderRadius: "1px",
                    }}
                  />
                </div>
                <div
                  className="col-span-2 text-right font-mono text-[0.8125rem]"
                  style={{ color: idx === 0 ? "var(--accent)" : "var(--ink)" }}
                >
                  {row.acc.toFixed(2)}%
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {kind === "oncue-ecosystem" && (
        <div
          className="w-full border"
          style={{
            backgroundColor: "var(--white)",
            borderColor: "var(--line)",
            borderRadius: "var(--radius)",
            padding: compact ? "20px 24px" : "28px 32px",
          }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { title: "OnCue (macOS)", sub: "Swift · SwiftUI · AVKit · Keychain", tag: "Private source" },
              { title: "OnCue-Releases", sub: "Universal 2 · Sparkle 2 feed", tag: "15 public releases" },
              { title: "OnCue-Android", sub: "Kotlin · Play Store kit", tag: "Private companion" },
            ].map((node) => (
              <div
                key={node.title}
                className="border p-4 flex flex-col justify-between gap-3"
                style={{ borderColor: "var(--line)", borderRadius: "2px", backgroundColor: "var(--paper)" }}
              >
                <span className="font-mono-meta" style={{ color: "var(--accent)" }}>
                  {node.tag}
                </span>
                <div>
                  <div className="text-[1rem] font-medium" style={{ color: "var(--ink)" }}>
                    {node.title}
                  </div>
                  <div className="text-[0.8125rem] mt-1" style={{ color: "var(--muted)" }}>
                    {node.sub}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {kind === "clipcraft-local" && (
        <div
          className="w-full border"
          style={{
            backgroundColor: "var(--white)",
            borderColor: "var(--line)",
            borderRadius: "var(--radius)",
            padding: compact ? "20px 24px" : "28px 32px",
          }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border p-4" style={{ borderColor: "var(--line)", borderRadius: "2px" }}>
              <span className="font-mono-meta">EARLIER ARCHITECTURE</span>
              <div className="text-[0.9375rem] font-medium mt-2" style={{ color: "var(--muted)" }}>
                Next.js · Supabase · R2 Cloud Worker
              </div>
            </div>
            <div
              className="border p-4"
              style={{ borderColor: "var(--ink)", borderRadius: "2px", backgroundColor: "var(--ink)", color: "var(--paper)" }}
            >
              <span className="font-mono text-[0.75rem] text-[#E07A64]">CURRENT · v0.8.0</span>
              <div className="text-[0.9375rem] font-medium mt-2 text-[#F5F3EE]">
                Tauri WKWebView · Remotion · Local MP4
              </div>
            </div>
          </div>
        </div>
      )}

      <figcaption className="mt-3 flex flex-wrap justify-between gap-2 font-mono-meta">
        <span>{caption}</span>
        <span>{pickText(siteCopy.caseStudy.diagramNote, locale)}</span>
      </figcaption>
    </figure>
  );
}
