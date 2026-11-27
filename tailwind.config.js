/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        luxe: {
          ivory: '#F8EDE6',
          ivoryDark: '#F0DFD5',
          blush: '#E9C9C9',
          blushLight: '#F7EBEB',
          gold: '#B99462',
          goldLight: '#D4B892',
          goldDark: '#8F6E40',
          burgundy: '#64151D',
          burgundyDark: '#4A0D14',
          burgundyLight: '#7E1B25',
          black: '#171414',
          charcoal: '#242020',
          white: '#FFFFFF',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Playfair Display', 'Georgia', 'serif'],
        display: ['"Playfair Display"', 'Cormorant Garamond', 'serif'],
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest: '.2em',
        luxury: '.28em',
      }
    },
  },
  plugins: [],
}
