import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0F172A",
        surface: "#111827",
        "surface-2": "#1E293B",
        primary: "#8B5CF6",
        "primary-light": "#A78BFA",
        "primary-dark": "#7C3AED",
        secondary: "#06B6D4",
        "secondary-light": "#22D3EE",
        foreground: "#F8FAFC",
        muted: "#94A3B8",
        border: "rgba(139,92,246,0.2)",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "hero-gradient": "linear-gradient(135deg, #0F172A 0%, #1a1040 50%, #0F172A 100%)",
        "card-gradient": "linear-gradient(135deg, rgba(139,92,246,0.1) 0%, rgba(6,182,212,0.05) 100%)",
        "glow-primary": "radial-gradient(circle at center, rgba(139,92,246,0.4) 0%, transparent 70%)",
      },
      boxShadow: {
        "glow-purple": "0 0 30px rgba(139,92,246,0.4), 0 0 60px rgba(139,92,246,0.1)",
        "glow-cyan": "0 0 30px rgba(6,182,212,0.4), 0 0 60px rgba(6,182,212,0.1)",
        "glow-sm": "0 0 15px rgba(139,92,246,0.3)",
        "card": "0 4px 24px rgba(0,0,0,0.4), 0 1px 0 rgba(255,255,255,0.05) inset",
        "glass": "0 8px 32px rgba(0,0,0,0.37), 0 1px 0 rgba(255,255,255,0.08) inset",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        "shimmer": "shimmer 2s infinite",
        "scan-line": "scan-line 4s linear infinite",
        "orbit": "orbit 20s linear infinite",
        "spin-slow": "spin 8s linear infinite",
        "gradient-x": "gradient-x 15s ease infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(139,92,246,0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(139,92,246,0.7), 0 0 80px rgba(139,92,246,0.3)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        "scan-line": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        orbit: {
          "0%": { transform: "rotate(0deg) translateX(150px) rotate(0deg)" },
          "100%": { transform: "rotate(360deg) translateX(150px) rotate(-360deg)" },
        },
        "gradient-x": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
