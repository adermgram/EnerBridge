import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/screens/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "bg-deep":     "#080E1C",
        "bg-surface":  "#0D1B2A",
        "bg-elevated": "#162033",
        "bg-card":     "rgba(13,27,42,0.8)",
        surplus:       "#22C55E",
        "surplus-muted": "rgba(34,197,94,0.12)",
        deficit:       "#EF4444",
        "deficit-muted": "rgba(239,68,68,0.12)",
        moderate:      "#F59E0B",
        "moderate-muted": "rgba(245,158,11,0.12)",
        accent:        "#1B6CA8",
        "accent-hover":"#1A5F94",
        "accent-light": "rgba(27,108,168,0.15)",
        border:        "rgba(255,255,255,0.06)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Consolas", "monospace"],
      },
      fontSize: {
        "2xs": ["0.65rem", { lineHeight: "1" }],
      },
      boxShadow: {
        card:        "0 4px 24px rgba(0,0,0,0.5)",
        "glow-green":"0 0 20px rgba(34,197,94,0.2)",
        "glow-red":  "0 0 20px rgba(239,68,68,0.2)",
        "glow-blue": "0 0 20px rgba(27,108,168,0.25)",
        panel:       "0 0 40px rgba(0,0,0,0.6)",
      },
      backdropBlur: {
        glass: "16px",
      },
      borderRadius: {
        card: "12px",
        tile: "8px",
      },
      keyframes: {
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition:  "200% 0" },
        },
        ticker: {
          "0%":   { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "pulse-ring": {
          "0%, 100%": { opacity: "1" },
          "50%":      { opacity: "0.4" },
        },
        "fade-in": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        shimmer:    "shimmer 1.8s infinite linear",
        ticker:     "ticker 40s linear infinite",
        "pulse-ring":"pulse-ring 2s ease-in-out infinite",
        "fade-in":  "fade-in 0.3s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
