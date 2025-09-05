/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          300: "#EDBA02",
          400: "#D4AF37",
          500: "#C5A028",
          600: "#B8860B",
          700: "#AA7705",
          800: "#8B6508",
          900: "#6E4B0A",
          950: "#4B2E0A",
        },
      },
    },
  },
  plugins: [],
};

