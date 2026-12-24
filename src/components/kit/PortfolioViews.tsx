"use client";

import React from "react";
import Link from "next/link";
import { portfolioData, projectIds, type Lang } from "@/data/data";
import { en, getDictionary, normText, tr } from "@/data/dictionaries";
import { usePortfolio } from "@/context/PortfolioContext";
import { Icon } from "./Icons";
import { ProjectArt } from "./ProjectArt";
import { PadokLab } from "./PadokLab";

function PlaceBadge({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  return (
    <div className="place micro">
      <i aria-hidden="true" />
      {t.ui.location}
    </div>
  );
}

function CvButton({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  return (
    <a className="button" download={portfolioData.cv} href={`/${portfolioData.cv}`}>
      <Icon name="download" />
      {t.ui.cv}
    </a>
  );
}

function PerspectiveToggle({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const { mode, setMode } = usePortfolio();
  return (
    <div className="toggle" role="group" aria-label={t.ui.viewAs}>
      {(["recruiter", "engineer"] as const).map((k, i) => (
        <button
          key={k}
          type="button"
          aria-pressed={mode === k}
          onClick={() => setMode(k)}
        >
          <Icon name={i ? "code" : "brief"} />
          {t.ui[k]}
        </button>
      ))}
    </div>
  );
}

function SkillSet({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const icons = ["mac", "layers", "code"] as const;
  return (
    <section className="skills wrap">
      <h2>{t.ui.skills}</h2>
      <div>
        {t.skills.map(([name, body, tech], i) => (
          <article key={name}>
            <Icon name={icons[i]} />
            <h3>{name}</h3>
            <p>{body}</p>
            <span className="mono">{tech}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({
  id,
  lang,
  isHome,
}: {
  id: string;
  lang: Lang;
  isHome?: boolean;
}) {
  const t = getDictionary(lang);
  const { mode } = usePortfolio();
  const p = t.projects[id];
  const d = portfolioData.projects[id];
  const isEng = mode === "engineer";
  const featured = portfolioData.featured.includes(id);

  return (
    <article className={featured ? "feature" : "line"}>
      <Link href={p.url}>
        {featured && <ProjectArt id={id} lang={lang} />}
        <div className="copy">
          {isHome ? (
            <h3 className={featured ? "sr" : undefined}>
              {p.name}
              {!featured && <Icon name="out" />}
            </h3>
          ) : (
            <h2 className={featured ? "sr" : undefined}>
              {p.name}
              {!featured && <Icon name="out" />}
            </h2>
          )}
          <span className="micro">
            {isEng && d.stack.length
              ? d.stack.join(" · ")
              : d.categories.map((c) => t.category[c]).join(" / ")}
          </span>
          <p>{isEng ? p.tech : p.impact}</p>
        </div>
      </Link>
    </article>
  );
}

function formatDate(s: string, lang: Lang): string {
  if (s.length === 4) return s;
  return new Intl.DateTimeFormat(lang, {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${s}-01`));
}

export function HomeView({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const { mode } = usePortfolio();

  return (
    <>
      <section className="hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="land" alt="" src="/assets/lugano.webp" fetchPriority="high" />
        <div className="wrap">
          <div className="bio">
            <PlaceBadge lang={lang} />
            <h1>
              {portfolioData.name}
              <span className="dot-accent">.</span>
            </h1>
            <div className="role">{t.ui.role}</div>
            <p>{mode === "engineer" ? t.ui.tech : t.ui.intro}</p>
            <div className="buttons">
              <Link className="button solid" href={t.routes.work}>
                {t.ui.view}
                <Icon name="down" />
              </Link>
              <CvButton lang={lang} />
            </div>
          </div>
        </div>
      </section>

      <section className="wrap work" id="work" tabIndex={-1}>
        <div className="section-head">
          <h2>{t.ui.work}</h2>
          <PerspectiveToggle lang={lang} />
        </div>
        <div className="grid-projects">
          {portfolioData.featured.map((id) => (
            <ProjectCard key={id} id={id} lang={lang} isHome />
          ))}
        </div>
        <div className="center-cta">
          <Link className="button" href={t.routes.projects}>
            {t.ui.all}
            <Icon name="arrow" />
          </Link>
        </div>
      </section>

      <PadokLab lang={lang} />
      <SkillSet lang={lang} />
    </>
  );
}

export function ProjectsView({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const { category, setCategory, query, setQuery, clearFilters } = usePortfolio();

  const normalizedQuery = normText(query, lang);
  const filtered = projectIds.filter((id) => {
    const meta = portfolioData.projects[id];
    const catMatch = category === "all" || meta.categories.includes(category);
    if (!catMatch) return false;
    if (!normalizedQuery) return true;
    return [t, en, tr].some((dict) =>
      normText(
        [
          dict.projects[id].name,
          ...meta.stack,
          dict.projects[id].impact,
          dict.projects[id].tech,
        ].join(" "),
        lang
      ).includes(normalizedQuery)
    );
  });

  return (
    <section className="wrap inner">
      <div className="section-head">
        <h1>{t.ui.projects}</h1>
        <PerspectiveToggle lang={lang} />
      </div>

      <div className="filters">
        <div role="group" aria-label={t.a11y.filter}>
          {portfolioData.categories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={category === cat}
              onClick={() => setCategory(cat)}
            >
              {t.category[cat]}
            </button>
          ))}
        </div>
        <label className="search">
          <Icon name="search" />
          <input
            type="search"
            aria-label={t.ui.search}
            placeholder={t.ui.search}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>

      <span id="count" className="sr" role="status">
        {`${t.ui.results} · ${filtered.length}`}
      </span>

      <div className="grid-projects" id="results">
        {filtered.length ? (
          filtered.map((id) => <ProjectCard key={id} id={id} lang={lang} />)
        ) : (
          <div className="empty">
            {t.ui.empty}
            <button type="button" className="button" onClick={clearFilters}>
              {t.ui.clear}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export function ProjectDetailView({ lang, id }: { lang: Lang; id: string }) {
  const t = getDictionary(lang);
  const { mode } = usePortfolio();
  const isEng = mode === "engineer";
  const p = t.projects[id];
  const d = portfolioData.projects[id];
  const nextId = projectIds[(projectIds.indexOf(id) + 1) % projectIds.length];

  return (
    <article className="wrap inner detail">
      <div className="section-head">
        <Link className="link" href={t.routes.projects}>
          <Icon name="back" />
          {t.ui.back}
        </Link>
        <PerspectiveToggle lang={lang} />
      </div>

      <div className="spread">
        <div>
          <span className="micro">
            {t.ui.case} / {t.category[d.categories[0]]}
          </span>
          <h1>{p.name}</h1>
          <p className="lead">{isEng ? p.tech : p.impact}</p>
          <div className="buttons">
            {d.url && (
              <a
                className="button solid"
                href={d.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t.ui.open} · ${t.a11y.external}`}
              >
                {t.ui.open}
                <Icon name="out" />
              </a>
            )}
            {id === "padok" && (
              <Link className="button" href={t.routes.lab}>
                {t.ui.lab}
                <Icon name="arrow" />
              </Link>
            )}
          </div>
        </div>
        {portfolioData.featured.includes(id) && <ProjectArt id={id} lang={lang} />}
      </div>

      <div className="detailbody">
        <div>
          <h2>{isEng ? t.ui.approach : t.ui.result}</h2>
          <p>{p.story}</p>
          <p>{isEng ? p.impact : p.tech}</p>
        </div>
        <div>
          {isEng && p.flow && (
            <>
              <h3>{t.ui.flow}</h3>
              <p className="mono">{p.flow}</p>
            </>
          )}
          {d.stack.length > 0 && (
            <>
              <h3>{t.ui.stack}</h3>
              <p className="mono">{d.stack.join(" · ")}</p>
            </>
          )}
        </div>
      </div>

      <Link className="next" href={t.projects[nextId].url}>
        <span className="micro">{t.ui.next}</span>
        {t.projects[nextId].name} <Icon name="arrow" />
      </Link>
    </article>
  );
}

export function AboutView({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const { mode } = usePortfolio();
  const a = t.about;

  return (
    <>
      <section className="hero small">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="land" alt="" src="/assets/lugano.webp" />
        <div className="wrap">
          <div className="bio">
            <PlaceBadge lang={lang} />
            <h1>
              {a.title}
              <span className="dot-accent">.</span>
            </h1>
            <p>{a.intro}</p>
            <CvButton lang={lang} />
          </div>
        </div>
      </section>

      <div className="wrap aboutmode">
        <PerspectiveToggle lang={lang} />
      </div>

      <section className="wrap timeline">
        <h2>{a.work}</h2>
        <div>
          {portfolioData.jobs.map((job, i) => {
            const c = t.jobs[i];
            const firstIdx = mode === "engineer" ? 2 : 1;
            return (
              <article key={job.company}>
                <span className="mono">
                  {formatDate(job.start, lang)} – {formatDate(job.end, lang)}
                </span>
                <h3>{job.company}</h3>
                <strong>{c[0]}</strong>
                <p>{c[firstIdx]}</p>
                <p>{c[3 - firstIdx]}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="wrap timeline">
        <h2>{a.school}</h2>
        <div>
          {portfolioData.schools.map((school, i) => {
            const c = t.schools[i];
            return (
              <article key={school.name}>
                <span className="mono">
                  {formatDate(school.start, lang)} – {formatDate(school.end, lang)}
                </span>
                <h3>{school.name}</h3>
                <strong>{c[0]}</strong>
                <p>{c[1]}</p>
                <p>{c[2]}</p>
              </article>
            );
          })}
        </div>
      </section>

      <SkillSet lang={lang} />

      <section className="wrap timeline">
        <h2>{a.cert}</h2>
        <div>
          {portfolioData.certificates.map(([name, org, year]) => (
            <div className="cert" key={name}>
              <strong>{name}</strong> {org}
              <span className="mono">{year}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap timeline">
        <h2>{a.outside}</h2>
        <p>{a.personal}</p>
      </section>
    </>
  );
}

export function ContactView({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const c = t.contact;
  const { draft, setDraftField, copyEmail } = usePortfolio();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`${c.subject} — ${draft.name}`);
    const body = encodeURIComponent([draft.message, "", draft.name, draft.email].join("\n"));
    window.location.href = `mailto:${portfolioData.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="wrap inner contact-grid">
      <div>
        <PlaceBadge lang={lang} />
        <h1>
          {c.title}
          <span className="dot-accent">.</span>
        </h1>
        <p className="lead">{c.intro}</p>

        <div className="channel">
          <a href={`mailto:${portfolioData.email}`}>{portfolioData.email}</a>
          <button
            type="button"
            aria-label={`${c.copy} · ${t.a11y.copy}`}
            onClick={() => void copyEmail(lang)}
          >
            <Icon name="copy" />
            {c.copy}
          </button>
        </div>

        {Object.entries(portfolioData.social).map(([name, url]) => (
          <a
            key={name}
            className="channel"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} · ${t.a11y.external}`}
          >
            {name}
            <Icon name="out" />
          </a>
        ))}

        <div className="cvbox">
          <strong>
            {c.cv}
            <small className="mono">PDF</small>
          </strong>
          <CvButton lang={lang} />
        </div>
      </div>

      <form className="contact-form" onSubmit={onSubmit}>
        <h2>{c.draft}</h2>
        <label>
          {c.name}
          <input
            type="text"
            name="name"
            autoComplete="name"
            required
            maxLength={120}
            value={draft.name}
            onChange={(e) => setDraftField("name", e.target.value)}
          />
        </label>
        <label>
          {c.email}
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            maxLength={120}
            value={draft.email}
            onChange={(e) => setDraftField("email", e.target.value)}
          />
        </label>
        <label>
          {c.message}
          <textarea
            name="message"
            required
            maxLength={1200}
            rows={5}
            value={draft.message}
            onChange={(e) => setDraftField("message", e.target.value)}
          />
        </label>
        <button type="submit" className="button solid">
          {c.send}
          <Icon name="out" />
        </button>
        <p className="note">{c.note}</p>
      </form>
    </section>
  );
}
