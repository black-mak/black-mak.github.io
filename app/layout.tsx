import type { Metadata, Viewport } from "next";
import "./tw-base.css";
import "./tokens.css";
import "./base.css";
import "./motion.css";
import "./globals.css";
import "./tw-utilities.css";
import { motionCss } from "@/lib/motion";
import { I18nProvider } from "@/lib/i18n";
import { unityHeadline, unityText, plexMono, asalArabic } from "@/lib/fonts";
import MotionRoot from "@/components/motion/MotionRoot";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Dock from "@/components/Dock";
import CommandPalette from "@/components/CommandPalette";
import { Analytics } from "@vercel/analytics/react";
import { SERVICE_TIERS } from "@/lib/services";

export const metadata: Metadata = {
  title: "BLACK-MAK® — Logo & Visual Identity Designer | Arabic & Latin",
  description:
    "BLACK-MAK® is an independent logo and visual identity practice by Muhamed Alaa Elbank, specializing in Arabic & Latin typography, calligraphy, identity systems, and real-world brand applications.",
  metadataBase: new URL("https://black-mak.github.io/"),
  alternates: {
    canonical: "https://black-mak.github.io/",
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: "BLACK-MAK — Logo & Visual Identity Design",
    description:
      "Marks with meaning. Identity systems built for real-world scale, clarity, and character.",
    type: "website",
    url: "https://black-mak.github.io/",
    locale: "en_US",
    siteName: "BLACK-MAK",
  },
  twitter: {
    card: "summary_large_image",
    title: "BLACK-MAK — Logo & Visual Identity Design",
    description:
      "Marks with meaning. Identity systems built for real-world scale, clarity, and character.",
  },
};

export const viewport: Viewport = {
  themeColor: "#070708",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Muhamed Alaa Elbank",
  alternateName: "BLACK-MAK",
  url: "https://black-mak.github.io/",
  image: "https://black-mak.github.io/profile.webp",
  jobTitle: "Logo & Visual Identity Designer",
  email: "makeenmuhamed31@gmail.com",
  telephone: "+201002462821",
  address: { "@type": "PostalAddress", addressLocality: "New Valley", addressCountry: "EG" },
  sameAs: [
    "https://www.behance.net/Muhmed-alaa-el-bank",
    "https://www.instagram.com/muhamedalaaelbank/",

    "https://black-mak.github.io/muhamed-cv/",
  ],
  knowsAbout: ["Logo Design", "Brand Identity", "Typography", "Arabic Calligraphy", "Visual Identity"],
  knowsLanguage: ["ar", "en"],
};

const servicesLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "BLACK-MAK Services",
  itemListElement: SERVICE_TIERS.filter((s) => s.from !== null).map((s) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: s.id },
    priceCurrency: "USD",
    price: String(s.from),
  })),
};

// Runs before first paint: language, direction and theme with no flash, and a
// once-per-visitor flag that lets the opening curtain play on the homepage.
// A link to a section never waits for it.
const boot = `(function(){try{var d=document.documentElement,l=localStorage.getItem('bm-lang');if(!l){l=(navigator.language||'en').toLowerCase().indexOf('ar')===0?'ar':'en';}if(l==='ar'){d.lang='ar';d.dir='rtl';}if(localStorage.getItem('bm-theme')==='light'){d.dataset.theme='light';}if(location.pathname==='/'&&!location.hash&&!localStorage.getItem('bm_intro_seen')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){localStorage.setItem('bm_intro_seen','1');d.dataset.intro='';setTimeout(function(){delete d.dataset.intro;},1600);}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${unityHeadline.variable} ${unityText.variable} ${plexMono.variable} ${asalArabic.variable}`}
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: motionCss }} />
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesLd) }} />
      </head>
      <body>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-[300] focus:bg-ink focus:px-5 focus:py-3 focus:font-bold focus:text-bg"
        >
          Skip to content
        </a>
        <I18nProvider>
          <MotionRoot />
          <Header />
          <div id="content">{children}</div>
          <Footer />
          <Dock />
          <CommandPalette />
        </I18nProvider>
        {process.env.VERCEL === "1" ? <Analytics /> : null}
      </body>
    </html>
  );
}
