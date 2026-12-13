import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { baseOpenGraph, business, defaultShareImage, siteDescription } from "@/data/site";
import "../styles/index.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
  variable: "--font-inter-tight",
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
    <html lang="en" className={`dark ${inter.variable} ${interTight.variable}`}>
      <body className="flex min-h-screen flex-col bg-ground font-sans text-ink antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
