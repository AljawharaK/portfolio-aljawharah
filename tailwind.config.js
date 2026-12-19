/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        canvas: '#D4D4D4',
        ink: '#555555',
        aqua: '#66C9C1',
        mist: '#B3B3B3',
        lemon: '#E4F290',
        yellow: '#E4F290',
      },
    },
  },
  plugins: [],
};