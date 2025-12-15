/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#ece0d1',
        latte: '#dbc1ac',
        mocha: '#967259',
        espresso: '#634843',
        roast: '#38220f',
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'serif'],
      },
      boxShadow: {
        soft: '0 20px 60px rgba(56, 34, 15, 0.15)',
      },
    },
  },
  plugins: [],
}

