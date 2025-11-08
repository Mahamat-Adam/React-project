/** @type {import('tailwindcss').Config} */
module.exports = {
  // Enable class-based dark mode so we can control theme with a class="dark" on <html>
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {}
  },
  plugins: []
}
