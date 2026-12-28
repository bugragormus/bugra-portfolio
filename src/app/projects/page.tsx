"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLocale } from "@/context/PortfolioLocaleContext";
import {
  archiveList,
  projectsData,
  siteText,
  t,
  type ProjectCategory,
} from "@/data/portfolio";

type FilterKey = "all" | ProjectCategory;

export default function WorkPage() {
  const { locale } = useLocale();
  const [filter, setFilter] = useState<FilterKey>("all");

  const filterKeys: FilterKey[] = ["all", "products", "ai-research", "applied"];
  const visible =
    filter === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === filter);

  const visualProjects = visible.filter((p) => p.heroMedia);
  const compactProjects = visible.filter((p) => !p.heroMedia);

  return (
    <div className="shell py-12 md:py-16">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <h1 className="section-heading" style={{ fontSize: "clamp(2rem, 3.8vw, 3rem)" }}>
            {t(siteText.workPage.title, locale)}
          </h1>
          <p className="text-[1rem] mt-2 max-w-[54ch]" style={{ color: "var(--muted)" }}>
            {t(siteText.workPage.subtitle, locale)}
          </p>
        </div>

        <div
          role="group"
          aria-label={locale === "en" ? "Filter projects" : "Projeleri filtrele"}
          className="flex flex-wrap items-center gap-2"
        >
          {filterKeys.map((key) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(key)}
                className="min-h-[40px] px-3.5 text-[0.85rem] font-medium border transition-colors"
                style={{
                  borderRadius: "var(--radius-sm)",
                  backgroundColor: active ? "var(--ink)" : "var(--surface)",
                  borderColor: active ? "var(--ink)" : "var(--line)",
                  color: active ? "var(--surface)" : "var(--muted)",
                }}
              >
                {t(siteText.workPage.filters[key], locale)}
              </button>
            );
          })}
        </div>
      </header>

      {/* Visual Exhibition Grid */}
      {visualProjects.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {visualProjects.map((proj) => {
            const isDark = (() => {
              const hex = (proj.accentBg || "").replace("#", "");
              if (hex.length !== 6) return false;
              const r = parseInt(hex.slice(0, 2), 16);
              const g = parseInt(hex.slice(2, 4), 16);
              const b = parseInt(hex.slice(4, 6), 16);
              return (0.299 * r + 0.587 * g + 0.114 * b) < 140;
            })();
            return (
              <Link
                key={proj.slug}
                href={`/projects/${proj.slug}`}
                className="showcase-card flex flex-col justify-between p-5"
                style={{
                  backgroundColor: proj.accentBg || "var(--surface)",
                  borderColor: isDark ? "rgba(255,255,255,0.1)" : "var(--line)",
                  color: isDark ? (proj.accentText || "#FFFFFF") : "var(--ink)",
                }}
              >
                <div>
                  <div
                    className="aspect-[16/10] overflow-hidden mb-4 flex items-center justify-center"
                    style={{
                      borderRadius: "var(--radius-sm)",
                      backgroundColor: isDark ? "rgba(255,255,255,0.06)" : "var(--surface-subtle)",
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={proj.heroMedia!.src}
                      alt={t(proj.heroMedia!.alt, locale)}
                      width={proj.heroMedia!.width}
                      height={proj.heroMedia!.height}
                      loading="lazy"
                      className={
                        proj.heroMedia!.src.includes("iphone-")
                          ? "h-full w-auto rounded-lg block zoom-media py-2"
                          : "zoom-media w-full h-full object-cover object-top block"
                      }
                    />
                  </div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span
                        className="meta-label block truncate"
                        style={{ color: isDark ? "rgba(255,255,255,0.65)" : "var(--muted)" }}
                      >
                        {t(proj.domain, locale)}
                      </span>
                      <h2 className="text-[1.25rem] font-semibold mt-0.5 leading-snug">
                        {proj.name}
                      </h2>
                    </div>
                    <ArrowUpRight
                      size={17}
                      className="shrink-0 mt-1"
                      style={{ color: isDark ? "rgba(255,255,255,0.65)" : "var(--muted)" }}
                      aria-hidden="true"
                    />
                  </div>
                  <p
                    className="text-[0.9rem] mt-2 leading-[1.55]"
                    style={{ color: isDark ? "rgba(255,255,255,0.78)" : "var(--muted)" }}
                  >
                    {t(proj.tagline, locale)}
                  </p>
                </div>
                <div
                  className="meta-label mt-4 pt-3 border-t flex justify-between"
                  style={{
                    borderColor: isDark ? "rgba(255,255,255,0.12)" : "var(--line)",
                    color: isDark ? "rgba(255,255,255,0.6)" : "var(--muted)",
                  }}
                >
                  <span>{t(proj.status, locale)}</span>
                  <span>{proj.year}</span>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {/* Compact Secondary Projects */}
      {compactProjects.length > 0 && (
        <section className="mb-14">
          <div className="border-t" style={{ borderColor: "var(--line)" }}>
            {compactProjects.map((proj) => (
              <Link
                key={proj.slug}
                href={`/projects/${proj.slug}`}
                className="group grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 py-4 border-b items-baseline"
                style={{ borderColor: "var(--line)" }}
              >
                <span className="md:col-span-3 text-[1rem] font-medium group-hover:text-[#B44730] transition-colors">
                  {proj.name}
                </span>
                <span className="md:col-span-6 text-[0.9rem]" style={{ color: "var(--muted)" }}>
                  {t(proj.tagline, locale)}
                </span>
                <span className="md:col-span-2 meta-label">{t(proj.domain, locale)}</span>
                <span className="md:col-span-1 md:text-right meta-label">{proj.year}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Archive */}
      <section className="pt-8 border-t" style={{ borderColor: "var(--line)" }}>
        <h2 className="meta-label uppercase tracking-[0.08em] mb-4">
          {t(siteText.workPage.archiveTitle, locale)}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {archiveList.map((item) => (
            <div
              key={item.name}
              className="border p-4"
              style={{
                borderColor: "var(--line)",
                backgroundColor: "var(--surface)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              <div className="font-mono text-[0.8rem] break-words" style={{ color: "var(--ink)" }}>
                {item.name}
              </div>
              <div className="meta-label mt-1.5 flex justify-between">
                <span>{t(item.label, locale)}</span>
                <span>{item.year}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
