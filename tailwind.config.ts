import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"], darkMode: "class",
  theme: { extend: {
    colors: { ink: "#17221c", moss: "#1f6b4f", mint: "#dff4e9", cream: "#f6f7f2", coral: "#ed745f" },
    fontFamily: { sans: ["var(--font-sans)", "sans-serif"], display: ["var(--font-display)", "sans-serif"] },
    boxShadow: { card: "0 1px 2px rgb(20 40 28 / 0.04), 0 10px 35px rgb(20 40 28 / 0.05)" },
    animation: { shimmer: "shimmer 1.5s infinite" },
    keyframes: { shimmer: { "100%": { transform: "translateX(100%)" } } }
  } },
  plugins: []
} satisfies Config;
