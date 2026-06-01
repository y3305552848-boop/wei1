/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        parchment: {
          50:  '#FDFCF8',
          100: '#F8F1E8',
          200: '#F0E4D4',
          300: '#E4CFC0',
          400: '#D0B5A2',
        },
        rose: {
          50:  '#FDF5F2',
          100: '#F9E9E4',
          200: '#EDD4CB',
          300: '#D4A9A0',
          400: '#BB7D75',
          500: '#9D6560',
          600: '#7D4F4B',
        },
        slate: {
          warm: '#2C2520',
          mid:  '#6E6058',
          soft: '#A09088',
        },
        blue: {
          mist: '#B5C8D8',
          soft: '#D4E3EE',
        }
      },
      fontFamily: {
        display: ['"Cormorant Galatia"', 'Georgia', '"Times New Roman"', 'serif'],
        serif:   ['"Noto Serif SC"', '"Source Han Serif SC"', 'serif'],
      },
      letterSpacing: {
        widest2: '0.25em',
      },
      animation: {
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'spin-slow':  'spin 8s linear infinite',
        'pulse-soft': 'pulseSoft 2.5s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.7' },
          '50%':      { opacity: '1' },
        },
      },
      boxShadow: {
        card:  '0 2px 24px 0 rgba(160, 112, 106, 0.10)',
        hover: '0 8px 40px 0 rgba(160, 112, 106, 0.18)',
        modal: '0 20px 80px 0 rgba(44, 37, 32, 0.25)',
      },
    },
  },
  plugins: [],
}
