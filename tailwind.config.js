/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "Kantumruy Pro", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Inter", "Kantumruy Pro", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
        khmer: ["Kantumruy Pro", "sans-serif"],
      },
    },
  },
  plugins: [],
}