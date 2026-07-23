import type { Config } from "tailwindcss";

/**
 * ADRI design system — locked palette and type scale (§2 of the redesign brief).
 * Colors derive from the real ADRI logo + current-site chrome. Do not scatter
 * one-off hex values through components; extend this file instead.
 */
const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0B2A4A", // Primary — header, nav, dark sections
          50: "#EEF3F8",
          100: "#D6E2EE",
          700: "#123A61",
          800: "#0E3153",
          900: "#0B2A4A",
          950: "#071B31",
        },
        forest: {
          DEFAULT: "#146C43", // Accent — CTAs, links
          50: "#EBF4EF",
          100: "#D2E7DC",
          600: "#15794C",
          700: "#146C43",
          800: "#0F5433",
        },
        crimson: {
          DEFAULT: "#C8281A", // Brand mark accent — sparing use only
          700: "#A81F14",
        },
        ivory: {
          DEFAULT: "#F7F5EF", // Background — replaces stark white
          deep: "#F0EDE3",
        },
        ink: "#1E2530", // Body text
        slate: {
          DEFAULT: "#5B6773", // Muted text / captions
          light: "#8792A0",
        },
        line: "#E1DED4", // Hairline borders
      },
      fontFamily: {
        // Inter across the whole site. `serif` is kept as an alias mapping to
        // Inter so existing `font-serif` usages need no changes.
        serif: ["var(--font-inter)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Fluid, responsive type scale — clamp() so headings never break small screens.
        "display-xl": ["clamp(2.75rem, 1.8rem + 4.2vw, 5rem)", { lineHeight: "1.02", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2.25rem, 1.6rem + 2.8vw, 3.75rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-md": ["clamp(1.85rem, 1.4rem + 1.8vw, 2.75rem)", { lineHeight: "1.1", letterSpacing: "-0.015em" }],
        "heading": ["clamp(1.5rem, 1.2rem + 1vw, 2rem)", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
        "subheading": ["clamp(1.15rem, 1rem + 0.5vw, 1.375rem)", { lineHeight: "1.3" }],
        "eyebrow": ["0.75rem", { lineHeight: "1", letterSpacing: "0.16em" }],
      },
      maxWidth: {
        content: "1240px",
        prose: "68ch",
      },
      spacing: {
        section: "clamp(3.5rem, 2.5rem + 4vw, 7rem)",
      },
      borderRadius: {
        card: "14px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(11,42,74,0.04), 0 12px 32px -18px rgba(11,42,74,0.18)",
        "card-hover": "0 2px 4px rgba(11,42,74,0.06), 0 24px 48px -22px rgba(11,42,74,0.28)",
        header: "0 1px 0 rgba(225,222,212,1), 0 8px 24px -18px rgba(11,42,74,0.25)",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in": "fade-in 0.6s ease forwards",
      },
    },
  },
  plugins: [],
};

export default config;
