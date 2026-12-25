/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#06152F', 800: '#0A1F42', 700: '#102A55' },
        gold: { DEFAULT: '#C49A35', dark: '#A87919', light: '#E3C46F' },
        forest: { DEFAULT: '#064C3B', 800: '#053D2F', 600: '#0A6450' },
        ivory: '#F8F7F2',
        ink: '#171717',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        spinSlow: { to: { transform: 'rotate(360deg)' } },
        shine: { '0%': { transform: 'translateX(-120%) skewX(-20deg)' }, '100%': { transform: 'translateX(320%) skewX(-20deg)' } },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        'spin-slow': 'spinSlow 40s linear infinite',
        'spin-slower': 'spinSlow 70s linear infinite',
        shine: 'shine 3.2s ease-in-out infinite',
      },
      boxShadow: {
        card: '0 10px 30px -12px rgba(6,21,47,.25)',
        gold: '0 12px 30px -10px rgba(196,154,53,.55)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg,#E3C46F 0%,#C49A35 45%,#A87919 100%)',
      },
    },
  },
  plugins: [],
};
