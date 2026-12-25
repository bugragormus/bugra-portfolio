"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useLocale } from "@/context/PortfolioLocaleContext";
import {
  pickText,
  projects,
  siteCopy,
  type ProjectRecord,
} from "@/data/portfolio";
import TechnicalVisual from "./TechnicalVisual";

export default function CaseStudyView({ project }: { project: ProjectRecord }) {
  const { locale } = useLocale();
  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <article className="container-editorial py-12 md:py-20">
      <div className="mb-10">
        <Link
          href="/projects"
          className="editorial-link inline-flex items-center gap-1.5 text-[0.9375rem] min-h-[44px]"
          style={{ color: "var(--muted)" }}
        >
          <ArrowLeft size={16} strokeWidth={1.6} aria-hidden="true" />
          {pickText(siteCopy.caseStudy.backToWork, locale)}
        </Link>
      </div>

      {/* Header */}
      <header className="mb-12 md:mb-16">
        <p className="section-kicker mb-4">
          {project.index} / {pickText(project.domain, locale)}
        </p>
        <h1 className="heading-display" style={{ color: "var(--ink)" }}>
          {project.name}
        </h1>
        <p className="body-lead reading-col mt-6" style={{ color: "var(--muted)" }}>
          {pickText(project.premise, locale)}
        </p>

        {/* Metadata strip */}
        <dl
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10 py-6 border-y"
          style={{ borderColor: "var(--line)" }}
        >
          <div>
            <dt className="font-mono-meta">{pickText(siteCopy.caseStudy.status, locale)}</dt>
            <dd className="text-[0.9375rem] mt-1" style={{ color: "var(--ink)" }}>
              {pickText(project.status, locale)}
            </dd>
          </div>
          <div>
            <dt className="font-mono-meta">{pickText(siteCopy.caseStudy.year, locale)}</dt>
            <dd className="text-[0.9375rem] mt-1" style={{ color: "var(--ink)" }}>
              {project.year}
            </dd>
          </div>
          <div>
            <dt className="font-mono-meta">{pickText(siteCopy.caseStudy.role, locale)}</dt>
            <dd className="text-[0.9375rem] mt-1" style={{ color: "var(--ink)" }}>
              {pickText(project.role, locale)}
            </dd>
          </div>
          <div>
            <dt className="font-mono-meta">{pickText(siteCopy.caseStudy.stack, locale)}</dt>
            <dd className="text-[0.9375rem] mt-1" style={{ color: "var(--ink)" }}>
              {project.stack.join(", ")}
            </dd>
          </div>
        </dl>

        {project.links.length > 0 && (
          <div className="flex flex-wrap gap-4 mt-8">
            {project.links.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className={idx === 0 ? "btn-primary" : "btn-secondary"}
              >
                {pickText(link.label, locale)}
                {link.external && <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Primary Visual */}
      {project.visualKind !== "none" && (
        <div className="mb-16 md:mb-20" style={{ maxWidth: "1040px" }}>
          <TechnicalVisual
            kind={project.visualKind}
            caption={pickText(project.visualCaption, locale)}
          />
        </div>
      )}

      {/* Editorial Body */}
      <div className="reading-col flex flex-col gap-12">
        <section>
          <h2 className="text-[1.375rem] font-medium mb-3" style={{ color: "var(--ink)" }}>
            {pickText(siteCopy.caseStudy.problem, locale)}
          </h2>
          <p className="body-copy">{pickText(project.context, locale)}</p>
        </section>

        <section>
          <h2 className="text-[1.375rem] font-medium mb-3" style={{ color: "var(--ink)" }}>
            {pickText(siteCopy.caseStudy.constraints, locale)}
          </h2>
          <p className="body-copy">{pickText(project.constraints, locale)}</p>
        </section>

        <section>
          <h2 className="text-[1.375rem] font-medium mb-3" style={{ color: "var(--ink)" }}>
            {pickText(siteCopy.caseStudy.architecture, locale)}
          </h2>
          <p className="body-copy">{pickText(project.architectureNote, locale)}</p>

          {project.architectureSteps.length > 0 && (
            <ol className="mt-6 border-t" style={{ borderColor: "var(--line)" }}>
              {project.architectureSteps.map((step, i) => (
                <li
                  key={i}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 py-4 border-b"
                  style={{ borderColor: "var(--line)" }}
                >
                  <span className="sm:col-span-5 font-medium text-[0.9375rem]" style={{ color: "var(--ink)" }}>
                    0{i + 1}. {pickText(step.label, locale)}
                  </span>
                  <span className="sm:col-span-7 text-[0.9375rem]" style={{ color: "var(--muted)" }}>
                    {pickText(step.detail, locale)}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </section>

        {project.decisions.length > 0 && (
          <section>
            <h2 className="text-[1.375rem] font-medium mb-4" style={{ color: "var(--ink)" }}>
              {pickText(siteCopy.caseStudy.decisions, locale)}
            </h2>
            <ul className="flex flex-col gap-3">
              {project.decisions.map((decision, i) => (
                <li
                  key={i}
                  className="body-copy pl-4 border-l"
                  style={{ borderColor: "var(--line)" }}
                >
                  {pickText(decision, locale)}
                </li>
              ))}
            </ul>
          </section>
        )}

        {project.evidence.length > 0 && (
          <section>
            <h2 className="text-[1.375rem] font-medium mb-4" style={{ color: "var(--ink)" }}>
              {pickText(siteCopy.caseStudy.evidence, locale)}
            </h2>
            <dl className="border-t" style={{ borderColor: "var(--line)" }}>
              {project.evidence.map((ev, i) => (
                <div
                  key={i}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 py-4 border-b items-baseline"
                  style={{ borderColor: "var(--line)" }}
                >
                  <dt className="sm:col-span-5 text-[0.9375rem]" style={{ color: "var(--ink)" }}>
                    {pickText(ev.label, locale)}
                  </dt>
                  <dd className="sm:col-span-7">
                    <span className="font-mono text-[0.9375rem] font-medium" style={{ color: "var(--accent)" }}>
                      {ev.value}
                    </span>
                    {ev.scope && (
                      <p className="text-[0.8125rem] mt-1" style={{ color: "var(--muted)" }}>
                        {pickText(ev.scope, locale)}
                      </p>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {project.limitations.length > 0 && (
          <section
            className="p-6 border"
            style={{
              borderColor: "var(--line)",
              backgroundColor: "var(--white)",
              borderRadius: "var(--radius)",
            }}
          >
            <h2 className="font-mono-meta mb-3" style={{ color: "var(--accent)" }}>
              {pickText(siteCopy.caseStudy.limitations, locale)}
            </h2>
            <ul className="flex flex-col gap-2.5">
              {project.limitations.map((lim, i) => (
                <li key={i} className="text-[0.9375rem] leading-[1.6]" style={{ color: "var(--muted)" }}>
                  — {pickText(lim, locale)}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* Next project */}
      <nav
        aria-label="Next project"
        className="mt-20 pt-8 border-t flex items-baseline justify-between gap-4 flex-wrap"
        style={{ borderColor: "var(--line)" }}
      >
        <span className="font-mono-meta">
          {pickText(siteCopy.caseStudy.nextProject, locale)}
        </span>
        <Link
          href={`/projects/${nextProject.slug}`}
          className="heading-sub hover:text-[#AD432B] transition-colors"
        >
          {nextProject.name} →
        </Link>
      </nav>
    </article>
  );
}
