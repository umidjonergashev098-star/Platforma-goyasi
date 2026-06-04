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
        background: "#1A1A1A",
        surface: "#222222",
        card: "#2D2D2D",
        border: "#353535",
        gold: {
          DEFAULT: "#C9A84C",
          light: "#F5E6C8",
        },
        muted: "#9E9E9E",
        success: "#4CAF50",
        danger: "#F44336",
        info: "#2196F3",
      },
      fontFamily: {
        sans: ["Inter", "Roboto", "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        neu: "6px 6px 14px #141414, -6px -6px 14px #303030",
        "neu-sm": "3px 3px 7px #141414, -3px -3px 7px #2e2e2e",
        "neu-inset": "inset 3px 3px 7px #141414, inset -3px -3px 7px #303030",
        gold: "0 6px 18px rgba(201, 168, 76, 0.30)",
      },
      borderRadius: {
        xl: "16px",
        "2xl": "20px",
      },
    },
  },
  plugins: [],
};

export default config;
