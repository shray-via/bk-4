/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          950: '#0f1720',
          900: '#16212d',
          800: '#223244',
        },
        cream: {
          50: '#fffaf0',
          100: '#f6eddc',
          200: '#ead9b8',
        },
        ember: {
          400: '#ff8a5b',
          500: '#f46a3e',
          600: '#d9552d',
        },
        sage: {
          300: '#9bc3a7',
          400: '#7eae8d',
          500: '#5f8f70',
        },
        gold: {
          300: '#f4d58d',
          400: '#e9bf62',
          500: '#d8a63f',
        },
      },
      boxShadow: {
        glow: '0 20px 60px rgba(15, 23, 32, 0.35)',
      },
      backgroundImage: {
        'hero-radial': 'radial-gradient(circle at top, rgba(244,106,62,0.28), transparent 38%), radial-gradient(circle at 80% 20%, rgba(126,174,141,0.22), transparent 30%)',
      },
    },
  },
  plugins: [],
}
