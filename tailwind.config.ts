import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FFFDF9",
          100: "#FEF9F2",
          200: "#FDF3E4",
          300: "#FAEBD5",
        },
        terracotta: {
          50: "#FDF0EB",
          100: "#FAD9CE",
          200: "#F0A88E",
          300: "#E0734F",
          400: "#C85A32",
          500: "#B5451B",
          600: "#923515",
          700: "#6E2710",
        },
        saffron: {
          100: "#FEF3DC",
          200: "#FBDFA0",
          300: "#F5C355",
          400: "#E8932A",
          500: "#D4781A",
        },
        bark: {
          100: "#EDE5DA",
          200: "#D4C4AD",
          300: "#B8A48A",
          400: "#8B7355",
          500: "#6B5540",
          600: "#4A3B2C",
          700: "#2E2318",
          800: "#1C1209",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-outfit)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      backgroundImage: {
        "grain": "url('/grain.svg')",
      },
    },
  },
  plugins: [],
};

export default config;
