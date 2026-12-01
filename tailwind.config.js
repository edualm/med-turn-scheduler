/** @type {import('tailwindcss').Config} */
const fromVar = (name) => `rgb(var(${name}) / <alpha-value>)`;

module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      // Theme-aware colors, backed by CSS variables defined in src/style/index.css.
      colors: {
        primary: {
          500: fromVar('--color-primary-500'),
          600: fromVar('--color-primary-600'),
          700: fromVar('--color-primary-700'),
        },
        accent: {
          500: fromVar('--color-accent-500'),
          600: fromVar('--color-accent-600'),
        },
      },
    },
  },
  plugins: [],
}
