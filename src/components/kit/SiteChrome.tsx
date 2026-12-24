"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { portfolioData, projectIds, type Lang, type PageKey } from "@/data/data";
import { getDictionary, normText } from "@/data/dictionaries";
import { usePortfolio } from "@/context/PortfolioContext";
import { Icon } from "./Icons";

interface SiteChromeProps {
  lang: Lang;
  page: PageKey;
  projectId?: string;
}

export function SiteHeader({ lang, page, projectId }: SiteChromeProps) {
  const t = getDictionary(lang);
  const { setPaletteOpen } = usePortfolio();
  const [menuOpen, setMenuOpen] = useState(false);
  const hambRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        hambRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (menuOpen && headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onClick);
    };
  }, [menuOpen]);

  const langHref = (target: Lang) => {
    const targetDict = getDictionary(target);
    if (projectId && targetDict.projects[projectId]) {
      return targetDict.projects[projectId].url;
    }
    return targetDict.routes[page];
  };

  return (
    <>
      <a href="#main" className="skip">
        {t.a11y.skip}
      </a>
      <header className="site-header" ref={headerRef}>
        <div className="wrap bar">
          <Link
            href={t.routes.home}
            className="brand"
            aria-label={`BG · ${portfolioData.name} · ${t.a11y.identify}`}
            onClick={() => setMenuOpen(false)}
          >
            BG<i />
          </Link>

          <nav
            id="nav"
            className={`site-nav${menuOpen ? " open" : ""}`}
            aria-label={t.a11y.nav}
          >
            {(["home", "projects", "about", "contact"] as PageKey[]).map((key) => (
              <Link
                key={key}
                href={t.routes[key]}
                aria-current={page === key ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {t.nav[key]}
              </Link>
            ))}
          </nav>

          <div className="actions">
            <button
              type="button"
              className="key"
              aria-label={`K · ${t.a11y.commands}`}
              aria-keyshortcuts="Meta+k Control+k"
              onClick={() => setPaletteOpen(true)}
            >
              <Icon name="command" />K
            </button>

            <div className="langs" role="group" aria-label={t.a11y.lang}>
              <Link
                href={langHref("en")}
                aria-label={`EN · ${t.a11y.en}`}
                aria-current={lang === "en" ? "true" : undefined}
              >
                EN
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href={langHref("tr")}
                aria-label={`TR · ${t.a11y.tr}`}
                aria-current={lang === "tr" ? "true" : undefined}
              >
                TR
              </Link>
            </div>

            <button
              ref={hambRef}
              type="button"
              className="hamb"
              aria-controls="nav"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? t.a11y.close : t.a11y.menu}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <Icon name={menuOpen ? "close" : "menu"} />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

export function SiteFooter({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.querySelector<HTMLAnchorElement>(".brand")?.focus();
  };

  return (
    <footer className="site-footer">
      <div className="wrap">
        <strong>{portfolioData.name}</strong>
        <nav aria-label={t.a11y.footer}>
          <Link href={t.routes.contact}>{t.nav.contact}</Link>
          {Object.entries(portfolioData.social).map(([name, url]) => (
            <a
              key={name}
              className="link"
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} · ${t.a11y.external}`}
            >
              {name}
              <Icon name="out" />
            </a>
          ))}
        </nav>
        <button type="button" aria-label={t.a11y.top} onClick={scrollTop}>
          <Icon name="up" />
        </button>
      </div>
    </footer>
  );
}

export function CommandPalette({ lang, page, projectId }: SiteChromeProps) {
  const t = getDictionary(lang);
  const router = useRouter();
  const { mode, toggleMode, paletteOpen, setPaletteOpen, copyEmail } = usePortfolio();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [search, setSearch] = useState("");
  const [active, setActive] = useState(0);

  const otherLang: Lang = lang === "en" ? "tr" : "en";
  const otherDict = getDictionary(otherLang);
  const otherMode = mode === "engineer" ? "recruiter" : "engineer";

  const commands = useMemo(
    () => [
      ...(["home", "projects", "about", "contact"] as PageKey[]).map((key) => ({
        label: t.nav[key],
        action: () => router.push(t.routes[key]),
      })),
      {
        label: t.lab.title,
        action: () => router.push(t.routes.lab),
      },
      {
        label: t.cmd.switch,
        action: () => {
          const targetUrl =
            projectId && otherDict.projects[projectId]
              ? otherDict.projects[projectId].url
              : otherDict.routes[page];
          router.push(targetUrl);
        },
      },
      {
        label: `${t.cmd.toggle} · ${t.ui[otherMode]}`,
        action: () => toggleMode(),
      },
      {
        label: t.a11y.copy,
        action: () => {
          void copyEmail(lang);
        },
      },
      {
        label: t.ui.cv,
        action: () => {
          const a = document.createElement("a");
          a.href = `/${portfolioData.cv}`;
          a.download = portfolioData.cv;
          a.click();
        },
      },
      ...projectIds.map((id) => ({
        label: t.projects[id].name,
        action: () => router.push(t.projects[id].url),
      })),
    ],
    [t, otherDict, otherMode, lang, page, projectId, router, toggleMode, copyEmail]
  );

  const filtered = useMemo(() => {
    const q = normText(search, lang);
    if (!q) return commands;
    return commands.filter((cmd) => normText(cmd.label, lang).includes(q));
  }, [commands, search, lang]);

  useEffect(() => {
    setActive(0);
  }, [search]);

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen(!paletteOpen);
      }
    };
    document.addEventListener("keydown", onGlobalKey);
    return () => document.removeEventListener("keydown", onGlobalKey);
  }, [paletteOpen, setPaletteOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (paletteOpen) {
      setSearch("");
      setActive(0);
      if (!dialog.open) dialog.showModal();
      inputRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [paletteOpen]);

  const execute = (index: number) => {
    const cmd = filtered[index];
    if (!cmd) return;
    setPaletteOpen(false);
    cmd.action();
  };

  return (
    <dialog
      ref={dialogRef}
      id="palette"
      className="cmd-dialog"
      aria-labelledby="palette-title"
      onClose={() => setPaletteOpen(false)}
      onClick={(e) => {
        if (e.target === dialogRef.current) setPaletteOpen(false);
      }}
    >
      <h2 className="sr" id="palette-title">
        {t.a11y.commands}
      </h2>
      <div className="cmdtop">
        <Icon name="search" />
        <input
          ref={inputRef}
          id="command"
          role="combobox"
          aria-label={t.cmd.prompt}
          aria-expanded={paletteOpen}
          aria-controls="choices"
          aria-activedescendant={filtered.length ? `opt${active}` : undefined}
          placeholder={t.cmd.prompt}
          autoComplete="off"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if ((e.key === "ArrowDown" || e.key === "ArrowUp") && filtered.length) {
              e.preventDefault();
              setActive(
                (prev) =>
                  (prev + (e.key === "ArrowDown" ? 1 : -1) + filtered.length) %
                  filtered.length
              );
            } else if (e.key === "Enter") {
              e.preventDefault();
              execute(active);
            }
          }}
        />
        <button
          type="button"
          aria-label={t.a11y.close}
          onClick={() => setPaletteOpen(false)}
        >
          <Icon name="close" />
        </button>
      </div>
      <div role="listbox" id="choices" aria-label={t.a11y.commands}>
        {filtered.length ? (
          filtered.map((cmd, i) => (
            <div
              key={`${cmd.label}-${i}`}
              id={`opt${i}`}
              role="option"
              aria-selected={i === active}
              onMouseEnter={() => setActive(i)}
              onClick={() => execute(i)}
            >
              <span>{cmd.label}</span>
              <Icon name="arrow" />
            </div>
          ))
        ) : (
          <p role="status" style={{ padding: "12px" }}>
            {t.cmd.none}
          </p>
        )}
      </div>
      <small>{t.cmd.hint}</small>
    </dialog>
  );
}
