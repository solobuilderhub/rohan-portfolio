import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-jakarta)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-fraunces)", "Georgia", "serif"],
      },
      colors: {
        // Brand accent — deep forest green
        accent: {
          DEFAULT: "oklch(36% 0.10 155)",
          hover:   "oklch(30% 0.10 155)",
          light:   "oklch(95% 0.03 155)",
          muted:   "oklch(88% 0.05 155)",
        },
        // Near-black ink with green tint
        ink: {
          DEFAULT:   "oklch(13% 0.02 155)",
          secondary: "oklch(42% 0.03 155)",
          tertiary:  "oklch(62% 0.02 155)",
        },
        // Warm off-white surfaces
        cream: {
          DEFAULT: "oklch(97% 0.008 100)",
          subtle:  "oklch(95% 0.012 100)",
          muted:   "oklch(91% 0.015 100)",
        },
      },
      typography: {
        DEFAULT: {
          css: {
            "--tw-prose-headings": "oklch(13% 0.02 155)",
            "--tw-prose-body":     "oklch(35% 0.03 155)",
            "--tw-prose-links":    "oklch(36% 0.10 155)",
            "--tw-prose-bold":     "oklch(13% 0.02 155)",
            "h1, h2, h3": {
              fontFamily:    "var(--font-fraunces), Georgia, serif",
              fontWeight:    "600",
              letterSpacing: "-0.02em",
              lineHeight:    "1.15",
            },
            "h4, h5, h6": {
              fontFamily: "var(--font-jakarta), ui-sans-serif, system-ui, sans-serif",
              fontWeight: "600",
            },
            a: {
              color: "oklch(36% 0.10 155)",
              "&:hover": { color: "oklch(30% 0.10 155)" },
            },
          },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
export default config;
