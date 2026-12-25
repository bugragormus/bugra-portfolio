"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLocale } from "@/context/PortfolioLocaleContext";
import {
  educationItems,
  experienceItems,
  focusAreas,
  linksMeta,
  siteText,
  t,
} from "@/data/portfolio";

export default function AboutPage() {
  const { locale } = useLocale();

  return (
    <div className="shell py-12 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7">
          <h1 className="section-heading" style={{ fontSize: "clamp(2rem, 3.8vw, 3rem)" }}>
            {t(siteText.about.title, locale)}
          </h1>
          <p className="text-[1.2rem] leading-[1.5] mt-5 font-medium" style={{ color: "var(--ink)" }}>
            {t(siteText.about.lead, locale)}
          </p>
          <div className="flex flex-col gap-4 mt-6">
            {siteText.about.paragraphs[locale].map((para, i) => (
              <p key={i} className="text-[1rem] leading-[1.68]" style={{ color: "var(--muted)" }}>
                {para}
              </p>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 mt-8">
            <a href={linksMeta.resume} target="_blank" rel="noopener noreferrer" className="btn-dark">
              {t(siteText.contact.resume, locale)}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <Link href="/projects" className="btn-outline">
              {t(siteText.nav.work, locale)} <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <aside className="lg:col-span-5 flex flex-col gap-6">
          <div
            className="overflow-hidden border aspect-square max-w-[300px]"
            style={{
              backgroundColor: "#ECEBE6",
              borderColor: "var(--line)",
              borderRadius: "var(--radius-md)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/work/portrait.webp"
              alt="Buğra Görmüş"
              width={640}
              height={640}
              className="w-full h-full object-cover block"
            />
          </div>

          <div
            className="p-6 border"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--line)",
              borderRadius: "var(--radius-md)",
            }}
          >
            <h2 className="meta-label uppercase tracking-[0.08em] mb-4">
              {t(siteText.about.focusTitle, locale)}
            </h2>
            <div className="flex flex-col gap-5">
              {focusAreas.map((area) => (
                <div key={area.title.en} className="pb-4 border-b last:border-b-0 last:pb-0" style={{ borderColor: "var(--line)" }}>
                  <h3 className="text-[0.98rem] font-semibold" style={{ color: "var(--ink)" }}>
                    {t(area.title, locale)}
                  </h3>
                  <p className="text-[0.875rem] mt-1 leading-[1.55]" style={{ color: "var(--muted)" }}>
                    {t(area.desc, locale)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Experience & Education */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-16 pt-12 border-t" style={{ borderColor: "var(--line)" }}>
        <section>
          <h2 className="section-heading mb-6">{t(siteText.about.experienceTitle, locale)}</h2>
          {experienceItems.map((item) => (
            <div key={item.company} className="py-5 first:pt-0 border-b last:border-b-0" style={{ borderColor: "var(--line)" }}>
              <div className="flex flex-wrap justify-between items-baseline gap-2">
                <h3 className="text-[1.0625rem] font-semibold" style={{ color: "var(--ink)" }}>{item.company}</h3>
                <span className="meta-label">{t(item.range, locale)}</span>
              </div>
              <p className="text-[0.9rem] mt-0.5" style={{ color: "var(--accent)" }}>{t(item.role, locale)}</p>
              <p className="text-[0.92rem] mt-2 leading-[1.6]" style={{ color: "var(--muted)" }}>{t(item.detail, locale)}</p>
            </div>
          ))}
        </section>

        <section>
          <h2 className="section-heading mb-6">{t(siteText.about.educationTitle, locale)}</h2>
          {educationItems.map((edu) => (
            <div key={edu.school} className="py-5 first:pt-0 border-b last:border-b-0" style={{ borderColor: "var(--line)" }}>
              <div className="flex flex-wrap justify-between items-baseline gap-2">
                <h3 className="text-[1.0625rem] font-semibold" style={{ color: "var(--ink)" }}>{edu.school}</h3>
                <span className="meta-label">{t(edu.range, locale)}</span>
              </div>
              <p className="text-[0.9rem] mt-0.5" style={{ color: "var(--ink)" }}>{t(edu.degree, locale)}</p>
              <p className="text-[0.92rem] mt-2 leading-[1.6]" style={{ color: "var(--muted)" }}>{t(edu.detail, locale)}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
