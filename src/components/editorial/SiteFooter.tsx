"use client";

import Link from "next/link";
import { useLocale } from "@/context/PortfolioLocaleContext";
import { linksMeta, siteText, t } from "@/data/portfolio";

export default function SiteFooter() {
  const { locale } = useLocale();

  return (
    <footer
      className="border-t mt-auto"
      style={{ borderColor: "var(--line)", backgroundColor: "var(--canvas)" }}
    >
      <div className="shell py-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="text-[0.9rem] font-semibold" style={{ color: "var(--ink)" }}>
            {siteText.brand}
          </span>
          <span className="text-[0.85rem]" style={{ color: "var(--muted)" }}>
            {t(siteText.role, locale)}
          </span>
        </div>

        <nav
          aria-label={locale === "en" ? "Footer links" : "Alt bağlantılar"}
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.875rem]"
          style={{ color: "var(--muted)" }}
        >
          <a href={linksMeta.github} target="_blank" rel="noopener noreferrer" className="text-link">
            GitHub
          </a>
          <a href={linksMeta.linkedin} target="_blank" rel="noopener noreferrer" className="text-link">
            LinkedIn
          </a>
          <a href={`mailto:${linksMeta.email}`} className="text-link">
            {linksMeta.email}
          </a>
          <Link href={linksMeta.resume} target="_blank" rel="noopener noreferrer" className="text-link">
            {t(siteText.footer.resume, locale)} ↗
          </Link>
        </nav>
      </div>
    </footer>
  );
}
