"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useLocale } from "@/context/PortfolioLocaleContext";
import { linksMeta } from "@/data/portfolio";

const copy = {
  eyebrowLeft: { en: "GET IN TOUCH", tr: "İLETİŞİM" },
  headline: {
    en: "Let’s build something together.",
    tr: "Birlikte bir şeyler üretelim.",
  },
  support: {
    en: "Open to software engineering roles, applied AI projects and product collaborations.",
    tr: "Yazılım mühendisliği pozisyonları, uygulamalı yapay zekâ projeleri ve ürün iş birliklerine açığım.",
  },
  sendBtn: { en: "Send an email", tr: "E-posta gönder" },
  copyBtn: { en: "Copy email", tr: "E-postayı kopyala" },
  copiedBtn: { en: "Email copied", tr: "E-posta kopyalandı" },
  eyebrowRight: { en: "ELSEWHERE", tr: "DİĞER BAĞLANTILAR" },
  rows: [
    {
      title: { en: "GitHub", tr: "GitHub" },
      desc: {
        en: "Source code & independent projects",
        tr: "Kaynak kod ve bağımsız projeler",
      },
      href: linksMeta.github,
    },
    {
      title: { en: "LinkedIn", tr: "LinkedIn" },
      desc: {
        en: "Professional background",
        tr: "Profesyonel geçmiş",
      },
      href: linksMeta.linkedin,
    },
    {
      title: { en: "Résumé", tr: "Özgeçmiş" },
      desc: {
        en: "Experience, education & technical skills",
        tr: "Deneyim, eğitim ve teknik yetkinlikler",
      },
      href: linksMeta.resume,
    },
  ],
};

export default function ContactPage() {
  const { locale } = useLocale();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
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
    <div className="shell py-14 md:py-24 lg:py-28 flex items-center">
      <div className="w-full grid grid-cols-1 lg:grid-cols-[11fr_9fr] gap-14 lg:gap-20 items-start lg:items-center">
        {/* Left column (55%) */}
        <div>
          <p className="meta-label uppercase tracking-[0.1em] mb-4">
            {copy.eyebrowLeft[locale]}
          </p>

          <h1
            className="font-semibold tracking-[-0.035em] leading-[1.06]"
            style={{
              fontSize: "clamp(2.25rem, 4.4vw, 3.5rem)",
              color: "var(--ink)",
              maxWidth: "14ch",
            }}
          >
            {copy.headline[locale]}
          </h1>

          <p
            className="text-[1.0625rem] leading-[1.6] mt-5 max-w-[46ch]"
            style={{ color: "var(--muted)" }}
          >
            {copy.support[locale]}
          </p>

          <div
            className="mt-9 pt-8 border-t"
            style={{ borderColor: "var(--line)" }}
          >
            <a
              href={`mailto:${linksMeta.email}`}
              className="text-link inline-block font-medium break-all"
              style={{
                fontSize: "clamp(1.125rem, 2vw, 1.375rem)",
                color: "var(--ink)",
                letterSpacing: "-0.015em",
              }}
            >
              {linksMeta.email}
            </a>

            <div className="flex flex-wrap items-center gap-3 mt-6">
              <a href={`mailto:${linksMeta.email}`} className="btn-dark">
                <Mail size={15} strokeWidth={1.7} aria-hidden="true" />
                {copy.sendBtn[locale]}
              </a>

              <button
                type="button"
                onClick={() => void handleCopy()}
                className="btn-outline"
                aria-live="polite"
              >
                {copied ? (
                  <Check size={15} strokeWidth={1.7} aria-hidden="true" />
                ) : (
                  <Copy size={15} strokeWidth={1.7} aria-hidden="true" />
                )}
                {copied ? copy.copiedBtn[locale] : copy.copyBtn[locale]}
              </button>
            </div>
          </div>
        </div>

        {/* Right column (45%) */}
        <aside aria-label={copy.eyebrowRight[locale]}>
          <p className="meta-label uppercase tracking-[0.1em] mb-4">
            {copy.eyebrowRight[locale]}
          </p>

          <div className="border-t" style={{ borderColor: "var(--line)" }}>
            {copy.rows.map((row) => (
              <a
                key={row.href}
                href={row.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-6 border-b transition-colors hover:bg-[var(--surface-subtle)]/60 -mx-3 px-3 rounded-sm"
                style={{ borderColor: "var(--line)" }}
              >
                <div>
                  <span
                    className="block text-[1.125rem] font-semibold tracking-[-0.015em] group-hover:text-[var(--accent)] transition-colors"
                    style={{ color: "var(--ink)" }}
                  >
                    {row.title[locale]}
                  </span>
                  <span
                    className="block text-[0.9375rem] mt-1"
                    style={{ color: "var(--muted)" }}
                  >
                    {row.desc[locale]}
                  </span>
                </div>
                <ArrowUpRight
                  size={18}
                  strokeWidth={1.6}
                  className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  style={{ color: "var(--muted)" }}
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
