/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        aotBlue: "#1D4ED8",
        aotBlueDark: "#0F172A",
        aotBlueCard: "#16213E",
        aotBlueBorder: "#22304A",
        aotRed: "#DC2626",
        aotRedDark: "#B91C1C",
        aotTextLight: "#E5E7EB",
        vspurple: "#7C3AED",
      },
      boxShadow: {
        premium: "0 10px 30px rgba(0,0,0,0.28)",
        soft: "0 8px 24px rgba(15, 23, 42, 0.10)",
      },
      borderRadius: {
        xl2: "18px",
      },
    },
  },
  plugins: [],
};