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
  const openswiss = getProject("openswiss")!;
  const ossIndex = getProject("oss-index")!;
  const promptLedger = getProject("prompt-ledger")!;

  return (
    <div className="shell">
      {/* 1. Compact Personal Hero with intentional portrait composition */}
      <section className="pt-10 pb-10 md:pt-12 md:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <h1
              className="font-semibold tracking-[-0.035em] leading-[1.06]"
              style={{
                fontSize: "clamp(2.25rem, 4.4vw, 3.65rem)",
                color: "var(--ink)",
              }}
            >
              <span className="block">{t(siteText.hero.headlineLine1, locale)}</span>
              <span className="block" style={{ color: "var(--muted)" }}>
                {t(siteText.hero.headlineLine2, locale)}
              </span>
            </h1>

            <p className="text-[1.0625rem] leading-[1.6] mt-5 max-w-[58ch]" style={{ color: "var(--muted)" }}>
              {t(siteText.hero.subcopy, locale)}
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-6">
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
              <a
                href={linksMeta.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link text-[0.9rem] ml-2 inline-flex items-center gap-1 min-h-[44px]"
                style={{ color: "var(--muted)" }}
              >
                GitHub <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <Link
                href="/contact"
                className="text-link text-[0.9rem] ml-1 inline-flex items-center min-h-[44px]"
                style={{ color: "var(--muted)" }}
              >
                {t(siteText.hero.contact, locale)}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 flex items-center lg:justify-end gap-5">
            <div className="flex flex-col lg:items-end lg:text-right">
              <span className="text-[1.05rem] font-semibold" style={{ color: "var(--ink)" }}>
                {siteText.brand}
              </span>
              <span className="text-[0.85rem] mt-0.5" style={{ color: "var(--muted)" }}>
                {locale === "en" ? "Lugano, Switzerland" : "Lugano, İsviçre"}
              </span>
              <span className="meta-label mt-1.5">
                {locale === "en" ? "MSc AI · USI" : "Yapay Zekâ YL · USI"}
              </span>
            </div>
            <div
              className="w-[88px] h-[88px] sm:w-[116px] sm:h-[116px] overflow-hidden border shrink-0"
              style={{
                borderRadius: "var(--radius-md)",
                borderColor: "var(--line)",
                backgroundColor: "#ECEBE6",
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
          </div>
        </div>
      </section>

      {/* 2. Selected Work */}
      <section id="selected-work" className="pt-2 pb-16 md:pb-20">
        <div className="flex items-baseline justify-between mb-5">
          <h2 className="meta-label uppercase tracking-[0.08em]">
            {t(siteText.home.selectedTitle, locale)}
          </h2>
          <Link href="/projects" className="text-[0.875rem] text-link inline-flex items-center gap-1">
            {t(siteText.home.allWorkLink, locale)} <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>

        {/* Flagship 01 — MyGent (Dominant product UI + complementary overview + verified outputs) */}
        <Link
          href={`/projects/${mygent.slug}`}
          className="showcase-card block mb-6"
          style={{
            backgroundColor: "var(--graphite)",
            borderColor: "var(--graphite-line)",
            color: "#F8F8F6",
          }}
        >
          <div className="p-6 md:p-8 lg:p-9">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 meta-label" style={{ color: "var(--graphite-muted)" }}>
                  <span>{t(mygent.domain, locale)}</span>
                  <span aria-hidden="true">·</span>
                  <span style={{ color: "#E2836E" }}>{t(mygent.status, locale)}</span>
                </div>
                <h3 className="text-[clamp(1.75rem,3vw,2.4rem)] font-semibold tracking-[-0.03em] mt-1.5 text-white">
                  {mygent.name}
                </h3>
                <p className="text-[0.98rem] mt-2 max-w-[64ch] leading-[1.55]" style={{ color: "#C9C9C3" }}>
                  {t(mygent.tagline, locale)}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[0.9rem] font-medium whitespace-nowrap text-white shrink-0">
                {t(siteText.home.caseStudyLink, locale)}
                <ArrowRight size={15} aria-hidden="true" />
              </span>
            </div>

            {/* Dominant macOS UI (8 cols) + Secondary UI & workflow outputs (4 cols) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
              <div
                className="lg:col-span-8 overflow-hidden border"
                style={{
                  borderRadius: "var(--radius-md)",
                  borderColor: "var(--graphite-line)",
                  backgroundColor: "var(--graphite-card)",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/work/mygent/ui-agents.webp"
                  alt={locale === "en" ? "MyGent Agent Studio native macOS interface" : "MyGent Ajan Stüdyosu yerel macOS arayüzü"}
                  width={1600}
                  height={1045}
                  loading="eager"
                  className="zoom-media w-full h-full object-cover object-top block"
                />
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3">
                <div
                  className="overflow-hidden border flex-1"
                  style={{
                    borderRadius: "var(--radius-md)",
                    borderColor: "var(--graphite-line)",
                    backgroundColor: "var(--graphite-card)",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/work/mygent/ui-overview-en.webp"
                    alt={locale === "en" ? "MyGent macOS Overview workspace" : "MyGent macOS Genel Bakış ekranı"}
                    width={1500}
                    height={1138}
                    loading="eager"
                    className="zoom-media w-full h-full object-cover object-top block"
                  />
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {[
                    { src: "/work/mygent/s2-outdoor.webp", alt: "Generated outdoor scene" },
                    { src: "/work/mygent/s6-profile.webp", alt: "Generated profile study" },
                    { src: "/work/mygent/s7-lighting.webp", alt: "Generated lighting study" },
                    { src: "/work/mygent/s8-mug.webp", alt: "Generated product study" },
                  ].map((img) => (
                    <div
                      key={img.src}
                      className="aspect-square overflow-hidden border"
                      style={{
                        borderRadius: "var(--radius-sm)",
                        borderColor: "var(--graphite-line)",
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
              </div>
            </div>

            <div
              className="flex flex-wrap items-center justify-between gap-3 mt-5 pt-4 border-t meta-label"
              style={{ borderColor: "var(--graphite-line)", color: "var(--graphite-muted)" }}
            >
              <span>
                {locale === "en"
                  ? "9 validated local models · 16 workspaces · 86 Py / 5 Swift tests · v1.0.0-rc2 DMG"
                  : "9 doğrulanmış yerel model · 16 çalışma alanı · 86 Py / 5 Swift test · v1.0.0-rc2 DMG"}
              </span>
              <span>
                {locale === "en"
                  ? "Apple M4 Pro · 24 GB unified memory"
                  : "Apple M4 Pro · 24 GB birleşik bellek"}
              </span>
            </div>
          </div>
        </Link>

        {/* 02 & 03 — TakeTrace (transformation story) & OnCue (macOS Multi-View) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* TakeTrace */}
          <Link
            href={`/projects/${taketrace.slug}`}
            className="showcase-card flex flex-col justify-between"
            style={{ backgroundColor: "#171819", borderColor: "#2C2E30", color: "#F8F8F6" }}
          >
            <div className="p-6 md:p-7">
              <div className="flex items-center justify-between gap-3 mb-3.5">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/work/taketrace/icon.webp"
                    alt="TakeTrace"
                    width={36}
                    height={36}
                    className="rounded-lg bg-white p-0.5 block"
                  />
                  <div>
                    <h3 className="text-[1.4rem] font-semibold tracking-[-0.025em] text-white leading-tight">
                      {taketrace.name}
                    </h3>
                    <span className="meta-label" style={{ color: "#9C9EA2" }}>
                      {t(taketrace.domain, locale)}
                    </span>
                  </div>
                </div>
                <ArrowUpRight size={18} className="text-[#9C9EA2] shrink-0" aria-hidden="true" />
              </div>

              <p className="text-[0.94rem] leading-[1.55] mb-5" style={{ color: "#C8CACD" }}>
                {t(taketrace.tagline, locale)}
              </p>

              <div className="aspect-[16/9] overflow-hidden border mb-4" style={{ borderRadius: "var(--radius-md)", borderColor: "#2C2E30" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={locale === "en" ? "/work/taketrace/poster-en.jpg" : "/work/taketrace/poster-tr.jpg"}
                  alt={locale === "en" ? "TakeTrace v1.0.0 macOS app matching finished cuts to raw camera files" : "TakeTrace v1.0.0 macOS uygulaması bitmiş kesimleri ham kamera dosyalarıyla eşleştirirken"}
                  width={1280}
                  height={720}
                  loading="lazy"
                  className="zoom-media w-full h-full object-cover block"
                />
              </div>

              {/* Clear visual transformation strip */}
              <div
                className="grid grid-cols-3 gap-2 pt-3 border-t meta-label text-center"
                style={{ borderColor: "#2C2E30", color: "#B8BABE" }}
              >
                <span>{locale === "en" ? "1. Finished cut" : "1. Bitmiş video"}</span>
                <span>{locale === "en" ? "2. Frame + audio match" : "2. Kare + ses eşleştirme"}</span>
                <span style={{ color: "#E2836E" }}>
                  {locale === "en" ? "3. XML · FCPXML · EDL" : "3. XML · FCPXML · EDL"}
                </span>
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
              <div className="flex items-center justify-between gap-3 mb-3.5">
                <div>
                  <h3 className="text-[1.4rem] font-semibold tracking-[-0.025em] text-white leading-tight">
                    {oncue.name}
                  </h3>
                  <span className="meta-label" style={{ color: "#93A2B2" }}>
                    {t(oncue.domain, locale)} · {t(oncue.status, locale)}
                  </span>
                </div>
                <ArrowUpRight size={18} className="text-[#93A2B2] shrink-0" aria-hidden="true" />
              </div>

              <p className="text-[0.94rem] leading-[1.55] mb-5" style={{ color: "#C5CFD9" }}>
                {t(oncue.tagline, locale)}
              </p>

              <div className="aspect-[16/9] overflow-hidden border" style={{ borderRadius: "var(--radius-md)", borderColor: "#242E38", backgroundColor: "#0B0F14" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/work/oncue/mac-multiview.webp"
                  alt={locale === "en" ? "OnCue macOS 4-screen Multi-View interface" : "OnCue macOS 4 ekranlı Multi-View arayüzü"}
                  width={1500}
                  height={1061}
                  loading="lazy"
                  className="zoom-media w-full h-full object-cover object-top block"
                />
              </div>
            </div>
          </Link>
        </div>

        {/* 04 — RetinalVision-XAI */}
        <Link
          href={`/projects/${retinal.slug}`}
          className="showcase-card block"
          style={{ backgroundColor: "var(--surface)", borderColor: "var(--line)" }}
        >
          <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2 meta-label mb-2">
                <span>{t(retinal.domain, locale)}</span>
                <span aria-hidden="true">·</span>
                <span>{locale === "en" ? "Academic research" : "Akademik araştırma"}</span>
              </div>
              <h3 className="text-[clamp(1.5rem,2.4vw,2rem)] font-semibold tracking-[-0.03em]" style={{ color: "var(--ink)" }}>
                {retinal.name}
              </h3>
              <p className="text-[0.94rem] leading-[1.6] mt-2.5" style={{ color: "var(--muted)" }}>
                {t(retinal.tagline, locale)}
              </p>

              <div className="flex flex-col gap-2 mt-5">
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
              <p className="meta-label mt-4">
                {locale === "en"
                  ? "Benchmark on 4,127 fundus scans · not clinically validated"
                  : "4.127 görüntü üzerinde ölçüm · klinik onaylı değildir"}
              </p>
            </div>

            <div className="lg:col-span-7 overflow-hidden border" style={{ borderRadius: "var(--radius-md)", borderColor: "var(--line)", backgroundColor: "#0B0F19" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/work/retinal/gradcam-live.webp"
                alt={locale === "en" ? "RetinalVision-XAI live Grad-CAM heatmap overlay" : "RetinalVision-XAI canlı Grad-CAM ısı haritası"}
                width={1500}
                height={940}
                loading="lazy"
                className="zoom-media w-full h-auto block object-cover"
              />
            </div>
          </div>
        </Link>
      </section>

      {/* 3. Additional Independent Products — 2x2 balanced showcase */}
      <section className="py-12 md:py-16 border-t" style={{ borderColor: "var(--line)" }}>
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="section-heading">{t(siteText.home.moreTitle, locale)}</h2>
          <Link href="/projects" className="text-[0.875rem] text-link">
            {t(siteText.home.allWorkLink, locale)} →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Moon Ticket — Artwork + real iPhone screen */}
          <Link
            href={`/projects/${moonticket.slug}`}
            className="showcase-card p-6 flex flex-col justify-between"
            style={{ backgroundColor: "#100D13", borderColor: "#2B222E", color: "#F6E6CA" }}
          >
            <div className="grid grid-cols-12 gap-3 mb-5 items-stretch">
              <div className="col-span-8 aspect-[5/4] overflow-hidden" style={{ borderRadius: "var(--radius-sm)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/work/moonticket/kyoto-train.webp"
                  alt="Moon Ticket Night Train to Kyoto"
                  width={1200}
                  height={960}
                  loading="lazy"
                  className="zoom-media w-full h-full object-cover block"
                />
              </div>
              <div className="col-span-4 aspect-[9/19] overflow-hidden self-center" style={{ borderRadius: "var(--radius-sm)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/work/moonticket/01-train.webp"
                  alt="Moon Ticket iPhone home ticket view"
                  width={900}
                  height={1956}
                  loading="lazy"
                  className="zoom-media w-full h-full object-cover block"
                />
              </div>
            </div>
            <div>
              <span className="meta-label" style={{ color: "#C0AEA0" }}>
                {t(moonticket.status, locale)} · iOS
              </span>
              <h3 className="text-[1.35rem] font-semibold mt-1 text-[#F6E6CA]">{moonticket.name}</h3>
              <p className="text-[0.92rem] mt-1.5 leading-[1.55]" style={{ color: "#C0AEA0" }}>
                {locale === "en"
                  ? "“Fall asleep somewhere else.” Ticketed nocturnal audio journeys for iPhone."
                  : "“Başka bir yerde uykuya dal.” iPhone için biletli gece ses yolculukları."}
              </p>
            </div>
          </Link>

          {/* SETTLY — Dual iPhone composition in Black & Volt Acid Green */}
          <Link
            href={`/projects/${settly.slug}`}
            className="showcase-card p-6 flex flex-col justify-between"
            style={{ backgroundColor: "#121214", borderColor: "#262629", color: "#FFFFFF" }}
          >
            <div
              className="flex items-center justify-center gap-4 px-4 pt-4 pb-2 mb-5 overflow-hidden"
              style={{
                borderRadius: "var(--radius-sm)",
                backgroundColor: "#18181B",
                maxHeight: "290px",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/work/settly/iphone-discover.webp"
                alt={locale === "en" ? "SETTLY gym-partner discovery screen" : "SETTLY spor arkadaşı keşfet ekranı"}
                width={900}
                height={1956}
                loading="lazy"
                className="h-[260px] w-auto rounded-xl border border-[#2C2C30] block zoom-media"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/work/settly/iphone-profile.webp"
                alt={locale === "en" ? "SETTLY user profile and weekly goal screen" : "SETTLY profil ve haftalık hedef ekranı"}
                width={900}
                height={1956}
                loading="lazy"
                className="h-[260px] w-auto rounded-xl border border-[#2C2C30] block zoom-media"
              />
            </div>
            <div>
              <span className="meta-label" style={{ color: "#CCFF00" }}>
                {t(settly.domain, locale)}
              </span>
              <h3 className="text-[1.35rem] font-semibold mt-1 text-white">{settly.name}</h3>
              <p className="text-[0.92rem] mt-1.5 leading-[1.55]" style={{ color: "#A7A7AC" }}>
                {locale === "en"
                  ? "Gym-partner discovery and training-slot matching built with Expo and Supabase."
                  : "Expo ve Supabase ile geliştirilen spor arkadaşı ve antrenman saati eşleştirme uygulaması."}
              </p>
            </div>
          </Link>

          {/* NalburOS — Clean business software with subtle orange identity */}
          <Link
            href={`/projects/${nalburos.slug}`}
            className="showcase-card p-6 flex flex-col justify-between"
            style={{ backgroundColor: "var(--surface)", borderColor: "var(--line)" }}
          >
            <div
              className="aspect-[16/10] overflow-hidden mb-5 border"
              style={{ borderRadius: "var(--radius-sm)", borderColor: "var(--line)", backgroundColor: "var(--surface-subtle)" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/work/nalburos/pos.webp"
                alt={locale === "en" ? "NalburOS point-of-sale interface" : "NalburOS hızlı satış POS arayüzü"}
                width={1500}
                height={940}
                loading="lazy"
                className="w-full h-full object-cover object-left-top block zoom-media"
              />
            </div>
            <div>
              <span className="meta-label" style={{ color: "#C2410C" }}>
                {t(nalburos.domain, locale)} · {t(nalburos.status, locale)}
              </span>
              <h3 className="text-[1.35rem] font-semibold mt-1" style={{ color: "var(--ink)" }}>
                {nalburos.name}
              </h3>
              <p className="text-[0.92rem] mt-1.5 leading-[1.55]" style={{ color: "var(--muted)" }}>
                {locale === "en"
                  ? "Offline-first POS, multi-barcode inventory, and immutable stock ledger for hardware stores."
                  : "Hırdavat işletmeleri için çevrimdışı POS, çoklu barkod ve değiştirilemez stok hareket defteri."}
              </p>
            </div>
          </Link>

          {/* ClipCraft Studio — Real macOS editor window */}
          <Link
            href={`/projects/${clipcraft.slug}`}
            className="showcase-card p-6 flex flex-col justify-between"
            style={{ backgroundColor: "#18191B", borderColor: "#2C2E32", color: "#F8F8F6" }}
          >
            <div
              className="aspect-[16/10] overflow-hidden mb-5 border"
              style={{ borderRadius: "var(--radius-sm)", borderColor: "#2C2E32", backgroundColor: "#FFFFFF" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/work/clipcraft/mac-editor.webp"
                alt={locale === "en" ? "ClipCraft Studio v0.8.0 macOS desktop app" : "ClipCraft Studio v0.8.0 macOS masaüstü uygulaması"}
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
              <h3 className="text-[1.35rem] font-semibold mt-1 text-white">{clipcraft.name}</h3>
              <p className="text-[0.92rem] mt-1.5 leading-[1.55]" style={{ color: "#B8BAC0" }}>
                {locale === "en"
                  ? "Local-first macOS vertical video studio with Tauri, Remotion, VideoToolbox, and whisper.cpp."
                  : "Tauri, Remotion, VideoToolbox ve whisper.cpp destekli yerel öncelikli macOS dikey video stüdyosu."}
              </p>
            </div>
          </Link>

          {/* OpenSwiss — Full-width Swiss Editorial Paper Showcase */}
          <Link
            href={`/projects/${openswiss.slug}`}
            className="showcase-card md:col-span-2 p-6 flex flex-col justify-between"
            style={{ backgroundColor: "#F7F7F5", borderColor: "#E3E3DC", color: "#111110" }}
          >
            <div className="grid grid-cols-12 gap-4 mb-5 items-center">
              <div
                className="col-span-12 md:col-span-9 aspect-[16/10] overflow-hidden border"
                style={{ borderRadius: "var(--radius-sm)", borderColor: "#E3E3DC", backgroundColor: "#FFFFFF" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/work/openswiss/desktop-map.webp"
                  alt={
                    locale === "en"
                      ? "OpenSwiss desktop topographic map and live alpine telemetry"
                      : "OpenSwiss masaüstü topoğrafik harita ve canlı alp telemetrisi"
                  }
                  width={1024}
                  height={640}
                  loading="lazy"
                  className="w-full h-full object-cover object-top block zoom-media"
                />
              </div>
              <div className="hidden md:flex md:col-span-3 justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/work/openswiss/mobile-view.webp"
                  alt={
                    locale === "en"
                      ? "OpenSwiss mobile 9:16 layout"
                      : "OpenSwiss mobil 9:16 yerleşim"
                  }
                  width={473}
                  height={1024}
                  loading="lazy"
                  className="max-h-[340px] w-auto rounded-xl border border-[#E3E3DC] shadow-sm block zoom-media"
                />
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
              <div>
                <span className="meta-label" style={{ color: "#D52B1E" }}>
                  {t(openswiss.domain, locale)} · {t(openswiss.status, locale)}
                </span>
                <h3 className="text-[1.4rem] font-semibold mt-1" style={{ color: "#111110" }}>
                  {openswiss.name}
                </h3>
                <p className="text-[0.92rem] mt-1.5 leading-[1.55] max-w-[68ch]" style={{ color: "#5E5E58" }}>
                  {locale === "en"
                    ? "Live Swiss alpine weather, official swisstopo hiking maps, DTM2/DTM25 elevation profiles, SLF avalanche danger, and SBB departures — zero API keys, 5 languages, 9:16 poster export."
                    : "API anahtarı gerektirmeyen canlı İsviçre hava durumu, resmi swisstopo yürüyüş haritaları, yükseklik profilleri, SLF çığ bülteni ve SBB kalkışları — 5 dil, 9:16 kart export."}
                </p>
              </div>
              <span className="shrink-0 font-mono text-[0.78rem] text-[#5E5E58]">
                openswiss.bugragormus.dev →
              </span>
            </div>
          </Link>

          {/* OSS Index — Full-width Swiss Public Code Monograph Showcase */}
          <Link
            href={`/projects/${ossIndex.slug}`}
            className="showcase-card md:col-span-2 p-6 flex flex-col justify-between"
            style={{ backgroundColor: "#FAF9F6", borderColor: "#E5E2DA", color: "#111113" }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
              <div
                className="aspect-[16/10] overflow-hidden border"
                style={{ borderRadius: "var(--radius-sm)", borderColor: "#E5E2DA", backgroundColor: "#FFFFFF" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/work/oss-index/desktop-catalog.webp"
                  alt={
                    locale === "en"
                      ? "OSS Index catalog homepage with search bar and distribution bars"
                      : "OSS Index katalog ana sayfası: arama çubuğu ve dağılım çubukları"
                  }
                  width={1024}
                  height={640}
                  loading="lazy"
                  className="w-full h-full object-cover object-top block zoom-media"
                />
              </div>
              <div
                className="hidden md:block aspect-[16/10] overflow-hidden border"
                style={{ borderRadius: "var(--radius-sm)", borderColor: "#E5E2DA", backgroundColor: "#FFFFFF" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/work/oss-index/desktop-similar.webp"
                  alt={
                    locale === "en"
                      ? "OSS Index semantically similar tools powered by local embeddings"
                      : "OSS Index yerel embedding ile eşleştirilen semantik benzer araçlar"
                  }
                  width={1024}
                  height={640}
                  loading="lazy"
                  className="w-full h-full object-cover object-top block zoom-media"
                />
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
              <div>
                <span className="meta-label" style={{ color: "#D64526" }}>
                  {t(ossIndex.domain, locale)} · {t(ossIndex.status, locale)}
                </span>
                <h3 className="text-[1.4rem] font-semibold mt-1" style={{ color: "#111113" }}>
                  {ossIndex.name}
                </h3>
                <p className="text-[0.92rem] mt-1.5 leading-[1.55] max-w-[68ch]" style={{ color: "#595960" }}>
                  {locale === "en"
                    ? "127 Swiss federal, cantonal, and municipal open-source tools indexed from publiccode.yml v0.5.0 — local all-MiniLM-L6-v2 embeddings, side-by-side compare mode, and zero runtime LLM cost."
                    : "publiccode.yml v0.5.0 standardından indekslenen 127 İsviçre kamu açık kaynak aracı — yerel all-MiniLM-L6-v2 embedding, yan yana karşılaştırma ve çalışma anında sıfır LLM maliyeti."}
                </p>
              </div>
              <span className="shrink-0 font-mono text-[0.78rem] text-[#595960]">
                oss.bugragormus.dev →
              </span>
            </div>
          </Link>

          {/* PromptLedger — Full-width Dark Engineering Registry Showcase */}
          <Link
            href={`/projects/${promptLedger.slug}`}
            className="showcase-card md:col-span-2 p-6 flex flex-col justify-between"
            style={{ backgroundColor: "#0B0D11", borderColor: "#232833", color: "#F3F4F6" }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
              <div
                className="aspect-[16/10] overflow-hidden border"
                style={{ borderRadius: "var(--radius-sm)", borderColor: "#232833", backgroundColor: "#12151B" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/work/prompt-ledger/dashboard-dark.webp"
                  alt={
                    locale === "en"
                      ? "PromptLedger dark mode overview with KPI strip and active HTTP 400 guardrail warning"
                      : "PromptLedger koyu tema özet paneli: KPI şeridi ve aktif HTTP 400 guardrail uyarısı"
                  }
                  width={1024}
                  height={640}
                  loading="lazy"
                  className="w-full h-full object-cover object-top block zoom-media"
                />
              </div>
              <div
                className="hidden md:block aspect-[16/10] overflow-hidden border"
                style={{ borderRadius: "var(--radius-sm)", borderColor: "#232833", backgroundColor: "#12151B" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/work/prompt-ledger/prompts-diff.webp"
                  alt={
                    locale === "en"
                      ? "PromptLedger side-by-side prompt diff view with inline eval scores"
                      : "PromptLedger satır içi eval skorlu yan yana prompt diff görünümü"
                  }
                  width={1024}
                  height={640}
                  loading="lazy"
                  className="w-full h-full object-cover object-top block zoom-media"
                />
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
              <div>
                <span className="meta-label" style={{ color: "#60A5FA" }}>
                  {t(promptLedger.domain, locale)} · {t(promptLedger.status, locale)}
                </span>
                <h3 className="text-[1.4rem] font-semibold mt-1 text-white">
                  {promptLedger.name}
                </h3>
                <p className="text-[0.92rem] mt-1.5 leading-[1.55] max-w-[68ch]" style={{ color: "#A1A8B3" }}>
                  {locale === "en"
                    ? "Lightweight AI Model & Prompt Registry inspired by GCHQ Bailo — Cloudflare Workers + D1, GitHub OAuth, live HTTP 400 guardrails, side-by-side diff with eval scores, custom models, and $0 infra."
                    : "GCHQ Bailo’dan ilham alan hafif AI Model ve Prompt kayıt paneli — Cloudflare Workers + D1, GitHub OAuth, canlı HTTP 400 guardrails, eval skorlu yan yana diff, özel modeller ve $0 altyapı."}
                </p>
              </div>
              <span className="shrink-0 font-mono text-[0.78rem]" style={{ color: "#A1A8B3" }}>
                ledger.bugragormus.dev →
              </span>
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
            <p className="text-[1.08rem] leading-[1.6] max-w-[58ch]" style={{ color: "var(--ink)" }}>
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
