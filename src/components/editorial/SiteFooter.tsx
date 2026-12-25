"use client";

import Link from "next/link";
import { useLocale } from "@/context/PortfolioLocaleContext";
import { contactInfo, pickText, siteCopy } from "@/data/portfolio";

export default function SiteFooter() {
  const { locale } = useLocale();

  return (
    <footer
      className="border-t mt-auto"
      style={{ borderColor: "var(--line)", backgroundColor: "var(--paper)" }}
    >
      <div className="container-editorial py-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div className="flex flex-col gap-1">
          <span className="text-[0.9375rem] font-medium" style={{ color: "var(--ink)" }}>
            {siteCopy.footer.rights}
          </span>
          <span className="font-mono-meta">
            {pickText(siteCopy.role, locale)}
          </span>
        </div>

        <nav
          aria-label="Footer links"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.9375rem]"
          style={{ color: "var(--muted)" }}
        >
          <a
            href={contactInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link min-h-[44px] inline-flex items-center"
          >
            GitHub
          </a>
          <a
            href={contactInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link min-h-[44px] inline-flex items-center"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${contactInfo.email}`}
            className="editorial-link min-h-[44px] inline-flex items-center"
          >
            {contactInfo.email}
          </a>
          <Link
            href={contactInfo.cvHref}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link min-h-[44px] inline-flex items-center"
          >
            {pickText(siteCopy.footer.cv, locale)} ↗
          </Link>
        </nav>
      </div>
    </footer>
  );
}
