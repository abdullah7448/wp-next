const config = {

  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        xs: "1070px",     // Custom small breakpoint
        "3xl": "1600px", // Extra-large breakpoint
      },
    },
  },

  plugins: ["@tailwindcss/postcss"],
};

export default config;
