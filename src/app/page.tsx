"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLocale } from "@/context/PortfolioLocaleContext";
import {
  educationItems,
  experienceItems,
  getProject,
  linksMeta,
  retinalChartRows,
  siteText,
  t,
} from "@/data/portfolio";

export default function HomePage() {
  const { locale } = useLocale();
  const mygent = getProject("mygent")!;
  const taketrace = getProject("taketrace")!;
  const oncue = getProject("oncue")!;
  const retinal = getProject("retinal-vision")!;
  const moonticket = getProject("moonticket")!;
  const settly = getProject("settly")!;
  const nalburos = getProject("nalburos")!;
  const clipcraft = getProject("clipcraft-studio")!;

  return (
    <div className="shell">
      {/* 1. Compact Personal Hero — lets MyGent peek above the fold */}
      <section className="pt-10 pb-10 md:pt-14 md:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3.5 mb-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/work/portrait.webp"
                alt="Buğra Görmüş"
                width={52}
                height={52}
                className="w-[52px] h-[52px] rounded-full object-cover border shrink-0"
                style={{ borderColor: "var(--line)" }}
              />
              <div className="flex flex-col leading-snug">
                <span className="text-[0.95rem] font-semibold" style={{ color: "var(--ink)" }}>
                  {siteText.brand}
                </span>
                <span className="text-[0.875rem]" style={{ color: "var(--muted)" }}>
                  {t(siteText.role, locale)}
                </span>
              </div>
            </div>

            <h1
              className="font-semibold tracking-[-0.035em] leading-[1.08]"
              style={{
                fontSize: "clamp(2.25rem, 4.6vw, 3.75rem)",
                color: "var(--ink)",
                maxWidth: "18ch",
              }}
            >
              {t(siteText.hero.headline, locale)}
            </h1>
          </div>

          <div className="lg:col-span-4">
            <p className="text-[1rem] leading-[1.6]" style={{ color: "var(--muted)" }}>
              {t(siteText.hero.subcopy, locale)}
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-5">
              <Link href="#selected-work" className="btn-dark">
                {t(siteText.hero.selectedWork, locale)}
              </Link>
              <a
                href={linksMeta.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                {t(siteText.hero.resume, locale)}
                <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 mt-4 text-[0.875rem]" style={{ color: "var(--muted)" }}>
              <a href={linksMeta.github} target="_blank" rel="noopener noreferrer" className="text-link inline-flex items-center gap-1">
                GitHub <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <Link href="/contact" className="text-link">
                {t(siteText.hero.contact, locale)}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Selected Work — Curated Product Exhibition */}
      <section id="selected-work" className="pt-4 pb-16 md:pb-24">
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="meta-label uppercase tracking-[0.08em]">
            {t(siteText.home.selectedTitle, locale)}
          </h2>
          <Link href="/projects" className="text-[0.875rem] text-link inline-flex items-center gap-1">
            {t(siteText.home.allWorkLink, locale)} <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>

        {/* 01 — MyGent Full-width Graphite Flagship */}
        <Link
          href={`/projects/${mygent.slug}`}
          className="showcase-card block mb-6"
          style={{
            backgroundColor: "var(--graphite)",
            borderColor: "var(--graphite-line)",
            color: "#F8F8F6",
          }}
        >
          <div className="p-6 md:p-8 lg:p-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 meta-label" style={{ color: "var(--graphite-muted)" }}>
                  <span>01</span>
                  <span aria-hidden="true">·</span>
                  <span>{t(mygent.domain, locale)}</span>
                  <span aria-hidden="true">·</span>
                  <span style={{ color: "#E2836E" }}>{t(mygent.status, locale)}</span>
                </div>
                <h3 className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-[-0.03em] mt-2 text-white">
                  {mygent.name}
                </h3>
                <p className="text-[1rem] mt-2 max-w-[58ch] leading-[1.55]" style={{ color: "#C9C9C3" }}>
                  {t(mygent.tagline, locale)}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[0.9rem] font-medium whitespace-nowrap text-white shrink-0">
                {t(siteText.home.caseStudyLink, locale)}
                <ArrowRight size={15} aria-hidden="true" />
              </span>
            </div>

            {/* Real native macOS windows */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
              <div
                className="overflow-hidden border"
                style={{
                  borderRadius: "var(--radius-md)",
                  borderColor: "var(--graphite-line)",
                  backgroundColor: "var(--graphite-card)",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/work/mygent/ui-overview-en.webp"
                  alt={locale === "en" ? "MyGent native macOS Overview window" : "MyGent yerel macOS Genel Bakış penceresi"}
                  width={1500}
                  height={1138}
                  loading="eager"
                  className="zoom-media w-full h-full object-cover object-top block"
                />
              </div>
              <div
                className="overflow-hidden border"
                style={{
                  borderRadius: "var(--radius-md)",
                  borderColor: "var(--graphite-line)",
                  backgroundColor: "var(--graphite-card)",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/work/mygent/ui-agents.webp"
                  alt={locale === "en" ? "MyGent Agent Studio with 12 configurable templates" : "12 şablonlu MyGent Ajan Stüdyosu"}
                  width={1600}
                  height={1045}
                  loading="eager"
                  className="zoom-media w-full h-full object-cover object-top block"
                />
              </div>
            </div>

            {/* Real verified local generation outputs contact sheet */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
              {[
                { src: "/work/mygent/s2-outdoor.webp", alt: "MyGent outdoor jacket reference output" },
                { src: "/work/mygent/s6-profile.webp", alt: "MyGent side profile reference output" },
                { src: "/work/mygent/s7-lighting.webp", alt: "MyGent lighting variation output" },
                { src: "/work/mygent/s8-mug.webp", alt: "MyGent ceramic mug hybrid output" },
                { src: "/work/mygent/cmp-prompt.webp", alt: "MyGent prompt-only baseline output" },
                { src: "/work/mygent/cmp-ref.webp", alt: "MyGent single-reference output" },
              ].map((img) => (
                <div
                  key={img.src}
                  className="aspect-square overflow-hidden border"
                  style={{
                    borderRadius: "var(--radius-sm)",
                    borderColor: "var(--graphite-line)",
                    backgroundColor: "var(--graphite-card)",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.src}
                    alt={img.alt}
                    width={512}
                    height={512}
                    loading="lazy"
                    className="zoom-media w-full h-full object-cover block"
                  />
                </div>
              ))}
            </div>

            <div
              className="flex flex-wrap items-center justify-between gap-3 mt-6 pt-5 border-t meta-label"
              style={{ borderColor: "var(--graphite-line)", color: "var(--graphite-muted)" }}
            >
              <span>Swift 6 · SwiftUI · FastAPI · MLX · mflux · llama.cpp · mlx-audio</span>
              <span>
                {locale === "en"
                  ? "Actual local benchmark outputs · Apple M4 Pro (24 GB)"
                  : "Gerçek yerel ölçüm çıktıları · Apple M4 Pro (24 GB)"}
              </span>
            </div>
          </div>
        </Link>

        {/* 02 & 03 — TakeTrace & OnCue Complementary Showcases */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* TakeTrace */}
          <Link
            href={`/projects/${taketrace.slug}`}
            className="showcase-card flex flex-col justify-between"
            style={{ backgroundColor: "#171819", borderColor: "#2C2E30", color: "#F8F8F6" }}
          >
            <div className="p-6 md:p-7">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/work/taketrace/icon.webp"
                    alt="TakeTrace icon"
                    width={36}
                    height={36}
                    className="rounded-lg bg-white p-0.5 block"
                  />
                  <div>
                    <h3 className="text-[1.45rem] font-semibold tracking-[-0.025em] text-white leading-tight">
                      {taketrace.name}
                    </h3>
                    <span className="meta-label" style={{ color: "#9C9EA2" }}>
                      {t(taketrace.domain, locale)}
                    </span>
                  </div>
                </div>
                <ArrowUpRight size={18} className="text-[#9C9EA2] shrink-0" aria-hidden="true" />
              </div>

              <p className="text-[0.95rem] leading-[1.55] mb-5" style={{ color: "#C8CACD" }}>
                {t(taketrace.tagline, locale)}
              </p>

              <div className="aspect-[16/9] overflow-hidden border" style={{ borderRadius: "var(--radius-md)", borderColor: "#2C2E30" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/work/taketrace/frames.webp"
                  alt={locale === "en" ? "TakeTrace sample video frames used for timeline matching" : "TakeTrace zaman çizelgesi eşleştirmesinde kullanılan örnek video kareleri"}
                  width={1200}
                  height={675}
                  loading="lazy"
                  className="zoom-media w-full h-full object-cover block"
                />
              </div>
            </div>
          </Link>

          {/* OnCue */}
          <Link
            href={`/projects/${oncue.slug}`}
            className="showcase-card flex flex-col justify-between"
            style={{ backgroundColor: "#11161C", borderColor: "#242E38", color: "#F8F8F6" }}
          >
            <div className="p-6 md:p-7">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div>
                  <h3 className="text-[1.45rem] font-semibold tracking-[-0.025em] text-white leading-tight">
                    {oncue.name}
                  </h3>
                  <span className="meta-label" style={{ color: "#93A2B2" }}>
                    {t(oncue.domain, locale)} · {t(oncue.status, locale)}
                  </span>
                </div>
                <ArrowUpRight size={18} className="text-[#93A2B2] shrink-0" aria-hidden="true" />
              </div>

              <p className="text-[0.95rem] leading-[1.55] mb-5" style={{ color: "#C5CFD9" }}>
                {t(oncue.tagline, locale)}
              </p>

              <div className="aspect-[16/9] overflow-hidden border" style={{ borderRadius: "var(--radius-md)", borderColor: "#242E38", backgroundColor: "#0B0F14" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/work/oncue/mac-multiview.webp"
                  alt={locale === "en" ? "OnCue macOS 4-screen Multi-View media player interface" : "OnCue macOS 4 ekranlı Multi-View medya oynatıcı arayüzü"}
                  width={1500}
                  height={1061}
                  loading="lazy"
                  className="zoom-media w-full h-full object-cover object-top block"
                />
              </div>
            </div>
          </Link>
        </div>

        {/* 04 — RetinalVision-XAI Research Feature */}
        <Link
          href={`/projects/${retinal.slug}`}
          className="showcase-card block"
          style={{ backgroundColor: "var(--surface)", borderColor: "var(--line)" }}
        >
          <div className="p-6 md:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2 meta-label mb-2">
                <span>04</span>
                <span aria-hidden="true">·</span>
                <span>{t(retinal.domain, locale)}</span>
              </div>
              <h3 className="text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold tracking-[-0.03em]" style={{ color: "var(--ink)" }}>
                {retinal.name}
              </h3>
              <p className="text-[0.95rem] leading-[1.6] mt-3" style={{ color: "var(--muted)" }}>
                {t(retinal.tagline, locale)}
              </p>

              <div className="flex flex-col gap-2 mt-6">
                {retinalChartRows.slice(0, 4).map((row, idx) => (
                  <div key={row.label} className="grid grid-cols-12 items-center gap-2">
                    <span className="col-span-5 text-[0.78rem] truncate" style={{ color: idx === 0 ? "var(--ink)" : "var(--muted)", fontWeight: idx === 0 ? 600 : 400 }}>
                      {row.label}
                    </span>
                    <div className="col-span-5 h-2 rounded-sm" style={{ backgroundColor: "#EFEFE9" }}>
                      <div
                        className="h-full rounded-sm"
                        style={{
                          width: `${row.value}%`,
                          backgroundColor: idx === 0 ? "var(--accent)" : "#787873",
                        }}
                      />
                    </div>
                    <span className="col-span-2 text-right font-mono text-[0.75rem]" style={{ color: idx === 0 ? "var(--accent)" : "var(--ink)" }}>
                      {row.value.toFixed(1)}%
                    </span>
                  </div>
                ))}
              </div>
              <span className="inline-flex items-center gap-1.5 text-[0.875rem] font-medium mt-6" style={{ color: "var(--ink)" }}>
                {t(siteText.home.caseStudyLink, locale)} <ArrowRight size={14} aria-hidden="true" />
              </span>
            </div>

            <div className="lg:col-span-7 overflow-hidden border" style={{ borderRadius: "var(--radius-md)", borderColor: "var(--line)", backgroundColor: "#0B0F19" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/work/retinal/gradcam-live.webp"
                alt={locale === "en" ? "RetinalVision-XAI live Grad-CAM lesion heatmap interface" : "RetinalVision-XAI canlı Grad-CAM ısı haritası arayüzü"}
                width={1500}
                height={940}
                loading="lazy"
                className="zoom-media w-full h-auto block object-cover"
              />
            </div>
          </div>
        </Link>
      </section>

      {/* 3. More Independent Products — Visually Differentiated Exhibition */}
      <section className="py-12 md:py-16 border-t" style={{ borderColor: "var(--line)" }}>
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="section-heading">{t(siteText.home.moreTitle, locale)}</h2>
          <Link href="/projects" className="text-[0.875rem] text-link">
            {t(siteText.home.allWorkLink, locale)} →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* MoonTicket — Nocturnal warm gold/ink */}
          <Link
            href={`/projects/${moonticket.slug}`}
            className="showcase-card flex flex-col justify-between p-5"
            style={{ backgroundColor: "#100D13", borderColor: "#2B222E", color: "#F6E6CA" }}
          >
            <div>
              <div className="aspect-[5/4] overflow-hidden mb-4" style={{ borderRadius: "var(--radius-sm)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/work/moonticket/kyoto-train.webp"
                  alt="MoonTicket Night Train to Kyoto"
                  width={1200}
                  height={960}
                  loading="lazy"
                  className="zoom-media w-full h-full object-cover block"
                />
              </div>
              <span className="meta-label" style={{ color: "#C0AEA0" }}>
                {t(moonticket.status, locale)}
              </span>
              <h3 className="text-[1.2rem] font-semibold mt-1 text-[#F6E6CA]">{moonticket.name}</h3>
              <p className="text-[0.875rem] mt-1.5 leading-[1.5]" style={{ color: "#C0AEA0" }}>
                {locale === "en"
                  ? "Atmospheric bedtime audio journeys for iPhone."
                  : "iPhone için atmosferik sesli uyku yolculukları."}
              </p>
            </div>
          </Link>

          {/* SETTLY — Black & Acid Green */}
          <Link
            href={`/projects/${settly.slug}`}
            className="showcase-card flex flex-col justify-between p-5"
            style={{ backgroundColor: "#121214", borderColor: "#262629", color: "#FFFFFF" }}
          >
            <div className="aspect-[5/4] overflow-hidden mb-4 flex items-center justify-center p-2" style={{ borderRadius: "var(--radius-sm)", backgroundColor: "#1A1A1D" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/work/settly/iphone-discover.webp"
                alt={locale === "en" ? "SETTLY iPhone discovery screen" : "SETTLY iPhone keşfet ekranı"}
                width={900}
                height={1956}
                loading="lazy"
                className="h-full w-auto rounded-lg block zoom-media"
              />
            </div>
            <div>
              <span className="meta-label" style={{ color: "#CCFF00" }}>
                {t(settly.domain, locale)}
              </span>
              <h3 className="text-[1.2rem] font-semibold mt-1 text-white">{settly.name}</h3>
              <p className="text-[0.875rem] mt-1.5 leading-[1.5]" style={{ color: "#A7A7AC" }}>
                {locale === "en"
                  ? "Cross-platform gym-partner app with Expo and Supabase."
                  : "Expo ve Supabase ile spor arkadaşı mobil uygulaması."}
              </p>
            </div>
          </Link>

          {/* NalburOS — Clean light business software */}
          <Link
            href={`/projects/${nalburos.slug}`}
            className="showcase-card flex flex-col justify-between p-5"
            style={{ backgroundColor: "var(--surface)", borderColor: "var(--line)" }}
          >
            <div className="aspect-[5/4] overflow-hidden mb-4 border" style={{ borderRadius: "var(--radius-sm)", borderColor: "var(--line)", backgroundColor: "var(--surface-subtle)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/work/nalburos/pos.webp"
                alt={locale === "en" ? "NalburOS POS quick-sale interface" : "NalburOS hızlı satış POS arayüzü"}
                width={1500}
                height={940}
                loading="lazy"
                className="w-full h-full object-cover object-left-top block zoom-media"
              />
            </div>
            <div>
              <span className="meta-label">{t(nalburos.domain, locale)}</span>
              <h3 className="text-[1.2rem] font-semibold mt-1" style={{ color: "var(--ink)" }}>
                {nalburos.name}
              </h3>
              <p className="text-[0.875rem] mt-1.5 leading-[1.5]" style={{ color: "var(--muted)" }}>
                {locale === "en"
                  ? "Offline-first POS and immutable inventory ledger PWA."
                  : "Çevrimdışı çalışan POS ve stok hareket defteri PWA’sı."}
              </p>
            </div>
          </Link>

          {/* ClipCraft Studio — Graphite macOS video tool */}
          <Link
            href={`/projects/${clipcraft.slug}`}
            className="showcase-card flex flex-col justify-between p-5"
            style={{ backgroundColor: "#18191B", borderColor: "#2C2E32", color: "#F8F8F6" }}
          >
            <div className="aspect-[5/4] overflow-hidden mb-4 border" style={{ borderRadius: "var(--radius-sm)", borderColor: "#2C2E32", backgroundColor: "#FFFFFF" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/work/clipcraft/mac-editor.webp"
                alt={locale === "en" ? "ClipCraft Studio v0.8.0 macOS editor" : "ClipCraft Studio v0.8.0 macOS editör"}
                width={1500}
                height={1060}
                loading="lazy"
                className="w-full h-full object-cover object-top block zoom-media"
              />
            </div>
            <div>
              <span className="meta-label" style={{ color: "#9C9EA4" }}>
                {t(clipcraft.status, locale)}
              </span>
              <h3 className="text-[1.2rem] font-semibold mt-1 text-white">{clipcraft.name}</h3>
              <p className="text-[0.875rem] mt-1.5 leading-[1.5]" style={{ color: "#B8BAC0" }}>
                {locale === "en"
                  ? "Local-first macOS video editor with signed releases."
                  : "İmzalı sürümlere sahip yerel macOS video editörü."}
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* 4. Experience & Education */}
      <section className="py-12 md:py-16 border-t" style={{ borderColor: "var(--line)" }}>
        <h2 className="section-heading mb-8">{t(siteText.home.experienceTitle, locale)}</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          <div>
            {experienceItems.map((item) => (
              <div key={item.company} className="py-5 first:pt-0 border-b last:border-b-0" style={{ borderColor: "var(--line)" }}>
                <div className="flex flex-wrap justify-between items-baseline gap-2">
                  <h3 className="text-[1.0625rem] font-semibold" style={{ color: "var(--ink)" }}>{item.company}</h3>
                  <span className="meta-label">{t(item.range, locale)}</span>
                </div>
                <p className="text-[0.9rem] mt-0.5" style={{ color: "var(--accent)" }}>{t(item.role, locale)}</p>
                <p className="text-[0.9rem] mt-2 leading-[1.55]" style={{ color: "var(--muted)" }}>{t(item.detail, locale)}</p>
              </div>
            ))}
          </div>

          <div>
            {educationItems.map((edu) => (
              <div key={edu.school} className="py-5 first:pt-0 border-b last:border-b-0" style={{ borderColor: "var(--line)" }}>
                <div className="flex flex-wrap justify-between items-baseline gap-2">
                  <h3 className="text-[1.0625rem] font-semibold" style={{ color: "var(--ink)" }}>{edu.school}</h3>
                  <span className="meta-label">{t(edu.range, locale)}</span>
                </div>
                <p className="text-[0.9rem] mt-0.5" style={{ color: "var(--ink)" }}>{t(edu.degree, locale)}</p>
                <p className="text-[0.9rem] mt-2 leading-[1.55]" style={{ color: "var(--muted)" }}>{t(edu.detail, locale)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Compact Intro & Contact Band */}
      <section className="py-12 md:py-16 border-t" style={{ borderColor: "var(--line)" }}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <h2 className="meta-label uppercase tracking-[0.08em] mb-3">
              {t(siteText.home.introTitle, locale)}
            </h2>
            <p className="text-[1.125rem] leading-[1.6] max-w-[58ch]" style={{ color: "var(--ink)" }}>
              {t(siteText.home.introBody, locale)}
            </p>
            <Link href="/about" className="text-link inline-flex items-center gap-1 mt-4 text-[0.9rem]">
              {t(siteText.home.moreAbout, locale)} <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:pl-8" style={{ borderColor: "var(--line)" }}>
            <h2 className="text-[1.25rem] font-semibold tracking-[-0.02em]" style={{ color: "var(--ink)" }}>
              {t(siteText.home.contactTitle, locale)}
            </h2>
            <p className="text-[0.95rem] mt-2 leading-[1.55]" style={{ color: "var(--muted)" }}>
              {t(siteText.home.contactBody, locale)}
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-5">
              <a href={`mailto:${linksMeta.email}`} className="btn-dark">
                {linksMeta.email}
              </a>
              <Link href="/contact" className="text-link text-[0.9rem]">
                {t(siteText.nav.contact, locale)} →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
