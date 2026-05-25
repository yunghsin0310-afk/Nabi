/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'nabi-blue': '#9cb1ce',
        'nabi-light': '#f0f4f8',
        'nabi-text': '#4a5568',
      }
    },
  },
  plugins: [],
}
