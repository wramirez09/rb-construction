import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { business, siteDescription } from "@/data/site";
import "../styles/index.css";
import "../styles/prism-vsc-dark-plus.css";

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
  openGraph: {
    type: "website",
    siteName: business.name,
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  themeColor: "#0E1013",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The site is dark by design. The `dark` class keeps the remaining template
    // routes (auth, blogs, pricing), which use Tailwind `dark:` variants, on
    // their dark styles now that the next-themes toggle is gone.
    <html lang="en" className={`dark ${inter.variable} ${interTight.variable}`}>
      <body className="flex min-h-screen flex-col bg-ground font-sans text-ink antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
