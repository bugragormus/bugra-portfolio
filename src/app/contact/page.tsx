"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useLocale } from "@/context/PortfolioLocaleContext";
import { linksMeta, siteText, t } from "@/data/portfolio";

export default function ContactPage() {
  const { locale } = useLocale();
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(linksMeta.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.prompt(
        locale === "en" ? "Copy email address:" : "E-posta adresini kopyala:",
        linksMeta.email
      );
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      locale === "en" ? `Portfolio inquiry — ${name}` : `Portfolyo iletişimi — ${name}`
    );
    const body = encodeURIComponent(`${message}\n\n${name}`);
    window.location.href = `mailto:${linksMeta.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="shell py-12 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6">
          <h1 className="section-heading" style={{ fontSize: "clamp(2rem, 3.8vw, 3rem)" }}>
            {t(siteText.contact.title, locale)}
          </h1>
          <p className="text-[1.0625rem] leading-[1.6] mt-4 max-w-[52ch]" style={{ color: "var(--muted)" }}>
            {t(siteText.contact.lead, locale)}
          </p>

          <dl className="mt-10 border-t" style={{ borderColor: "var(--line)" }}>
            <div className="py-5 border-b flex flex-wrap items-center justify-between gap-3" style={{ borderColor: "var(--line)" }}>
              <div>
                <dt className="meta-label">{t(siteText.contact.email, locale)}</dt>
                <dd className="mt-1">
                  <a href={`mailto:${linksMeta.email}`} className="text-link text-[1.05rem] break-all">
                    {linksMeta.email}
                  </a>
                </dd>
              </div>
              <button
                type="button"
                onClick={() => void copyEmail()}
                className="btn-outline py-2 px-3.5 text-[0.82rem]"
              >
                {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                {t(copied ? siteText.contact.copied : siteText.contact.copy, locale)}
              </button>
            </div>

            <div className="py-4 border-b flex items-center justify-between" style={{ borderColor: "var(--line)" }}>
              <dt className="meta-label">GitHub</dt>
              <dd>
                <a href={linksMeta.github} target="_blank" rel="noopener noreferrer" className="text-link inline-flex items-center gap-1 text-[0.95rem]">
                  github.com/bugragormus <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </dd>
            </div>

            <div className="py-4 border-b flex items-center justify-between" style={{ borderColor: "var(--line)" }}>
              <dt className="meta-label">LinkedIn</dt>
              <dd>
                <a href={linksMeta.linkedin} target="_blank" rel="noopener noreferrer" className="text-link inline-flex items-center gap-1 text-[0.95rem]">
                  linkedin.com/in/bugragormus <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </dd>
            </div>

            <div className="py-4 border-b flex items-center justify-between" style={{ borderColor: "var(--line)" }}>
              <dt className="meta-label">{t(siteText.contact.resume, locale)}</dt>
              <dd>
                <a href={linksMeta.resume} target="_blank" rel="noopener noreferrer" className="text-link inline-flex items-center gap-1 text-[0.95rem]">
                  Bugra_Gormus_CV.pdf <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <form
            onSubmit={handleSubmit}
            className="p-6 md:p-7 border flex flex-col gap-5"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--line)",
              borderRadius: "var(--radius-md)",
            }}
          >
            <h2 className="text-[1.25rem] font-semibold tracking-[-0.02em]" style={{ color: "var(--ink)" }}>
              {t(siteText.contact.draftTitle, locale)}
            </h2>

            <label className="flex flex-col gap-1.5">
              <span className="meta-label">{t(siteText.contact.nameLabel, locale)}</span>
              <input
                type="text"
                required
                maxLength={120}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-[0.95rem] border"
                style={{
                  borderColor: "var(--line-strong)",
                  borderRadius: "var(--radius-sm)",
                  backgroundColor: "var(--canvas)",
                  color: "var(--ink)",
                }}
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="meta-label">{t(siteText.contact.messageLabel, locale)}</span>
              <textarea
                required
                rows={4}
                maxLength={1200}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3.5 py-2.5 text-[0.95rem] border resize-y"
                style={{
                  borderColor: "var(--line-strong)",
                  borderRadius: "var(--radius-sm)",
                  backgroundColor: "var(--canvas)",
                  color: "var(--ink)",
                }}
              />
            </label>

            <button type="submit" className="btn-dark w-fit">
              {t(siteText.contact.sendBtn, locale)}
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>

            <p className="text-[0.82rem] leading-[1.55]" style={{ color: "var(--muted)" }}>
              {t(siteText.contact.draftNote, locale)}
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
