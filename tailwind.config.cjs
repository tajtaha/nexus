/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        display: ["Sora", "Inter", "system-ui", "sans-serif"],
      },
      colors: {
        ink: {
          50: "#f4f6fb",
          100: "#e6eaf4",
          200: "#c8d1e6",
          300: "#9dabc9",
          400: "#6b7ba3",
          500: "#48587f",
          600: "#35436a",
          700: "#283354",
          800: "#1a2340",
          900: "#101729",
          950: "#070b16",
        },
        accent: {
          50: "#eef6ff",
          100: "#d9ecff",
          200: "#b8ddff",
          300: "#7cc5ff",
          400: "#38a8ff",
          500: "#0e8bfa",
          600: "#0270d8",
          700: "#0159ad",
          800: "#064c8e",
          900: "#0b3f74",
        },
        cyanaccent: {
          300: "#76f2f4",
          400: "#3ddddf",
          500: "#17c8cc",
          600: "#09a1a6",
        },
      },
      boxShadow: {
        glow: "0 0 24px rgba(14, 139, 250, 0.25)",
        "glow-cyan": "0 0 24px rgba(23, 200, 204, 0.2)",
        card: "0 1px 2px rgba(7, 11, 22, 0.06), 0 8px 24px rgba(7, 11, 22, 0.08)",
      },
    },
  },
  plugins: [],
};
