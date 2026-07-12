/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        odoo: {
          purple: '#714B67',
          light: '#efe8ec',
          dark: '#5a3b52',
        }
      }
    },
  },
  plugins: [],
}