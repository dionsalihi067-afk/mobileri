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
        wood: {
          deep: "#4A2C1A",
          walnut: "#6B4423",
        },
        beige: {
          warm: "#EDE3D4",
        },
        ivory: "#F8F6F2",
        charcoal: "#1A1A1A",
        gold: {
          DEFAULT: "#C6A664",
          light: "#D4B87A",
          dark: "#A88B4A",
        },
        bronze: "#8B6914",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        editorial: ["var(--font-cormorant)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "luxury-gradient":
          "linear-gradient(135deg, #4A2C1A 0%, #6B4423 50%, #1A1A1A 100%)",
        "warm-gradient":
          "linear-gradient(180deg, #F8F6F2 0%, #EDE3D4 100%)",
        "gold-shimmer":
          "linear-gradient(90deg, #C6A664 0%, #D4B87A 50%, #C6A664 100%)",
      },
      animation: {
        "fade-in": "fadeIn 1s ease-out forwards",
        shimmer: "shimmer 3s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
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
