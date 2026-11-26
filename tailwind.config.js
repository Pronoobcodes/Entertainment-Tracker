/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './templates/**/*.html',
    './main/templates/**/*.html',
    './users/templates/**/*.html',
    './**/*.py',
    './static/js/**/*.js',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0b0b1a',
        'indigo-deep': '#1a1440',
        'violet-glow': '#6d4aa8',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
