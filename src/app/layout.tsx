import localFont from "next/font/local";
import type { Metadata } from "next";
import "./globals.css";
import { PortfolioProvider } from "@/context/PortfolioContext";

const jakarta = localFont({
  src: "../../public/fonts/Jakarta.ttf",
  weight: "200 800",
  variable: "--font-jakarta",
  display: "swap",
});

const instrument = localFont({
  src: "../../public/fonts/Serif.ttf",
  style: "italic",
  weight: "400",
  variable: "--font-instrument",
  display: "swap",
});

const dmMono = localFont({
  src: "../../public/fonts/Mono.ttf",
  weight: "400",
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bugragormus.dev"),
  title: "Buğra Görmüş — Software & AI Engineer",
  description:
    "Buğra Görmüş in Lugano, Switzerland. Native macOS apps, industrial machine learning and full-stack engineering.",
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
      className={`${jakarta.variable} ${instrument.variable} ${dmMono.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <PortfolioProvider>{children}</PortfolioProvider>
      </body>
    </html>
  );
}
