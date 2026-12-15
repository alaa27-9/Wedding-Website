/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        wine: '#895b6d',
        blush: '#fff1f7',
        ink: '#342c30',
        ivory: '#fffdf9',
        charcoal: '#343034',
        muted: '#777073',
        line: '#eee5e2',
        sage: '#a4b1a1',
        rose: { DEFAULT: '#c58f9e' },
      },
    },
  },
  plugins: [],
};
