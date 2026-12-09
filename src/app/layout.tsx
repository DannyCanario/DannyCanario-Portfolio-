import type { Metadata, Viewport } from "next";
import { Instrument_Serif, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";

import "./globals.css";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { PageChrome } from "@/components/layout/PageChrome";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { site } from "@/content/site";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const sans = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Daniel Fabelo — Full Stack Developer & Data",
    template: "%s · Daniel Fabelo",
  },
  description: site.description,
  applicationName: "Daniel Fabelo — Portfolio",
  authors: [{ name: site.fullName, url: site.url }],
  creator: site.fullName,
  keywords: [
    "Daniel Fabelo",
    "Full Stack Developer",
    "Desarrollador web",
    "React",
    "Next.js",
    "TypeScript",
    "Python",
    "Data Science",
    "Las Palmas",
    "España",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: site.url,
    siteName: "Daniel Fabelo — Portfolio",
    title: "Daniel Fabelo — Full Stack Developer & Data",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Daniel Fabelo — Full Stack Developer & Data",
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#060709",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  jobTitle: "Full Stack Developer",
  url: site.url,
  email: site.email,
  image: `${site.url}${site.avatar}`,
  description: site.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Las Palmas de Gran Canaria",
    addressCountry: "ES",
  },
  sameAs: [site.links.linkedin, site.links.github],
  knowsAbout: [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Python",
    "PostgreSQL",
    "Docker",
    "Data Science",
  ],
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "4Geeks Academy",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="es"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body>
        <a
          href="#contenido"
          className="sr-only z-[100] rounded-full bg-accent px-4 py-3 font-mono text-xs uppercase tracking-widest text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Saltar al contenido
        </a>

        <SmoothScroll />
        <PageChrome />
        <ScrollProgress />
        <SiteHeader />

        <main id="contenido" className="relative z-10">
          {children}
        </main>

        <SiteFooter />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
