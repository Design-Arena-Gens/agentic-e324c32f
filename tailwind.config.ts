import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f1f6ff",
          100: "#d8e7ff",
          200: "#b0d0ff",
          300: "#79b0ff",
          400: "#4288ff",
          500: "#1d5ff2",
          600: "#1148d9",
          700: "#0e38ad",
          800: "#102f83",
          900: "#102a66"
        },
        accent: {
          100: "#fff4e5",
          200: "#ffd7a2",
          300: "#ffb94f",
          400: "#f79a1d",
          500: "#d97900"
        }
      },
      boxShadow: {
        soft: "0 20px 60px -35px rgba(16, 47, 130, 0.45)"
      }
    }
  },
  plugins: []
};

export default config;
