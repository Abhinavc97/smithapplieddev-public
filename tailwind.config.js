/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {

      fontFamily: {
        'sans': ['"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
      },
      colors: {
        'brand-orange': {
          DEFAULT: '#F7941D',
          50: '#FDE8CE',
          100: '#FDDFBB',
          200: '#FBCC93',
          300: '#FAB96C',
          400: '#F8A744',
          500: '#F7941D',
          600: '#D47708',
          700: '#9E5906',
          800: '#683A04',
          900: '#321C02',
          950: '#170D01'
        },
        'brand-blue': {
          DEFAULT:'#0071BC',
          50: '#75C8FF',
          100: '#60C0FF',
          200: '#37AFFF',
          300: '#0F9FFF',
          400: '#008AE5',
          500: '#0071BC',
          600: '#004F84',
          700: '#002E4C',
          800: '#000C14',
          900: '#000000',
          950: '#000000'
        }
      }

    }
  },
  plugins: [],
};