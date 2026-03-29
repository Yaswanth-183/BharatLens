/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#1D9E75",
        danger: "#E24B4A",
        warning: "#BA7517",
        neutral: "#888780",
        background: "#FAFAF8",
        surface: "#F1EFE8",
        "text-primary": "#2C2C2A",
      },
      borderRadius: {
        card: "16px",
        input: "10px",
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};