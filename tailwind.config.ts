import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        dsf: {
          navy: "#0B1A33",
          "navy-light": "#132A4F",
          "navy-dark": "#061024",
          midnight: "#0B1A33",
          indigo: "#132A4F",
          gold: "#E5A93B",
          "gold-light": "#F6D58E",
          "gold-dark": "#B9811F",
          blue: "#2563EB",
          "blue-dark": "#1D4ED8",
          cyan: "#06B6D4",
          "cyan-dark": "#0891B2",
          orange: "#F59E0B",
          "orange-dark": "#D97706",
          surface: "#F6F8FB",
          border: "#E2E8F0",
          muted: "#64748B",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "var(--font-manrope)", "system-ui", "sans-serif"],
        display: ["var(--font-manrope)", "var(--font-inter)", "system-ui", "sans-serif"],
        tamil: ["var(--font-noto-tamil)", "var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(16, 35, 63, 0.12)",
        card: "0 4px 20px -4px rgba(16, 35, 63, 0.08)",
        glow: "0 0 0 1px rgba(6, 182, 212, 0.25), 0 16px 40px -16px rgba(37, 99, 235, 0.25)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.55s ease-out both",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
