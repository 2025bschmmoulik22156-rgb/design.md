import themeTokens from './tailwind.theme.json' assert { type: 'json' };

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      ...themeTokens.theme.extend,
    },
  },
  plugins: [],
}
