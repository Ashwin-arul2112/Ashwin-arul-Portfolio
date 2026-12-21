import { colors } from "./src/lib/colors.js";

/** @type {import('tailwindcss').Config} */
const config = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors,
      fontFamily: {
        mono: ["var(--font-mono)", "Consolas", "Menlo", "monospace"],
        tamil: ["var(--font-tamil)", "Nirmala UI", "Noto Sans Tamil", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
