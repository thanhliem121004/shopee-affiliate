/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#ee2b8c',
        secondary: '#ff8eb2',
        accent: '#ffbdad',
        'ash-rose': '#d4a3a3',
        champagne: '#f7e7ce',
        porcelain: '#f8f6f7',
        'background-light': '#f8f6f7',
        'background-dark': '#221019',
        gold: '#D4AF37',
        'gold-light': '#F4E4B0',
        'gold-dark': '#B8941F',
      },
      fontFamily: {
        display: ['Plus Jakarta Sans', 'sans-serif'],
        body: ['Plus Jakarta Sans', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '0.25rem',
        lg: '0.5rem',
        xl: '0.75rem',
        '2xl': '1rem',
        full: '9999px',
      },
    },
  },
  plugins: [],
}

