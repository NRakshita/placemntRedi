/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: 'hsl(245, 58%, 51%)',
          hover: 'hsl(245, 58%, 45%)',
          light: 'hsl(245, 58%, 95%)',
        },
        score: {
          low: 'hsl(0, 70%, 50%)',
          mid: 'hsl(45, 90%, 50%)',
          high: 'hsl(142, 70%, 45%)',
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
