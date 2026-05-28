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
        charcoal: {
          DEFAULT: "#1A1614",
          dark: "#0A0908",
          light: "#3D3830",
          muted: "#6B6258",
        },
        sand: {
          DEFAULT: "#EDE5D8",
          dark: "#D8CEBB",
          light: "#F5F0E8",
        },
        matcha: {
          DEFAULT: "#5E7B52",
          dark: "#3E5236",
          light: "#EAF3E6",
        },
        cream: {
          DEFAULT: "#F8F5EF",
          dark: "#EDE5D8",
          light: "#FEFCFA",
        },
        dark: "#1A1614",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "slide-up": "slideUp 0.8s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
