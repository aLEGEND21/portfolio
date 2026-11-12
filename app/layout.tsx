import type { Metadata, Viewport } from "next";
import { DM_Mono, Inter, Instrument_Sans } from "next/font/google";
import "./globals.css";

import { baseOpenGraph, siteDescription } from "@/lib/metadata";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Labels, nav, and metadata: a typographic mono rather than a code font.
const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

// Running copy (the hero bio).
const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  display: "swap",
});

// Absolute URLs (og:image, og:url) resolve against this.
const SITE_URL = "https://arnavm.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Arnav Murthi — Full-Stack Developer",
  description: siteDescription,
  openGraph: baseOpenGraph,
  // "summary" (not summary_large_image) keeps Discord's thumbnail small and
  // on the right instead of full-width at the bottom.
  twitter: {
    card: "summary",
  },
};

export const viewport: Viewport = {
  // Accent used by link embeds (Discord's sidebar color) and mobile chrome —
  // keep in sync with --primary in globals.css.
  themeColor: "#2563eb",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${dmMono.variable} ${instrumentSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
