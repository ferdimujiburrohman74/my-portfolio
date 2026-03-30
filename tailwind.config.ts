import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        cormorant: ["var(--font-cormorant)", "serif"],
        dm: ["var(--font-dm)", "sans-serif"],
      },
      colors: {
        // ── Light mode palette ──────────────────────
        cream:    "rgb(236, 227, 206)",
        sage:     "rgb(115, 144, 114)",
        forest:   "rgb(79, 111, 82)",
        moss:     "rgb(58, 77, 57)",
        // helpers
        "cream-dark":  "rgb(220, 209, 185)",
        "cream-darker":"rgb(200, 188, 162)",
        "sage-light":  "rgb(152, 178, 151)",
        "forest-light":"rgb(110, 148, 113)",
        // ── Dark mode palette ───────────────────────
        "dk-bg":      "#0d110d",
        "dk-surface": "#141a14",
        "dk-card":    "#1a221a",
        "dk-border":  "#2a352a",
        "dk-text":    "#e8f0e8",
        "dk-muted":   "#7a9b7a",
        "dk-accent":  "#7aad7a",
      },
      backgroundImage: {
        "grain": "url('/grain.svg')",
        "hero-light": "radial-gradient(ellipse 90% 70% at 65% 40%, rgb(115,144,114,0.18) 0%, transparent 70%)",
        "hero-dark":  "radial-gradient(ellipse 90% 70% at 65% 40%, rgba(74,110,74,0.25) 0%, transparent 70%)",
      },
      animation: {
        marquee: "marquee 32s linear infinite",
        "marquee-r": "marquee-r 32s linear infinite",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        marquee:   { "0%": { transform: "translateX(0)" },   "100%": { transform: "translateX(-50%)" } },
        "marquee-r":{ "0%": { transform: "translateX(-50%)" },"100%": { transform: "translateX(0)" } },
        float:     { "0%,100%": { transform: "translateY(0px)" }, "50%": { transform: "translateY(-12px)" } },
      },
      boxShadow: {
        "card-light": "0 2px 20px rgba(58,77,57,0.08), 0 1px 4px rgba(58,77,57,0.06)",
        "card-hover": "0 8px 40px rgba(58,77,57,0.14), 0 2px 8px rgba(58,77,57,0.08)",
        "card-dark":  "0 2px 20px rgba(0,0,0,0.4)",
        "card-dark-hover": "0 8px 40px rgba(0,0,0,0.6)",
        "btn": "0 2px 12px rgba(79,111,82,0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
