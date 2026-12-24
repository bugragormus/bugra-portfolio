import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { portfolioData, projectIds, type Lang, type PageKey } from "@/data/data";
import { getDictionary } from "@/data/dictionaries";
import { CommandPalette, SiteFooter, SiteHeader } from "@/components/kit/SiteChrome";
import {
  AboutView,
  ContactView,
  HomeView,
  ProjectDetailView,
  ProjectsView,
} from "@/components/kit/PortfolioViews";

interface RouteResolution {
  lang: Lang;
  page: PageKey;
  projectId?: string;
}

function resolveRoute(langParam: string, segments?: string[]): RouteResolution | null {
  if (langParam !== "en" && langParam !== "tr") return null;
  const lang: Lang = langParam;
  const t = getDictionary(lang);
  const path = segments && segments.length > 0 ? `/${lang}/${segments.join("/")}` : `/${lang}`;

  if (path === t.routes.home) return { lang, page: "home" };
  if (path === t.routes.projects) return { lang, page: "projects" };
  if (path === t.routes.about) return { lang, page: "about" };
  if (path === t.routes.contact) return { lang, page: "contact" };

  const projectId = projectIds.find((id) => t.projects[id].url === path);
  if (projectId) return { lang, page: "projects", projectId };

  return null;
}

export function generateStaticParams(): { lang: Lang; segments?: string[] }[] {
  const params: { lang: Lang; segments?: string[] }[] = [];

  for (const lang of ["en", "tr"] as Lang[]) {
    const t = getDictionary(lang);
    params.push({ lang, segments: [] });

    for (const page of ["projects", "about", "contact"] as const) {
      const segs = t.routes[page].split("/").slice(2);
      params.push({ lang, segments: segs });
    }

    for (const id of projectIds) {
      const segs = t.projects[id].url.split("/").slice(2);
      params.push({ lang, segments: segs });
    }
  }

  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; segments?: string[] }>;
}): Promise<Metadata> {
  const { lang: langParam, segments } = await params;
  const resolved = resolveRoute(langParam, segments);
  if (!resolved) return {};

  const { lang, page, projectId } = resolved;
  const t = getDictionary(lang);
  const enDict = getDictionary("en");
  const trDict = getDictionary("tr");

  const seo = projectId ? t.projects[projectId].seo : t.seo[page];
  const canonical = projectId ? t.projects[projectId].url : t.routes[page];
  const enUrl = projectId ? enDict.projects[projectId].url : enDict.routes[page];
  const trUrl = projectId ? trDict.projects[projectId].url : trDict.routes[page];
  const ogImage = `/social/og-${lang}.png`;

  return {
    metadataBase: new URL(portfolioData.site),
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical,
      languages: {
        en: enUrl,
        tr: trUrl,
        "x-default": enUrl,
      },
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: canonical,
      siteName: portfolioData.name,
      locale: lang === "tr" ? "tr_TR" : "en_US",
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: seo.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [ogImage],
    },
  };
}

export default async function PortfolioPage({
  params,
}: {
  params: Promise<{ lang: string; segments?: string[] }>;
}) {
  const { lang: langParam, segments } = await params;
  const resolved = resolveRoute(langParam, segments);
  if (!resolved) notFound();

  const { lang, page, projectId } = resolved;

  return (
    <>
      <SiteHeader lang={lang} page={page} projectId={projectId} />
      <main id="main" tabIndex={-1}>
        {projectId ? (
          <ProjectDetailView lang={lang} id={projectId} />
        ) : page === "home" ? (
          <HomeView lang={lang} />
        ) : page === "projects" ? (
          <ProjectsView lang={lang} />
        ) : page === "about" ? (
          <AboutView lang={lang} />
        ) : (
          <ContactView lang={lang} />
        )}
      </main>
      <SiteFooter lang={lang} />
      <CommandPalette lang={lang} page={page} projectId={projectId} />
    </>
  );
}
