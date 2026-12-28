/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: { 50: '#eff4fa', 100: '#dce6f2', 500: '#315e8b', 700: '#17365d', 800: '#102b4e', 900: '#0b1f3a' },
        orange: '#f4a261',
      },
      boxShadow: { card: '0 12px 35px rgba(11, 31, 58, 0.07)' },
    },
  },
  plugins: [],
};
