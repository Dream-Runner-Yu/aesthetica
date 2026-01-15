import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Morandi inspired palette
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: "#8B9D8F", // Sage green
        secondary: "#E0D8CC", // Beige
        accent: "#BFAFB2", // Dusty rose
        muted: "#9FA0A0", // Grey
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
