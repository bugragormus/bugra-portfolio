"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useLocale } from "@/context/PortfolioLocaleContext";
import {
  projectsData,
  retinalChartRows,
  siteText,
  t,
  type ProjectItem,
} from "@/data/portfolio";
import { ProductImage } from "./ProductMedia";

export default function CaseStudyView({ project }: { project: ProjectItem }) {
  const { locale } = useLocale();
  const idx = projectsData.findIndex((p) => p.slug === project.slug);
  const next = projectsData[(idx + 1) % projectsData.length];

  return (
    <article className="shell py-10 md:py-16">
      <div className="mb-8">
        <Link
          href="/projects"
          className="text-link inline-flex items-center gap-1.5 text-[0.9rem] min-h-[40px]"
          style={{ color: "var(--muted)" }}
        >
          <ArrowLeft size={15} strokeWidth={1.6} aria-hidden="true" />
          {t(siteText.caseStudy.back, locale)}
        </Link>
      </div>

      {/* Header */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2 meta-label mb-3">
            <span>{t(project.domain, locale)}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
            <span aria-hidden="true">·</span>
            <span style={{ color: "var(--accent)" }}>{t(project.status, locale)}</span>
          </div>
          <h1
            className="font-semibold tracking-[-0.035em] leading-[1.06]"
            style={{ fontSize: "clamp(2.25rem, 4.5vw, 3.5rem)", color: "var(--ink)" }}
          >
            {project.name}
          </h1>
          <p className="text-[1.125rem] leading-[1.55] mt-4 max-w-[60ch]" style={{ color: "var(--muted)" }}>
            {t(project.tagline, locale)}
          </p>
        </div>

        <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
          {project.links.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className={i === 0 ? "btn-dark" : "btn-outline"}
            >
              {t(link.label, locale)}
              {link.external && <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />}
            </a>
          ))}
        </div>
      </header>

      {/* Large Authentic Hero Visual */}
      {project.heroMedia && (
        <div className="mb-12">
          {project.gallery && project.gallery.length >= 2 ? (
            <div
              className={`grid gap-4 items-start ${
                project.gallery.length === 4
                  ? "grid-cols-1 sm:grid-cols-2"
                  : project.gallery.length === 3
                  ? "grid-cols-1 sm:grid-cols-3"
                  : "grid-cols-1 md:grid-cols-2"
              }`}
            >
              {project.gallery.map((asset) => (
                <ProductImage key={asset.src} asset={asset} priority />
              ))}
            </div>
          ) : (
            <div
              className="overflow-hidden border flex items-center justify-center"
              style={{
                borderRadius: "var(--radius-lg)",
                borderColor: "var(--line)",
                backgroundColor: project.accentBg || "var(--surface)",
                padding: project.heroMedia.src.includes("icon.png") ? "56px" : "0",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.heroMedia.src}
                alt={t(project.heroMedia.alt, locale)}
                width={project.heroMedia.width}
                height={project.heroMedia.height}
                className={
                  project.heroMedia.src.includes("icon.png")
                    ? "w-32 h-32 rounded-3xl block"
                    : "w-full max-h-[620px] object-cover block"
                }
              />
            </div>
          )}
        </div>
      )}

      {/* Balanced 2-Column Editorial Layout — No unused right column */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-8 flex flex-col gap-10">
          <p className="text-[1.125rem] leading-[1.65]" style={{ color: "var(--ink)" }}>
            {t(project.summary, locale)}
          </p>

          {project.slug === "retinal-vision" && (
            <div
              className="p-6 border"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--line)",
                borderRadius: "var(--radius-md)",
              }}
            >
              <div className="meta-label mb-4">
                {locale === "en"
                  ? "TEST ACCURACY · 4,127 FUNDUS SCANS"
                  : "TEST DOĞRULUĞU · 4.127 FUNDUS GÖRÜNTÜSÜ"}
              </div>
              <div className="flex flex-col gap-2.5">
                {retinalChartRows.map((row, i) => (
                  <div key={row.label} className="grid grid-cols-12 items-center gap-3">
                    <span className="col-span-5 text-[0.875rem]" style={{ color: i === 0 ? "var(--ink)" : "var(--muted)", fontWeight: i === 0 ? 600 : 400 }}>
                      {row.label}
                    </span>
                    <div className="col-span-5 h-2.5 rounded-sm" style={{ backgroundColor: "#EFEFE9" }}>
                      <div
                        className="h-full rounded-sm"
                        style={{
                          width: `${row.value}%`,
                          backgroundColor: i === 0 ? "var(--accent)" : "#787873",
                        }}
                      />
                    </div>
                    <span className="col-span-2 text-right font-mono text-[0.8rem]" style={{ color: i === 0 ? "var(--accent)" : "var(--ink)" }}>
                      {row.value.toFixed(2)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {project.sections.map((section) => (
            <section key={section.title.en} className="border-t pt-7" style={{ borderColor: "var(--line)" }}>
              <h2 className="text-[1.35rem] font-semibold tracking-[-0.02em] mb-3" style={{ color: "var(--ink)" }}>
                {t(section.title, locale)}
              </h2>
              <p className="text-[1rem] leading-[1.68]" style={{ color: "var(--muted)" }}>
                {t(section.body, locale)}
              </p>
              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-4 flex flex-col gap-2.5">
                  {section.bullets.map((b, i) => (
                    <li
                      key={i}
                      className="text-[0.95rem] leading-[1.6] pl-4 border-l"
                      style={{ borderColor: "var(--line-strong)", color: "var(--ink)" }}
                    >
                      {t(b, locale)}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {project.limitations && project.limitations.length > 0 && (
            <section
              className="p-6 border"
              style={{
                borderColor: "var(--line)",
                backgroundColor: "var(--surface)",
                borderRadius: "var(--radius-md)",
              }}
            >
              <h2 className="meta-label uppercase tracking-[0.08em] mb-3" style={{ color: "var(--accent)" }}>
                {t(siteText.caseStudy.limits, locale)}
              </h2>
              <ul className="flex flex-col gap-2">
                {project.limitations.map((lim, i) => (
                  <li key={i} className="text-[0.92rem] leading-[1.6]" style={{ color: "var(--muted)" }}>
                    — {t(lim, locale)}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Sticky Meaningful Metadata Rail */}
        <aside className="lg:col-span-4 lg:sticky lg:top-8 flex flex-col gap-6">
          {project.highlights && project.highlights.length > 0 && (
            <div
              className="p-5 border grid grid-cols-2 gap-4"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--line)",
                borderRadius: "var(--radius-md)",
              }}
            >
              {project.highlights.map((h) => (
                <div key={h.label.en}>
                  <div className="text-[1.25rem] font-semibold tracking-[-0.02em]" style={{ color: "var(--ink)" }}>
                    {h.value}
                  </div>
                  <div className="meta-label mt-0.5">{t(h.label, locale)}</div>
                </div>
              ))}
            </div>
          )}

          <dl
            className="p-5 border flex flex-col gap-4"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--line)",
              borderRadius: "var(--radius-md)",
            }}
          >
            <div>
              <dt className="meta-label">{t(siteText.caseStudy.role, locale)}</dt>
              <dd className="text-[0.92rem] mt-1" style={{ color: "var(--ink)" }}>
                {t(project.role, locale)}
              </dd>
            </div>
            <div className="pt-3 border-t" style={{ borderColor: "var(--line)" }}>
              <dt className="meta-label">{t(siteText.caseStudy.status, locale)}</dt>
              <dd className="text-[0.92rem] mt-1" style={{ color: "var(--ink)" }}>
                {t(project.status, locale)}
              </dd>
            </div>
            <div className="pt-3 border-t" style={{ borderColor: "var(--line)" }}>
              <dt className="meta-label">{t(siteText.caseStudy.year, locale)}</dt>
              <dd className="text-[0.92rem] mt-1" style={{ color: "var(--ink)" }}>
                {project.year}
              </dd>
            </div>
            <div className="pt-3 border-t" style={{ borderColor: "var(--line)" }}>
              <dt className="meta-label">{t(siteText.caseStudy.stack, locale)}</dt>
              <dd className="text-[0.875rem] mt-1.5 leading-[1.6]" style={{ color: "var(--muted)" }}>
                {project.stack.join(" · ")}
              </dd>
            </div>
          </dl>
        </aside>
      </div>

      {/* Next Project */}
      <nav
        aria-label={locale === "en" ? "Next project" : "Sıradaki proje"}
        className="mt-16 pt-8 border-t flex items-baseline justify-between flex-wrap gap-4"
        style={{ borderColor: "var(--line)" }}
      >
        <span className="meta-label">{t(siteText.caseStudy.next, locale)}</span>
        <Link
          href={`/projects/${next.slug}`}
          className="inline-flex items-center gap-2 text-[1.5rem] font-semibold tracking-[-0.025em] hover:text-[#B44730] transition-colors"
        >
          {next.name} <ArrowRight size={20} aria-hidden="true" />
        </Link>
      </nav>
    </article>
  );
}
