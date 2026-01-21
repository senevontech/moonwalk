/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0a0a0a",
        secondary: "#121212",
        accent: "#e5e5e5",
        muted: "#9ca3af",
      },
    },
  },
  plugins: [],
};
