/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Redesign palette: misty light surfaces, near-black ink, one crimson accent
        mist: {
          DEFAULT: "#e7e7ea",
          50: "#f6f6f7",
          100: "#efeff1",
          200: "#e7e7ea",
          300: "#d9d9de",
        },
        ink: {
          DEFAULT: "#111114",
          muted: "#55565e",
          faint: "#8a8b93",
        },
        accent: {
          DEFAULT: "#b3202a",
          soft: "#d0473f",
          deep: "#2a0c0e",
        },
        backdrop: "#151a20",

        // Legacy palette, still used by sections not yet redesigned
        primary: "#0b0b0d",
        secondary: "#bbb9c7",
        tertiary: "#2c2e3a",
        "black-100": "#141619",
        "black-200": "#090325",
        "white-100": "#f3f3f3",
      },
      fontFamily: {
        sans: ['"Geist Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      spacing: {
        // Gap between the viewport edge and the rounded page frame (md and up)
        frame: "1rem",
      },
      borderRadius: {
        frame: "28px",
      },
      boxShadow: {
        card: "0px 35px 120px -15px #3b3a42",
        float: "0 24px 60px -20px rgba(17, 17, 20, 0.35)",
      },
      screens: {
        xs: "450px",
      },
    },
  },
  plugins: [],
};
