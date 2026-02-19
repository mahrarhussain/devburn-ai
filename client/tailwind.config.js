/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["\"Space Grotesk\"", "system-ui", "sans-serif"]
      },
      colors: {
        glass: "rgba(255, 255, 255, 0.18)"
      },
      boxShadow: {
        glass: "0 24px 60px -28px rgba(15, 23, 42, 0.7)"
      }
    }
  },
  plugins: []
}
