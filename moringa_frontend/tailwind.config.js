/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // makes Tailwind scan all your React files
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F5F1E6",       // soft cream background
        earthyGreen: "#4B6B47", // muted green
        olive: "#7A8450",       // olive accent
        brown: "#8B5E3C",       // warm brown
      },
      fontFamily: {
        heading: ["Poppins", "sans-serif"],
        body: ["Open Sans", "sans-serif"],
      },
      animation: {
        fadeIn: "fadeIn 1s ease-in-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: 0, transform: "translateY(20px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
