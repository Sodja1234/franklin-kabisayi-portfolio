/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
    "./node_modules/flowbite/**/*.js" // <--- 1. Ajoute cette ligne
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('flowbite/plugin') // <--- 2. Ajoute le plugin ici
  ],
}
