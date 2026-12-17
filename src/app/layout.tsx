import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { MobileActionBar } from "@/components/Header/MobileActionBar";
import { ParallaxObserver } from "@/components/UI/ParallaxObserver";
import { RevealObserver } from "@/components/UI/RevealObserver";
import { business, geoMeta, siteDescription, siteUrl } from "@/data/site";
import { homeTitle, pageMeta } from "@/lib/seo";
import "../styles/index.css";

// Inter and Archivo are self-hosted Google Fonts (SIL Open Font License),
// cut down to the Latin set and the weight and width range the site uses, so
// the two preloaded files are 78 KB instead of 138 KB. See src/fonts/README.md.
const inter = localFont({
  src: "../fonts/inter-latin-400-700.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--font-inter",
});

// Display face. Variable, with the width axis: the home page sets it condensed
// (wdth 72) for signage-style headlines; other headings use the normal width.
const archivo = localFont({
  src: "../fonts/archivo-latin-600-800-wdth72-100.woff2",
  weight: "600 800",
  display: "swap",
  variable: "--font-archivo",
  declarations: [{ prop: "font-stretch", value: "72% 100%" }],
});

// Labels and numbers, in the style of a work order. Self-hosted too: loading
// it from Google at build time failed the Dec 15 Cloudflare build, so no font
// is fetched during the build any more.
const mono = localFont({
  src: [
    { path: "../fonts/jetbrains-mono-latin-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/jetbrains-mono-latin-500.woff2", weight: "500", style: "normal" },
  ],
  display: "swap",
  variable: "--font-mono",
  preload: false,
});

const fallbackMeta = pageMeta({
  path: "/",
  title: homeTitle,
  description: siteDescription,
  shareImage: "home",
  shareImageAlt: `${business.name}: one crew for the whole fix-it list`,
});

export const metadata: Metadata = {
  // Base for every relative canonical, og:url and share-image URL.
  metadataBase: new URL(siteUrl),
  title: {
    default: homeTitle,
    template: `%s | ${business.name}`,
  },
  description: siteDescription,
  // geo.region / geo.placename on every page (pages don't set `other`).
  other: geoMeta,
  // Fallback share tags for pages without their own (such as the 404). No
  // canonical here: each page sets its own.
  openGraph: fallbackMeta.openGraph,
  twitter: fallbackMeta.twitter,
};

// Google Tag Manager container. Tags, Google Analytics and conversion tracking
// are set up in the GTM dashboard, not in code.
const GTM_ID = "GTM-TBR7LSH5";

export const viewport: Viewport = {
  themeColor: "#0E1013",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The site is dark by design. The `dark` class keeps the Tailwind `dark:`
    // variants still in styles/index.css and the TailGrids plugin on their dark
    // styles now that the next-themes toggle is gone.
    <html
      lang="en"
      className={`dark ${inter.variable} ${archivo.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Marks that JavaScript runs before first paint, so scroll reveals may
            start hidden. Without it (no JS, or reduced motion) content is shown as is. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion')",
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-ground font-sans text-ink antialiased">
        {/* Google Tag Manager (noscript), for visitors without JavaScript. */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Header />
        {children}
        <Footer />
        <MobileActionBar />
        <RevealObserver />
        <ParallaxObserver />
        {/* Google Tag Manager. Loads after the page is interactive so it does
            not hold up first paint; the gtm.js event fires GTM's page-view
            triggers. */}
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      </body>
    </html>
  );
}
