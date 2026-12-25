import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { PortfolioLocaleProvider } from "@/context/PortfolioLocaleContext";
import SiteHeader from "@/components/editorial/SiteHeader";
import SiteFooter from "@/components/editorial/SiteFooter";

const geist = Geist({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-geist-mono",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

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
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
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
