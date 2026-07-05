/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#EFEFEF',
        card: '#FAFAFA',
        ink: '#232323',
        muted: '#8B8B8B',
        line: '#E3E3E3',
        accent: '#F7941D',
        accentdark: '#DE7F0D',
      },
      fontFamily: {
        display: ['"Archivo Variable"', 'sans-serif'],
        body: ['"Instrument Sans Variable"', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
      },
      boxShadow: {
        card: '0 24px 60px -24px rgba(0,0,0,0.14)',
        pill: '0 12px 32px -8px rgba(0,0,0,0.35)',
      },
      animation: {
        marquee: 'marquee 24s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
