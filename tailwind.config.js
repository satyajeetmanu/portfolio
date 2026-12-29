/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#10141c',
        accent: '#8be6c3',
        muted: '#adb8ca',
        line: '#2c3544',
      },
    },
  },
}
