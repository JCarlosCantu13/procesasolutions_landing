/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
      },
      colors: {
        'primary': '#1e3a8a',
        'secondary': '#0ea5e9',
        'accent': '#dc2626',
        'dark': '#1f2937',
        'light': '#f8fafc',
      },
    },
  },
  plugins: [],
}
