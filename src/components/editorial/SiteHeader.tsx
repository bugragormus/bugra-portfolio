"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useLocale } from "@/context/PortfolioLocaleContext";
import { pickText, siteCopy } from "@/data/portfolio";

export default function SiteHeader() {
  const pathname = usePathname();
  const { locale, setLocale } = useLocale();
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const navItems = [
    { href: "/projects", label: pickText(siteCopy.nav.work, locale) },
    { href: "/about", label: pickText(siteCopy.nav.about, locale) },
    { href: "/contact", label: pickText(siteCopy.nav.contact, locale) },
  ];

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className="relative z-40 border-b"
      style={{
        borderColor: "var(--line)",
        backgroundColor: "var(--paper)",
      }}
    >
      <div
        className="container-editorial flex items-center justify-between"
        style={{ height: "72px" }}
      >
        <Link
          href="/"
          className="text-[1.1875rem] font-semibold tracking-[-0.03em] whitespace-nowrap"
          style={{ color: "var(--ink)" }}
        >
          Buğra Görmüş
          <span style={{ color: "var(--accent)" }}>.</span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-8">
          <nav aria-label="Main navigation" className="flex items-center gap-7">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="text-[0.9375rem] py-2 transition-colors"
                  style={{
                    color: active ? "var(--ink)" : "var(--muted)",
                    fontWeight: active ? 500 : 400,
                    borderBottom: active
                      ? "1px solid var(--accent)"
                      : "1px solid transparent",
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div
            role="group"
            aria-label="Language"
            className="flex items-center gap-1.5 font-mono-meta"
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className="min-w-[28px] min-h-[44px] flex items-center justify-center"
              style={{
                color: locale === "en" ? "var(--ink)" : "var(--muted)",
                fontWeight: locale === "en" ? 600 : 400,
              }}
            >
              EN
            </button>
            <span aria-hidden="true" style={{ color: "var(--line)" }}>
              /
            </span>
            <button
              type="button"
              onClick={() => setLocale("tr")}
              aria-pressed={locale === "tr"}
              className="min-w-[28px] min-h-[44px] flex items-center justify-center"
              style={{
                color: locale === "tr" ? "var(--ink)" : "var(--muted)",
                fontWeight: locale === "tr" ? 600 : 400,
              }}
            >
              TR
            </button>
          </div>
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-2">
          <div
            role="group"
            aria-label="Language"
            className="flex items-center font-mono-meta"
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className="min-w-[32px] min-h-[44px] flex items-center justify-center"
              style={{
                color: locale === "en" ? "var(--ink)" : "var(--muted)",
                fontWeight: locale === "en" ? 600 : 400,
              }}
            >
              EN
            </button>
            <span aria-hidden="true" style={{ color: "var(--line)" }}>
              /
            </span>
            <button
              type="button"
              onClick={() => setLocale("tr")}
              aria-pressed={locale === "tr"}
              className="min-w-[32px] min-h-[44px] flex items-center justify-center"
              style={{
                color: locale === "tr" ? "var(--ink)" : "var(--muted)",
                fontWeight: locale === "tr" ? 600 : 400,
              }}
            >
              TR
            </button>
          </div>

          <button
            ref={toggleBtnRef}
            type="button"
            aria-controls="mobile-nav"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center"
            style={{ color: "var(--ink)" }}
          >
            {menuOpen ? <X size={20} strokeWidth={1.6} /> : <Menu size={20} strokeWidth={1.6} />}
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden border-t"
          style={{
            borderColor: "var(--line)",
            backgroundColor: "var(--paper)",
          }}
        >
          <div className="container-editorial py-4 flex flex-col">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="py-3 text-[1.0625rem] border-b last:border-b-0"
                  style={{
                    borderColor: "var(--line)",
                    color: active ? "var(--accent)" : "var(--ink)",
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
