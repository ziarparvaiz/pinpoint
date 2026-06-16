import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "1.5rem", lg: "2rem" },
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        bg: {
          DEFAULT: "#09090b",
          card: "#111113",
          elevated: "#18181b",
          deep: "#07070a",
        },
        line: {
          DEFAULT: "rgba(255, 255, 255, 0.06)",
          hover: "rgba(255, 255, 255, 0.10)",
        },
        accent: {
          DEFAULT: "#d97757",
          hover: "#c4684a",
          glow: "rgba(217, 119, 87, 0.15)",
        },
        ink: {
          primary: "#fafafa",
          secondary: "#a1a1aa",
          muted: "#52525b",
        },
        ok: "#22c55e",
        bad: "#ef4444",
      },
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "Inter",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
      },
      letterSpacing: {
        "widest-plus": "0.2em",
      },
      boxShadow: {
        glow: "0 0 30px rgba(217, 119, 87, 0.3)",
        "glow-lg": "0 0 60px rgba(217, 119, 87, 0.35)",
        card: "0 1px 0 rgba(255,255,255,0.04) inset, 0 8px 32px -12px rgba(0,0,0,0.6)",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pin-drop": {
          "0%": { opacity: "0", transform: "translateY(-12px) scale(0.6)" },
          "60%": { opacity: "1", transform: "translateY(2px) scale(1.05)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.6" },
          "100%": { transform: "scale(2.4)", opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "scroll-fade": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pin-pop": {
          "0%": { opacity: "0", transform: "scale(0)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "row-slide": {
          "0%": { opacity: "0", transform: "translateX(-8px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "mockup-rise": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "grid-pan": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-28px)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.4s ease-out forwards",
        "fade-up": "fade-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "pin-drop": "pin-drop 0.35s ease-out forwards",
        "pulse-ring": "pulse-ring 2s cubic-bezier(0.16, 1, 0.3, 1) infinite",
        shimmer: "shimmer 2.4s linear infinite",
        "scroll-fade": "scroll-fade 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "pin-pop": "pin-pop 0.55s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
        "row-slide": "row-slide 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "mockup-rise": "mockup-rise 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "grid-pan": "grid-pan 24s linear infinite alternate",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
