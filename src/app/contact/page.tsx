"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useLocale } from "@/context/PortfolioLocaleContext";
import { contactInfo, pickText, siteCopy } from "@/data/portfolio";

export default function ContactPage() {
  const { locale } = useLocale();
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt(
        locale === "en" ? "Copy email address:" : "E-posta adresini kopyala:",
        contactInfo.email
      );
    }
  };

  const handleDraftSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      locale === "en"
        ? `Portfolio inquiry — ${name}`
        : `Portfolyo üzerinden iletişim — ${name}`
    );
    const body = encodeURIComponent(`${message}\n\n${name}`);
    window.location.href = `mailto:${contactInfo.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="container-editorial py-14 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12">
        <div className="lg:col-span-6">
          <p className="section-kicker mb-4">
            {pickText(siteCopy.contact.title, locale)}
          </p>
          <h1 className="heading-section" style={{ color: "var(--ink)" }}>
            {pickText(siteCopy.contact.title, locale)}
          </h1>
          <p className="body-lead reading-col mt-5" style={{ color: "var(--muted)" }}>
            {pickText(siteCopy.contact.lead, locale)}
          </p>

          <dl className="mt-10 border-t" style={{ borderColor: "var(--line)" }}>
            <div
              className="py-5 border-b flex flex-wrap items-center justify-between gap-3"
              style={{ borderColor: "var(--line)" }}
            >
              <div>
                <dt className="font-mono-meta">
                  {pickText(siteCopy.contact.emailLabel, locale)}
                </dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="editorial-link text-[1.0625rem] break-all"
                  >
                    {contactInfo.email}
                  </a>
                </dd>
              </div>
              <button
                type="button"
                onClick={() => void handleCopy()}
                className="btn-secondary min-h-[44px] py-2 px-3.5 text-[0.8125rem]"
                aria-label={pickText(siteCopy.contact.copyLabel, locale)}
              >
                {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                {pickText(
                  copied ? siteCopy.contact.copiedLabel : siteCopy.contact.copyLabel,
                  locale
                )}
              </button>
            </div>

            <div className="py-5 border-b flex items-center justify-between" style={{ borderColor: "var(--line)" }}>
              <dt className="font-mono-meta">GitHub</dt>
              <dd>
                <a
                  href={contactInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link inline-flex items-center gap-1 text-[0.9375rem] min-h-[44px]"
                >
                  github.com/bugragormus
                  <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
                </a>
              </dd>
            </div>

            <div className="py-5 border-b flex items-center justify-between" style={{ borderColor: "var(--line)" }}>
              <dt className="font-mono-meta">LinkedIn</dt>
              <dd>
                <a
                  href={contactInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link inline-flex items-center gap-1 text-[0.9375rem] min-h-[44px]"
                >
                  linkedin.com/in/bugragormus
                  <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
                </a>
              </dd>
            </div>

            <div className="py-5 border-b flex items-center justify-between" style={{ borderColor: "var(--line)" }}>
              <dt className="font-mono-meta">
                {pickText(siteCopy.contact.cvLabel, locale)}
              </dt>
              <dd>
                <a
                  href={contactInfo.cvHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link inline-flex items-center gap-1 text-[0.9375rem] min-h-[44px]"
                >
                  Bugra_Gormus_CV.pdf
                  <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
                </a>
              </dd>
            </div>
          </dl>
        </div>

        {/* Transparent mailto draft composer */}
        <div className="lg:col-span-5 lg:col-start-8">
          <form onSubmit={handleDraftSubmit} className="flex flex-col gap-5">
            <h2 className="text-[1.375rem] font-medium" style={{ color: "var(--ink)" }}>
              {pickText(siteCopy.contact.draftHeading, locale)}
            </h2>

            <label className="flex flex-col gap-2">
              <span className="font-mono-meta">
                {pickText(siteCopy.contact.nameField, locale)}
              </span>
              <input
                type="text"
                required
                maxLength={120}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-3 text-[1rem] border"
                style={{
                  borderColor: "var(--line)",
                  backgroundColor: "var(--white)",
                  borderRadius: "var(--radius)",
                  color: "var(--ink)",
                }}
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="font-mono-meta">
                {pickText(siteCopy.contact.messageField, locale)}
              </span>
              <textarea
                required
                rows={5}
                maxLength={1200}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3.5 py-3 text-[1rem] border resize-y"
                style={{
                  borderColor: "var(--line)",
                  backgroundColor: "var(--white)",
                  borderRadius: "var(--radius)",
                  color: "var(--ink)",
                }}
              />
            </label>

            <div>
              <button type="submit" className="btn-primary">
                {pickText(siteCopy.contact.openDraftBtn, locale)}
                <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>

            <p className="text-[0.875rem] leading-[1.6]" style={{ color: "var(--muted)" }}>
              {pickText(siteCopy.contact.draftNote, locale)}
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
