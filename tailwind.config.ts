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
        background: "var(--background)",
        foreground: "var(--foreground)",
        luxury: {
          dark: "#1A1816",
          charcoal: "#2B2825",
          sand: "#F4EFEA",
          ivory: "#FAF8F5",
          cream: "#F9F6F0",
          warmGray: "#8A847C",
          border: "#E8E2D9",
          gold: "#C5A880",
          bronze: "#8C6D46",
          terracotta: "#B85D3E",
        },
      },
      fontFamily: {
        cairo: ["Cairo", "sans-serif"],
        display: ["Playfair Display", "serif"],
        sans: ["Plus Jakarta Sans", "Cairo", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
