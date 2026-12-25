"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLocale } from "@/context/PortfolioLocaleContext";
import {
  capabilityGroups,
  contactInfo,
  educationList,
  experienceList,
  pickText,
  siteCopy,
} from "@/data/portfolio";

export default function AboutPage() {
  const { locale } = useLocale();

  return (
    <div className="container-editorial py-14 md:py-24">
      <header className="reading-col mb-16 md:mb-20">
        <p className="section-kicker mb-4">
          {pickText(siteCopy.about.title, locale)}
        </p>
        <h1 className="heading-section" style={{ color: "var(--ink)" }}>
          {pickText(siteCopy.about.lead, locale)}
        </h1>
        <div className="flex flex-col gap-5 mt-8">
          <p className="body-lead" style={{ color: "var(--muted)" }}>
            {pickText(siteCopy.about.body1, locale)}
          </p>
          <p className="body-copy">{pickText(siteCopy.about.body2, locale)}</p>
        </div>
        <div className="mt-8">
          <a
            href={contactInfo.cvHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            {pickText(siteCopy.contact.cvLabel, locale)}
            <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </header>

      {/* Experience */}
      <section className="section-block">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <h2 className="heading-sub">
              {pickText(siteCopy.about.experienceHeading, locale)}
            </h2>
          </div>
          <div className="lg:col-span-8">
            {experienceList.map((exp) => (
              <div
                key={exp.company}
                className="py-6 first:pt-0 border-b last:border-b-0"
                style={{ borderColor: "var(--line)" }}
              >
                <div className="flex flex-wrap justify-between items-baseline gap-2">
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
      </section>

      {/* Education */}
      <section className="section-block">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <h2 className="heading-sub">
              {pickText(siteCopy.about.educationHeading, locale)}
            </h2>
          </div>
          <div className="lg:col-span-8">
            {educationList.map((edu) => (
              <div
                key={edu.school}
                className="py-6 first:pt-0 border-b last:border-b-0"
                style={{ borderColor: "var(--line)" }}
              >
                <div className="flex flex-wrap justify-between items-baseline gap-2">
                  <h3 className="text-[1.25rem] font-medium" style={{ color: "var(--ink)" }}>
                    {edu.school}
                  </h3>
                  <span className="font-mono-meta">{edu.period}</span>
                </div>
                <p className="text-[0.9375rem] mt-1" style={{ color: "var(--accent)" }}>
                  {pickText(edu.degree, locale)}
                </p>
                <p className="body-copy mt-2 reading-col">
                  {pickText(edu.detail, locale)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities tied to actual work */}
      <section className="section-block">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <h2 className="heading-sub">
              {pickText(siteCopy.about.capabilitiesHeading, locale)}
            </h2>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-8">
            {capabilityGroups.map((group) => (
              <div
                key={group.title.en}
                className="pb-8 border-b last:border-b-0 last:pb-0"
                style={{ borderColor: "var(--line)" }}
              >
                <h3 className="text-[1.1875rem] font-medium" style={{ color: "var(--ink)" }}>
                  {pickText(group.title, locale)}
                </h3>
                <p className="body-copy mt-2 reading-col">
                  {pickText(group.body, locale)}
                </p>
                <p className="font-mono-meta mt-3">{group.projects}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-8 border-t flex justify-between items-center flex-wrap gap-4" style={{ borderColor: "var(--line)" }}>
        <Link href="/projects" className="editorial-link text-[0.9375rem]">
          {pickText(siteCopy.nav.work, locale)} →
        </Link>
        <Link href="/contact" className="editorial-link text-[0.9375rem]">
          {pickText(siteCopy.nav.contact, locale)} →
        </Link>
      </div>
    </div>
  );
}
