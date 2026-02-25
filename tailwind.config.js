
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Space Grotesk","sans-serif"] },
      colors: {
        primary: "#B9FF66",
        dark: "#191A23",
        grayText: "#6B7280"
      }
    }
  },
  plugins: [],
}
