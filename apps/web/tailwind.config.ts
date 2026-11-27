import type { Config } from "tailwindcss";

// HerBecoming 2.0 — Warm Editorial Minimalism
// Token truth: stitch_herbecoming_editorial_platform/warm_editorial_minimalism/DESIGN.md
// Newest-generation code.html (01 homepage / 02 article) supersedes YAML where they drift
// (canvas #FAF9F6 over stale YAML #fff8f5). Legacy token names are aliased onto the new
// palette so pre-2.0 pages (chat, journal, memory) inherit the rebrand without edits.

const playfair = ["var(--font-playfair)", "Georgia", "serif"];
const manrope = ["var(--font-manrope)", "system-ui", "sans-serif"];

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ————— canvas & text (editorial ivory / espresso) —————
        surface: "#FAF9F6",
        background: "#FAF9F6", // legacy alias
        "surface-dim": "#e1d8d3",
        "surface-bright": "#FAF9F6",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#fbf7f4",
        "surface-container": "#f5eee9",
        "surface-container-high": "#eee6e0",
        "surface-container-highest": "#e9e1dc",
        "surface-variant": "#E9E5DF",
        "on-surface": "#292625",
        "on-background": "#292625", // legacy alias
        "on-surface-variant": "#77716D",
        outline: "#837377",
        "outline-variant": "#E9E5DF",
        "inverse-surface": "#34302c",
        "inverse-on-surface": "#f8efea",

        // ————— plum accent —————
        primary: "#8B5268",
        "on-primary": "#ffffff",
        "primary-container": "#8b5268",
        "on-primary-container": "#ffd6e2",
        "primary-fixed": "#ffd9e4",
        "primary-fixed-dim": "#fab3cc",
        "on-primary-fixed": "#360b1f",
        "on-primary-fixed-variant": "#6a364b",
        "inverse-primary": "#fab3cc",
        "surface-tint": "#8B5268",
        accent: "#8B5268", // DESIGN.md alias
        "accent-deep": "#6a364b",
        "accent-soft": "#F3E9ED",

        // ————— ochre / gold —————
        secondary: "#7f5628",
        "on-secondary": "#ffffff",
        "secondary-container": "#ffc78f",
        "on-secondary-container": "#7a5124",
        "secondary-fixed": "#ffdcbd",
        "secondary-fixed-dim": "#f3bc85",
        "on-secondary-fixed": "#2c1600",
        "on-secondary-fixed-variant": "#643e12",
        gold: "#B1814F", // DESIGN.md alias
        "gold-soft": "#F7EFE3",

        // ————— sage / moss —————
        tertiary: "#305341",
        "on-tertiary": "#ffffff",
        "tertiary-container": "#476b58",
        "on-tertiary-container": "#c2ead2",
        "tertiary-fixed": "#c4ecd4",
        "tertiary-fixed-dim": "#a9cfb8",
        "on-tertiary-fixed": "#002113",
        "on-tertiary-fixed-variant": "#2b4e3c",
        moss: "#587C68", // DESIGN.md alias
        "moss-soft": "#E8F0EB",

        error: "#ba1a1a",
        "on-error": "#ffffff",
        "error-container": "#ffdad6",
        "on-error-container": "#93000a",
      },
      fontFamily: {
        // role names (stitch pages)
        editorial: playfair,
        "display-hero": playfair,
        "headline-lg": playfair,
        "headline-md": playfair,
        "headline-sm": playfair,
        "subhead-lg": playfair,
        "editorial-quote": playfair,
        "body-default": manrope,
        "body-reading": manrope,
        "body-sm": manrope,
        "label-ui": manrope,
        "label-caps": manrope,
        // legacy aliases (pre-2.0 components)
        display: playfair,
        headline: playfair,
        serif: playfair,
        body: manrope,
        sans: manrope,
      },
      fontSize: {
        // ————— 2.0 editorial ramp —————
        "display-hero": ["60px", { lineHeight: "68px", letterSpacing: "-0.025em", fontWeight: "400" }],
        "display-hero-mobile": ["36px", { lineHeight: "44px", letterSpacing: "-0.01em", fontWeight: "400" }],
        "headline-lg": ["44px", { lineHeight: "52px", letterSpacing: "-0.02em", fontWeight: "400" }],
        "headline-lg-mobile": ["30px", { lineHeight: "38px", letterSpacing: "-0.01em", fontWeight: "400" }],
        "headline-md": ["32px", { lineHeight: "40px", letterSpacing: "-0.015em", fontWeight: "400" }],
        "headline-sm": ["22px", { lineHeight: "30px", letterSpacing: "-0.005em", fontWeight: "400" }],
        "subhead-lg": ["22px", { lineHeight: "36px", letterSpacing: "-0.005em", fontWeight: "400" }],
        "editorial-quote": ["28px", { lineHeight: "44px", letterSpacing: "-0.01em", fontWeight: "400" }],
        "body-reading": ["19px", { lineHeight: "35px", letterSpacing: "-0.005em", fontWeight: "400" }],
        "body-default": ["15px", { lineHeight: "24px", fontWeight: "400" }],
        "body-sm": ["13px", { lineHeight: "20px", letterSpacing: "0.01em", fontWeight: "400" }],
        "label-caps": ["11px", { lineHeight: "16px", letterSpacing: "0.14em", fontWeight: "600" }],
        "label-ui": ["12px", { lineHeight: "18px", letterSpacing: "0.04em", fontWeight: "500" }],
        // legacy aliases onto the new ramp
        display: ["60px", { lineHeight: "68px", letterSpacing: "-0.025em", fontWeight: "400" }],
        "body-lg": ["19px", { lineHeight: "35px", letterSpacing: "-0.005em", fontWeight: "400" }],
        "body-md": ["15px", { lineHeight: "24px", fontWeight: "400" }],
        "label-md": ["12px", { lineHeight: "18px", letterSpacing: "0.04em", fontWeight: "500" }],
        "label-sm": ["11px", { lineHeight: "16px", letterSpacing: "0.14em", fontWeight: "600" }],
      },
      spacing: {
        xs: "4px",
        sm: "12px",
        md: "24px",
        lg: "48px",
        xl: "80px",
        unit: "8px",
        gutter: "24px",
        "gutter-tablet": "1.25rem",
        "gutter-mobile": "1rem",
        "margin-mobile": "20px",
        "margin-desktop": "120px",
        "space-xs": "0.25rem",
        "space-sm": "0.5rem",
        "space-md": "1rem",
        "space-lg": "1.5rem",
        "space-xl": "2.5rem",
        margin: "3rem",
      },
      borderRadius: {
        DEFAULT: "0.125rem",
        lg: "0.25rem",
        xl: "0.5rem",
        full: "0.75rem",
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        veil: "0 8px 30px -4px rgba(41, 38, 37, 0.05)", // DESIGN.md ambient veil
        ambient: "0 12px 32px rgba(62, 51, 46, 0.04)", // legacy alias
      },
      animation: {
        "fade-in": "fadeIn 1.2s ease-out forwards",
        "slide-up": "slideUp 1s ease-out forwards",
        "slide-in": "slideIn 0.25s ease-out forwards",
        pulse: "pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideIn: {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
