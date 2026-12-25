"use client";

import Link from "next/link";
import { useLocale } from "@/context/PortfolioLocaleContext";
import {
  archiveEntries,
  pickText,
  projects,
  siteCopy,
  type ProjectGroup,
} from "@/data/portfolio";

export default function ProjectsIndexPage() {
  const { locale } = useLocale();
  const groups: ProjectGroup[] = ["products", "research", "applied"];

  return (
    <div className="container-editorial py-14 md:py-24">
      <header className="mb-14 md:mb-20 reading-col">
        <p className="section-kicker mb-4">
          {pickText(siteCopy.nav.work, locale)}
        </p>
        <h1 className="heading-section" style={{ color: "var(--ink)" }}>
          {locale === "en" ? "Project index" : "Proje dizini"}
        </h1>
        <p className="body-lead mt-5" style={{ color: "var(--muted)" }}>
          {locale === "en"
            ? "Grouped by type and status. Release-only and companion repositories are documented under their parent product."
            : "Tür ve duruma göre gruplanmıştır. Sürüm ve eşlikçi repolar ana ürün altında belgelenmiştir."}
        </p>
      </header>

      {groups.map((group) => {
        const items = projects.filter((p) => p.group === group);
        return (
          <section key={group} className="mb-16 md:mb-20">
            <h2 className="section-kicker mb-5">
              {pickText(siteCopy.groups[group], locale)} ({items.length})
            </h2>
            <div className="border-t" style={{ borderColor: "var(--line)" }}>
              {items.map((proj) => (
                <Link
                  key={proj.slug}
                  href={`/projects/${proj.slug}`}
                  className="group grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 py-6 border-b items-baseline"
                  style={{ borderColor: "var(--line)" }}
                >
                  <div className="md:col-span-4">
                    <span className="text-[1.1875rem] font-medium group-hover:text-[#AD432B] transition-colors">
                      {proj.name}
                    </span>
                    {proj.ecosystem && (
                      <p className="font-mono-meta mt-1">
                        {pickText(proj.ecosystem, locale)}
                      </p>
                    )}
                  </div>
                  <div className="md:col-span-5 text-[0.9375rem]" style={{ color: "var(--muted)" }}>
                    {pickText(proj.premise, locale)}
                  </div>
                  <div className="md:col-span-2 font-mono-meta">
                    {pickText(proj.status, locale)}
                  </div>
                  <div className="md:col-span-1 md:text-right font-mono-meta">
                    {proj.year}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        );
      })}

      {/* Archive & templates */}
      <section className="mt-20">
        <h2 className="section-kicker mb-5">
          {pickText(siteCopy.groups.archive, locale)} ({archiveEntries.length})
        </h2>
        <div className="border-t" style={{ borderColor: "var(--line)" }}>
          {archiveEntries.map((entry) => (
            <div
              key={entry.name}
              className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 py-5 border-b items-baseline"
              style={{ borderColor: "var(--line)" }}
            >
              <span className="md:col-span-4 font-mono text-[0.875rem]" style={{ color: "var(--ink)" }}>
                {entry.name}
              </span>
              <span className="md:col-span-5 text-[0.9375rem]" style={{ color: "var(--muted)" }}>
                {pickText(entry.note, locale)}
              </span>
              <span className="md:col-span-2 font-mono-meta">
                {pickText(entry.type, locale)}
              </span>
              <span className="md:col-span-1 md:text-right font-mono-meta">
                {entry.year}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
