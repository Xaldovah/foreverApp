/** @type {import('tailwindcss').Config} */
export default {
  content: [
    // This tells Tailwind to scan all React files in the src folder
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Define Playfair Display for the aesthetic serif font
        serif: ['"Playfair Display"', 'serif'], 
      },
    },
  },
  plugins: [],
}
