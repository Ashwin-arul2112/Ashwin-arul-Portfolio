import { colors } from "./src/lib/colors.js";

/** @type {import('tailwindcss').Config} */
const config = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors,
      fontFamily: {
        tamil: ["var(--font-tamil)", "Nirmala UI", "Noto Sans Tamil", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
