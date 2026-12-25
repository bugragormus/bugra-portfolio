"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useLocale } from "@/context/PortfolioLocaleContext";
import { siteText, t } from "@/data/portfolio";

export default function SiteHeader() {
  const pathname = usePathname();
  const { locale, setLocale } = useLocale();
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const nav = [
    { href: "/projects", label: t(siteText.nav.work, locale) },
    { href: "/about", label: t(siteText.nav.about, locale) },
    { href: "/contact", label: t(siteText.nav.contact, locale) },
  ];

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className="relative z-40 border-b"
      style={{
        backgroundColor: "var(--canvas)",
        borderColor: "var(--line)",
      }}
    >
      <div className="shell flex items-center justify-between h-[64px]">
        <Link
          href="/"
          className="text-[1rem] font-semibold tracking-[-0.02em] whitespace-nowrap"
          style={{ color: "var(--ink)" }}
        >
          {siteText.brand}
          <span style={{ color: "var(--accent)" }}>.</span>
        </Link>

        <div className="hidden md:flex items-center gap-7">
          <nav aria-label={locale === "en" ? "Main navigation" : "Ana menü"} className="flex items-center gap-6">
            {nav.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="text-[0.9rem] py-2 transition-colors"
                  style={{
                    color: active ? "var(--ink)" : "var(--muted)",
                    fontWeight: active ? 500 : 400,
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div
            role="group"
            aria-label={locale === "en" ? "Language" : "Dil"}
            className="flex items-center gap-1 meta-label pl-5 border-l"
            style={{ borderColor: "var(--line)" }}
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className="min-w-[28px] min-h-[36px] flex items-center justify-center"
              style={{
                color: locale === "en" ? "var(--ink)" : "var(--muted)",
                fontWeight: locale === "en" ? 600 : 400,
              }}
            >
              EN
            </button>
            <span aria-hidden="true" style={{ color: "var(--line-strong)" }}>/</span>
            <button
              type="button"
              onClick={() => setLocale("tr")}
              aria-pressed={locale === "tr"}
              className="min-w-[28px] min-h-[36px] flex items-center justify-center"
              style={{
                color: locale === "tr" ? "var(--ink)" : "var(--muted)",
                fontWeight: locale === "tr" ? 600 : 400,
              }}
            >
              TR
            </button>
          </div>
        </div>

        <div className="flex md:hidden items-center gap-1">
          <div role="group" aria-label={locale === "en" ? "Language" : "Dil"} className="flex items-center meta-label">
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className="min-w-[30px] min-h-[44px] flex items-center justify-center"
              style={{ color: locale === "en" ? "var(--ink)" : "var(--muted)", fontWeight: locale === "en" ? 600 : 400 }}
            >
              EN
            </button>
            <span aria-hidden="true" style={{ color: "var(--line-strong)" }}>/</span>
            <button
              type="button"
              onClick={() => setLocale("tr")}
              aria-pressed={locale === "tr"}
              className="min-w-[30px] min-h-[44px] flex items-center justify-center"
              style={{ color: locale === "tr" ? "var(--ink)" : "var(--muted)", fontWeight: locale === "tr" ? 600 : 400 }}
            >
              TR
            </button>
          </div>

          <button
            ref={btnRef}
            type="button"
            aria-controls="mobile-nav"
            aria-expanded={open}
            aria-label={open ? (locale === "en" ? "Close menu" : "Menüyü kapat") : (locale === "en" ? "Open menu" : "Menüyü aç")}
            onClick={() => setOpen((p) => !p)}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            {open ? <X size={19} strokeWidth={1.7} /> : <Menu size={19} strokeWidth={1.7} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label={locale === "en" ? "Mobile navigation" : "Mobil menü"}
          className="md:hidden border-t"
          style={{ borderColor: "var(--line)", backgroundColor: "var(--canvas)" }}
        >
          <div className="shell py-2 flex flex-col">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="py-3 text-[1rem] border-b last:border-b-0"
                style={{
                  borderColor: "var(--line)",
                  color: isActive(item.href) ? "var(--accent)" : "var(--ink)",
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
