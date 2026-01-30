/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FFF8F0',
        pink: '#F4A7B9',
        brown: '#8B4513',
        lightbrown: '#D2691E',
        beige: '#F5F5DC',
      },
      fontFamily: {
        handwriting: ['"Dancing Script"', 'cursive'],
        sans: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}