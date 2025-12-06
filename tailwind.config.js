/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',

    './src/**/*.{js,ts,jsx,tsx,mdx}',
    '!./src/components/Editor/**/*.{html,js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#185bb9',
      },
      fontFamily: {
        yekan: ['IRANYekanX', 'sans-serif'],
        sans: ['IRANYekanX', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
