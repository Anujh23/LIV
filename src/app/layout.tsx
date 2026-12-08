import type { Metadata, Viewport } from "next";
import { Newsreader, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import { site } from "@/content/site";
import { siteJsonLd } from "@/lib/seo";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import "./globals.css";

const display = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-plex-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.config.siteUrl),
  title: { default: site.home.seo.title, template: `%s · ${site.brand.name}` },
  description: site.home.seo.description,
  applicationName: site.brand.name,
  keywords: [site.brand.name, "pre-seed funding India", "first-time founders", "startup accelerator India", "venture capital India", "first cheque", "fintech startup funding", "proptech startup funding"],
  openGraph: {
    type: "website",
    siteName: site.brand.name,
    locale: "en_IN",
    url: "/",
    title: site.home.seo.title,
    description: site.home.seo.description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#F5F3EE",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="min-h-dvh flex flex-col bg-paper text-ink font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-navy focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: siteJsonLd() }}
        />
      </body>
    </html>
  );
}
