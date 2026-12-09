/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
      },
      colors: {
        ink: '#171717',
        muted: '#737373',
        line: '#E5E5E5',
        surfaceHover: '#F5F5F5',
        completed: '#2E7D32',
      },
    },
  },
  plugins: [],
};
