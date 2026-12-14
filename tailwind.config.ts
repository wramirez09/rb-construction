import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // 1 Stop design tokens. Text pairings were checked for WCAG AA; keep the
      // exact values.
      colors: {
        ground: "#0E1013", // page background
        band: "#14171C", // alternating sections, form panel, aside cards
        card: "#1A1E24",
        footer: "#0A0C0F",
        ink: "#F3F4F6", // primary text
        muted: "#A9B0BB",
        faint: "#8E95A1",
        trade: "#D5D9DF", // hero "Our trades" bar
        brand: {
          DEFAULT: "#D21B1B", // buttons and the CTA band (white text on it)
          hover: "#B81616",
        },
        accent: "#F26B63", // red for small text and icons on the dark ground
        // Light "paper" sections that break up the dark pages (redesign, Dec 2026).
        paper: {
          DEFAULT: "#F2EEE6", // warm job-sheet white
          deep: "#E9E3D8", // cards and rules on paper
        },
        soot: "#14171C", // text on paper (15.5:1)
        slate: "#565C66", // secondary text on paper (5.8:1)
        brick: "#B81616", // small red text on paper (5.7:1)
      },
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        display: ["var(--font-archivo)", "var(--font-inter)", "system-ui", "sans-serif"],
        mono: [
          "var(--font-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
      fontSize: {
        // Condensed display sizes for the home page (Archivo at 72% width).
        mega: ["clamp(52px, 9.2vw, 148px)", { lineHeight: "0.9", letterSpacing: "-0.025em" }],
        "display-2": ["clamp(40px, 5.6vw, 84px)", { lineHeight: "0.95", letterSpacing: "-0.02em" }],
        label: ["12px", { lineHeight: "1.3", letterSpacing: "0.08em" }],
        eyebrow: ["13px", { lineHeight: "1.2", letterSpacing: "0.12em" }],
        "h1-home": [
          "clamp(40px, 4.8vw, 66px)",
          { lineHeight: "1.04", letterSpacing: "-0.03em" },
        ],
        h1: [
          "clamp(40px, 4.6vw, 62px)",
          { lineHeight: "1.04", letterSpacing: "-0.03em" },
        ],
        h2: [
          "clamp(32px, 3.4vw, 46px)",
          { lineHeight: "1.1", letterSpacing: "-0.025em" },
        ],
        "h2-cta": [
          "clamp(34px, 3.8vw, 52px)",
          { lineHeight: "1.05", letterSpacing: "-0.03em" },
        ],
        "h2-sm": [
          "clamp(26px, 2.6vw, 34px)",
          { lineHeight: "1.15", letterSpacing: "-0.02em" },
        ],
        lead: ["18px", { lineHeight: "1.65" }],
        body: ["16px", { lineHeight: "1.65" }],
      },
      maxWidth: {
        site: "1280px",
      },
      spacing: {
        gutter: "clamp(20px, 4vw, 40px)", // container side padding
        section: "clamp(72px, 8vw, 112px)", // default section padding
      },
    },
  },
  plugins: [require("tailgrids/plugin")],
};
export default config;
