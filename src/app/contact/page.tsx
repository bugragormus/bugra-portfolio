"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useLocale } from "@/context/PortfolioLocaleContext";
import { linksMeta, siteText, t } from "@/data/portfolio";

export default function ContactPage() {
  const { locale } = useLocale();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(linksMeta.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt(
        locale === "en" ? "Copy email address:" : "E-posta adresini kopyala:",
        linksMeta.email
      );
    }
  };

  return (
    <div className="shell py-14 md:py-20">
      <div className="max-w-[680px]">
        <h1 className="section-heading" style={{ fontSize: "clamp(2.25rem, 4.2vw, 3.25rem)" }}>
          {t(siteText.contact.title, locale)}
        </h1>
        <p className="text-[1.125rem] leading-[1.6] mt-4" style={{ color: "var(--muted)" }}>
          {t(siteText.contact.lead, locale)}
        </p>

        <dl className="mt-10 border-t" style={{ borderColor: "var(--line)" }}>
          <div className="py-5 border-b flex flex-wrap items-center justify-between gap-4" style={{ borderColor: "var(--line)" }}>
            <div>
              <dt className="meta-label">{t(siteText.contact.email, locale)}</dt>
              <dd className="mt-1">
                <a href={`mailto:${linksMeta.email}`} className="text-link text-[1.1rem] font-medium break-all">
                  {linksMeta.email}
                </a>
              </dd>
            </div>
            <button
              type="button"
              onClick={() => void copyEmail()}
              className="btn-outline text-[0.875rem]"
              aria-live="polite"
            >
              {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
              {t(copied ? siteText.contact.copied : siteText.contact.copy, locale)}
            </button>
          </div>

          <div className="py-5 border-b flex items-center justify-between gap-4" style={{ borderColor: "var(--line)" }}>
            <dt className="meta-label">GitHub</dt>
            <dd>
              <a
                href={linksMeta.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link inline-flex items-center gap-1 text-[1rem]"
              >
                github.com/bugragormus <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </dd>
          </div>

          <div className="py-5 border-b flex items-center justify-between gap-4" style={{ borderColor: "var(--line)" }}>
            <dt className="meta-label">LinkedIn</dt>
            <dd>
              <a
                href={linksMeta.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link inline-flex items-center gap-1 text-[1rem]"
              >
                linkedin.com/in/bugragormus <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </dd>
          </div>

          <div className="py-5 border-b flex items-center justify-between gap-4" style={{ borderColor: "var(--line)" }}>
            <dt className="meta-label">{t(siteText.contact.resume, locale)}</dt>
            <dd>
              <a
                href={linksMeta.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link inline-flex items-center gap-1 text-[1rem]"
              >
                Bugra_Gormus_CV.pdf <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
