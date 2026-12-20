import type { Metadata } from "next";
import Script from "next/script";
import { SITE_URL } from "@/lib/site";
import { translations } from "@/data/translations";
import { figtree, newsreader } from "@/lib/fonts";
import { INIT_SCRIPT } from "@/lib/initScript";
import { isLocale } from "@/lib/locale";
import { SUPPORTED_LANGUAGES } from "@/types/i18n";
import "../globals.css";


const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  description:
    "Official portfolio of Alejo Rostata — Full Stack Software Engineer & Team Lead with ten years in cross-functional teams. Builds web, mobile and desktop apps: frontend, backend, APIs, databases and CI/CD.",
  keywords: [
    "Alejo Rostata",
    "Full Stack Engineer",
    "Software Engineering Team Lead",
    "Java Spring Boot",
    "React Developer",
    "Next.js Developer",
    "Vue.js Developer",
    "Flutter",
    "Supabase",
    "React Native",
    "TypeScript",
    "Software Architecture",
    "Kryterion",
    "Webassessor",
    "Philippines Software Engineer",
  ],
  authors: [{ name: "Alejo Rostata", url: "https://alejorostata.com" }],
  creator: "Alejo Rostata",
  openGraph: {
    title: "Alejo Rostata | Senior Full Stack Software Engineer & Team Lead",
    description:
      "Full Stack Software Engineer & Team Lead with ten years in cross-functional teams. Builds web, mobile and desktop apps: frontend, backend, APIs, databases and CI/CD.",
    url: SITE_URL,
    siteName: "Alejo Rostata Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alejo Rostata | Senior Full Stack Software Engineer & Team Lead",
    description:
      "Full Stack Software Engineer & Team Lead specializing in Java, React, Next.js, Vue.js, Flutter, Supabase, and React Native.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

type LayoutParams = { params: Promise<{ lang: string }> };

// One prebuilt page per language; any other address is a 404
export const dynamicParams = false;
export const generateStaticParams = () => SUPPORTED_LANGUAGES.map(({ code }) => ({ lang: code }));

export async function generateMetadata({ params }: LayoutParams): Promise<Metadata> {
  const { lang } = await params;
  const { seo, hero } = translations[isLocale(lang) ? lang : "en"];
  const images = [{ url: "/og-image.jpg", width: 1200, height: 630, alt: `Alejo Rostata, ${hero.role}` }];

  return {
    ...baseMetadata,
    title: seo.title,
    openGraph: { ...baseMetadata.openGraph, images },
    twitter: { ...baseMetadata.twitter, images },
  };
}

export default async function RootLayout({ children, params }: LayoutParams & { children: React.ReactNode }) {
  const { lang } = await params;

  return (
    <html
      lang={lang}
      className={`${figtree.variable} ${newsreader.variable} h-full antialiased light`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: INIT_SCRIPT }} />
      </head>
      <body
        className="min-h-full flex flex-col"
        suppressHydrationWarning
      >
        {children}
        {/* GoatCounter Analytics — privacy-friendly, no cookies, GDPR compliant */}
        <Script
          data-goatcounter="https://alejorostata.goatcounter.com/count"
          src="https://gc.zgo.at/count.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
