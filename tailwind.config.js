/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#f3f8ec',
          100: '#e4f0d4',
          200: '#c9e1aa',
          300: '#a6cd76',
          400: '#86b84c',
          500: '#679c31',
          600: '#4f7d24',
          700: '#3e611f',
          800: '#334e1d',
          900: '#2b421b',
          950: '#14240a',
        },
        ink: '#111612',
      },
      maxWidth: { site: '1200px' },
    },
  },
  plugins: [],
}
