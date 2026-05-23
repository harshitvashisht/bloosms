import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        pink: {
          primary:  '#C2185B',
          dark:     '#880E4F',
          accent:   '#E91E8C',
          light:    '#FCE4EC',
          blush:    '#F8BBD0',
          border:   '#F0D6E0',
          muted:    '#D4537E',
        },
        wa: {
          DEFAULT: '#25D366',
          dark:    '#1DA851',
        },
      },
      fontFamily: {
        serif: ['"DM Serif Display"', 'Georgia', 'serif'],
        sans:  ['"DM Sans"', 'Arial', 'sans-serif'],
      },
      animation: {
        marquee:    'marquee 36s linear infinite',
        'spin-slow':'spin-slow 9s linear infinite',
        'slide-in': 'slide-in 0.6s ease forwards',
      },
      keyframes: {
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(360deg)' },
        },
        'slide-in': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
