"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLocale } from "@/context/PortfolioLocaleContext";
import {
  contactInfo,
  experienceList,
  getFeaturedProjects,
  pickText,
  projects,
  siteCopy,
} from "@/data/portfolio";
import TechnicalVisual from "@/components/editorial/TechnicalVisual";

export default function HomePage() {
  const { locale } = useLocale();
  const [mygent, taketrace, retinal, oncue] = getFeaturedProjects();
  const moreProjects = projects.filter((p) => !p.featured).slice(0, 6);

  return (
    <div>
      {/* 1. Editorial Hero — 8 / 4 asymmetric grid */}
      <section className="container-editorial py-14 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-end">
          <div className="lg:col-span-8">
            <p className="section-kicker mb-6">
              {pickText(siteCopy.hero.kicker, locale)}
            </p>
            <h1 className="heading-display" style={{ color: "var(--ink)" }}>
              {pickText(siteCopy.hero.line1, locale)}
              <span
                className="block font-editorial italic font-normal mt-2"
                style={{
                  letterSpacing: "-0.02em",
                  fontSize: "clamp(2.5rem, 6vw, 5.25rem)",
                  lineHeight: 1.02,
                }}
              >
                {pickText(siteCopy.hero.line2, locale)}
              </span>
            </h1>

            <div className="flex flex-wrap items-center gap-5 mt-10">
              <Link href="/projects" className="btn-primary">
                {pickText(siteCopy.hero.primaryCta, locale)}
              </Link>
              <a
                href={contactInfo.cvHref}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-[0.9375rem] font-medium inline-flex items-center gap-1 min-h-[44px]"
              >
                {pickText(siteCopy.hero.secondaryCta, locale)}
                <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 lg:pb-2">
            <p className="body-copy" style={{ color: "var(--ink)" }}>
              {pickText(siteCopy.hero.intro, locale)}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Selected Work — 4 asymmetric editorial rows */}
      <section className="section-block">
        <div className="container-editorial">
          <div className="flex items-baseline justify-between gap-4 mb-12 md:mb-16">
            <h2 className="heading-section">
              {pickText(siteCopy.sections.selectedWork, locale)}
            </h2>
            <span className="font-mono-meta">
              {siteCopy.sections.selectedRange}
            </span>
          </div>

          {/* Row 01: Full-width MyGent */}
          <article className="mb-16 md:mb-24">
            <Link href={`/projects/${mygent.slug}`} className="group block">
              <TechnicalVisual
                kind={mygent.visualKind}
                caption={pickText(mygent.visualCaption, locale)}
              />
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mt-6 items-baseline">
                <div className="md:col-span-5">
                  <span className="font-mono-meta">
                    {mygent.index} / {pickText(mygent.domain, locale)}
                  </span>
                  <h3 className="heading-sub mt-1.5 group-hover:text-[#AD432B] transition-colors">
                    {mygent.name}
                  </h3>
                </div>
                <div className="md:col-span-5">
                  <p className="body-copy">{pickText(mygent.premise, locale)}</p>
                </div>
                <div className="md:col-span-2 md:text-right font-mono-meta">
                  {pickText(mygent.status, locale)}
                </div>
              </div>
            </Link>
          </article>

          {/* Row 02: Asymmetric pair — TakeTrace (5 cols) + RetinalVision-XAI (7 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-16 md:mb-24">
            <article className="lg:col-span-6">
              <Link href={`/projects/${taketrace.slug}`} className="group block">
                <TechnicalVisual
                  kind={taketrace.visualKind}
                  caption={pickText(taketrace.visualCaption, locale)}
                  compact
                />
                <div className="mt-5">
                  <span className="font-mono-meta">
                    {taketrace.index} / {pickText(taketrace.domain, locale)}
                  </span>
                  <h3 className="heading-sub mt-1.5 group-hover:text-[#AD432B] transition-colors">
                    {taketrace.name}
                  </h3>
                  <p className="body-copy mt-2">
                    {pickText(taketrace.premise, locale)}
                  </p>
                </div>
              </Link>
            </article>

            <article className="lg:col-span-6">
              <Link href={`/projects/${retinal.slug}`} className="group block">
                <TechnicalVisual
                  kind={retinal.visualKind}
                  caption={pickText(retinal.visualCaption, locale)}
                  compact
                />
                <div className="mt-5">
                  <span className="font-mono-meta">
                    {retinal.index} / {pickText(retinal.domain, locale)}
                  </span>
                  <h3 className="heading-sub mt-1.5 group-hover:text-[#AD432B] transition-colors">
                    {retinal.name}
                  </h3>
                  <p className="body-copy mt-2">
                    {pickText(retinal.premise, locale)}
                  </p>
                </div>
              </Link>
            </article>
          </div>

          {/* Row 03: Full-width OnCue ecosystem */}
          <article>
            <Link href={`/projects/${oncue.slug}`} className="group block">
              <TechnicalVisual
                kind={oncue.visualKind}
                caption={pickText(oncue.visualCaption, locale)}
              />
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mt-6 items-baseline">
                <div className="md:col-span-5">
                  <span className="font-mono-meta">
                    {oncue.index} / {pickText(oncue.domain, locale)}
                  </span>
                  <h3 className="heading-sub mt-1.5 group-hover:text-[#AD432B] transition-colors">
                    {oncue.name}
                  </h3>
                </div>
                <div className="md:col-span-5">
                  <p className="body-copy">{pickText(oncue.premise, locale)}</p>
                </div>
                <div className="md:col-span-2 md:text-right font-mono-meta">
                  {oncue.year}
                </div>
              </div>
            </Link>
          </article>
        </div>
      </section>

      {/* 3. Experience rows */}
      <section className="section-block">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <h2 className="heading-sub">
                {pickText(siteCopy.sections.experience, locale)}
              </h2>
            </div>
            <div className="lg:col-span-8">
              {experienceList.map((exp) => (
                <div
                  key={exp.company}
                  className="py-6 first:pt-0 border-b last:border-b-0"
                  style={{ borderColor: "var(--line)" }}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[1.25rem] font-medium" style={{ color: "var(--ink)" }}>
                      {exp.company}
                    </h3>
                    <span className="font-mono-meta">{exp.period}</span>
                  </div>
                  <p className="text-[0.9375rem] mt-1" style={{ color: "var(--accent)" }}>
                    {pickText(exp.role, locale)}
                  </p>
                  <p className="body-copy mt-2 reading-col">
                    {pickText(exp.summary, locale)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. More work compact index */}
      <section className="section-block">
        <div className="container-editorial">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-10">
            <h2 className="heading-sub">
              {pickText(siteCopy.sections.moreWork, locale)}
            </h2>
            <Link href="/projects" className="editorial-link text-[0.9375rem]">
              {pickText(siteCopy.sections.viewAllWork, locale)} →
            </Link>
          </div>

          <div className="border-t" style={{ borderColor: "var(--line)" }}>
            {moreProjects.map((proj) => (
              <Link
                key={proj.slug}
                href={`/projects/${proj.slug}`}
                className="group grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 py-5 border-b items-baseline transition-colors"
                style={{ borderColor: "var(--line)" }}
              >
                <span className="md:col-span-4 text-[1.125rem] font-medium group-hover:text-[#AD432B] transition-colors">
                  {proj.name}
                </span>
                <span className="md:col-span-5 text-[0.9375rem]" style={{ color: "var(--muted)" }}>
                  {pickText(proj.domain, locale)}
                </span>
                <span className="md:col-span-2 font-mono-meta">
                  {pickText(proj.status, locale)}
                </span>
                <span className="md:col-span-1 md:text-right font-mono-meta">
                  {proj.year}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. About teaser & Contact band */}
      <section className="section-block">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-baseline">
            <div className="lg:col-span-7">
              <p className="section-kicker mb-4">
                {pickText(siteCopy.sections.aboutTeaser, locale)}
              </p>
              <p className="text-[clamp(1.375rem,2.4vw,1.875rem)] leading-[1.35] tracking-[-0.02em]" style={{ color: "var(--ink)" }}>
                {pickText(siteCopy.about.body1, locale)}
              </p>
              <Link
                href="/about"
                className="editorial-link inline-flex items-center gap-1 mt-6 text-[0.9375rem] min-h-[44px]"
              >
                {pickText(siteCopy.nav.about, locale)} →
              </Link>
            </div>

            <div className="lg:col-span-5 lg:pl-8 lg:border-l" style={{ borderColor: "var(--line)" }}>
              <p className="text-[1.1875rem] font-medium mb-4" style={{ color: "var(--ink)" }}>
                {pickText(siteCopy.sections.contactBand, locale)}
              </p>
              <a
                href={`mailto:${contactInfo.email}`}
                className="editorial-link text-[1rem] break-all"
              >
                {contactInfo.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
