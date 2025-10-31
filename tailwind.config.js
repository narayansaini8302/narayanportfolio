/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class' ,
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        logo: ['Montserrat', 'sans-serif'], // custom font
      },
    },
  },
  plugins: [],
}