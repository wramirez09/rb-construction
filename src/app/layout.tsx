import type { Metadata, Viewport } from "next";
import { Archivo, Inter, JetBrains_Mono } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { MobileActionBar } from "@/components/Header/MobileActionBar";
import { ParallaxObserver } from "@/components/UI/ParallaxObserver";
import { RevealObserver } from "@/components/UI/RevealObserver";
import { baseOpenGraph, business, defaultShareImage, siteDescription } from "@/data/site";
import "../styles/index.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

// Display face. Variable, with the width axis: the home page sets it condensed
// (wdth 72) for signage-style headlines; other headings use the normal width.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-archivo",
});

// Labels and numbers, in the style of a work order.
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-mono",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: `${business.name} | Construction & maintenance in Chicagoland`,
    template: `%s | ${business.name}`,
  },
  description: siteDescription,
  openGraph: { ...baseOpenGraph, images: [defaultShareImage] },
  // X/Twitter takes its image from the Open Graph image above.
  twitter: { card: "summary_large_image" },
};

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
        <Header />
        {children}
        <Footer />
        <MobileActionBar />
        <RevealObserver />
        <ParallaxObserver />
      </body>
    </html>
  );
}
