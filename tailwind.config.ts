import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A0A0B",
        foreground: "#FAFAF7",
        surface: "#101013",
        "surface-elevated": "#15151A",
        border: "rgba(255,255,255,0.08)",
        "border-strong": "rgba(255,255,255,0.14)",
        muted: "rgba(250,250,247,0.60)",
        subtle: "rgba(250,250,247,0.40)",
        faint: "rgba(250,250,247,0.20)",
        accent: "#3B5BFD",
        "accent-hover": "#4A6AFF",
        "accent-soft": "rgba(59,91,253,0.12)",
        success: "#22C55E",
        "success-soft": "rgba(34,197,94,0.18)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-geist-sans)", "var(--font-inter)", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        tighter: "-0.02em",
      },
      borderRadius: {
        sm: "6px",
        md: "8px",
        lg: "12px",
        xl: "16px",
        "2xl": "20px",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.06), 0 1px 0 rgba(255,255,255,0.04) inset",
        "glow-lg":
          "0 0 0 1px rgba(255,255,255,0.08), 0 1px 0 rgba(255,255,255,0.04) inset, 0 24px 60px -20px rgba(0,0,0,0.6)",
      },
      maxWidth: {
        container: "1200px",
      },
      keyframes: {
        "pulse-dot": {
          "0%, 100%": {
            boxShadow: "0 0 0 0 rgba(34,197,94,0.55)",
          },
          "70%": {
            boxShadow: "0 0 0 6px rgba(34,197,94,0)",
          },
        },
        "pulse-dot-accent": {
          "0%, 100%": {
            boxShadow: "0 0 0 0 rgba(59,91,253,0.55)",
          },
          "70%": {
            boxShadow: "0 0 0 6px rgba(59,91,253,0)",
          },
        },
      },
      animation: {
        "pulse-dot": "pulse-dot 2s ease-out infinite",
        "pulse-dot-accent": "pulse-dot-accent 2s ease-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
