/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        wine: '#895b6d',
        blush: '#fff1f7',
        ink: '#342c30',
      },
    },
  },
  plugins: [],
};
