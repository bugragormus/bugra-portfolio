import type { Metadata } from "next";
import "./globals.css";
import { PortfolioLocaleProvider } from "@/context/PortfolioLocaleContext";
import SiteHeader from "@/components/editorial/SiteHeader";
import SiteFooter from "@/components/editorial/SiteFooter";

export const metadata: Metadata = {
  metadataBase: new URL("https://bugragormus.dev"),
  title: {
    default: "Buğra Görmüş — Software & AI Systems Engineer",
    template: "%s — Buğra Görmüş",
  },
  description:
    "Applied AI infrastructure, computer vision, native desktop and mobile applications, and data systems. Built from early benchmarks to usable software.",
  openGraph: {
    type: "website",
    siteName: "Buğra Görmüş",
    title: "Buğra Görmüş — Software & AI Systems Engineer",
    description:
      "Applied AI infrastructure, computer vision, native desktop and mobile applications, and data systems.",
    url: "https://bugragormus.dev",
  },
  icons: {
    icon: "/favicon.ico",
  },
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
