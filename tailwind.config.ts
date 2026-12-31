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
        // Dharmapuri Startup Club — Forest Green, Cream & Orange Palette
        dsc: {
          forest: "#14532D",       // Primary forest green
          "forest-deep": "#0F3D22",// Deep forest green
          "forest-mid": "#1B4332", // Editorial green
          "forest-light": "#1F6F43",// Hover/accent green
          sage: "#E8F0EB",         // Soft green tint
          cream: "#FAF8F3",        // Primary cream/off-white
          "cream-deep": "#F3EFE6", // Secondary warm surface
          orange: "#EA580C",       // Primary orange accent
          "orange-light": "#F97316",
          "orange-soft": "#FFF7ED",
          ink: "#161B18",          // Rich dark text
          muted: "#4B5563",        // Accessible body secondary (WCAG AA)
          border: "#E2DDD2",       // Warm subtle border
        },
        // Backward-compatible aliases so existing sub-routes stay styled cleanly
        dsf: {
          navy: "#14532D",
          "navy-light": "#1B4332",
          "navy-dark": "#0F3D22",
          blue: "#1F6F43",
          "blue-dark": "#14532D",
          cyan: "#EA580C",
          "cyan-dark": "#C2410C",
          orange: "#EA580C",
          "orange-dark": "#C2410C",
          surface: "#FAF8F3",
          border: "#E2DDD2",
          muted: "#4B5563",
        },
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "var(--font-manrope)", "var(--font-noto-tamil)", "system-ui", "sans-serif"],
        display: ["var(--font-manrope)", "var(--font-dm-sans)", "var(--font-noto-tamil)", "system-ui", "sans-serif"],
        tamil: ["var(--font-noto-tamil)", "var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 12px 36px -14px rgba(20, 83, 45, 0.14)",
        card: "0 4px 24px -6px rgba(22, 27, 24, 0.07)",
        lift: "0 18px 40px -16px rgba(20, 83, 45, 0.18)",
        glow: "0 0 0 1px rgba(234, 88, 12, 0.2), 0 20px 44px -18px rgba(20, 83, 45, 0.25)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.55s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fade-in 0.4s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
