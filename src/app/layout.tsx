import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

// Self-hosted via next/font — no render-blocking external font requests.
// Both are variable fonts loaded across their full weight range.
const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  axes: ["opsz"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.adriindia.org"),
  title: {
    default: "ADRI — Asian Development Research Institute",
    template: "%s | ADRI",
  },
  description:
    "Asian Development Research Institute (ADRI) is a Patna-based research institution advancing evidence-led policy and practice across development, climate, health, livelihoods and governance in Bihar and beyond.",
  keywords: [
    "ADRI",
    "Asian Development Research Institute",
    "Bihar research",
    "public policy",
    "development research",
    "policy briefs",
  ],
  openGraph: {
    type: "website",
    title: "ADRI — Asian Development Research Institute",
    description:
      "Evidence-led research for inclusive development across all 38 districts of Bihar.",
    siteName: "ADRI",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B2A4A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <head>
        {/*
         * Mark the document as JS-capable before first paint. Scroll-reveal
         * animations only hide content once `.js` is present, so no-JS users
         * (and pre-hydration paint) always see fully visible content.
         */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
