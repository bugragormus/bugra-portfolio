import type { Metadata } from "next";
import "./globals.css";
import { PortfolioLocaleProvider } from "@/context/PortfolioLocaleContext";
import SiteHeader from "@/components/editorial/SiteHeader";
import SiteFooter from "@/components/editorial/SiteFooter";

export const metadata: Metadata = {
  metadataBase: new URL("https://bugragormus.dev"),
  title: {
    default: "Buğra Görmüş — Software Engineer & Independent Product Builder",
    template: "%s — Buğra Görmüş",
  },
  description:
    "Software engineer building native macOS and mobile apps, local AI systems, and practical software. MSc in Artificial Intelligence at USI, Switzerland.",
  openGraph: {
    type: "website",
    siteName: "Buğra Görmüş",
    title: "Buğra Görmüş — Software Engineer & Independent Product Builder",
    description:
      "Native applications, local AI systems, computer vision research, and independent software products.",
    url: "https://bugragormus.dev",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: "Buğra Görmüş",
      url: "https://bugragormus.dev",
      jobTitle: "Software Engineer & Independent Product Builder",
      sameAs: [
        "https://github.com/bugragormus",
        "https://linkedin.com/in/bugragormus",
      ],
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "Università della Svizzera italiana",
      },
    },
    {
      "@type": "WebSite",
      name: "Buğra Görmüş",
      url: "https://bugragormus.dev",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning>
        <PortfolioLocaleProvider>
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <SiteHeader />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <SiteFooter />
        </PortfolioLocaleProvider>
      </body>
    </html>
  );
}
