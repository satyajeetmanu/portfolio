/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope Variable', 'sans-serif'],
      },
      colors: {
        ink: '#101114',
        paper: '#f4f3ef',
        accent: '#accbff',
        muted: '#adb1bb',
        line: '#303137',
      },
    },
  },
}
