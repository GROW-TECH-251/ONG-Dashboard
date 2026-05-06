/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        emerald: {
          50:  '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
        ong: {
          green:    '#1a6b3c',
          'green-light': '#22873f',
          'green-dark':  '#124d2b',
          gold:     '#d4a017',
          'gold-light': '#e8b520',
          'gold-dark':  '#b8860b',
          dark:     '#0f172a',
          text:     '#1a1a1a',
          muted:    '#6b7280',
          bg:       '#f8faf9',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body:    ['DM Sans', 'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'count-up':   'countUp 2s ease-out forwards',
        'fade-up':    'fadeUp 0.6s ease-out forwards',
        'fade-in':    'fadeIn 0.4s ease-out forwards',
        'slide-left': 'slideLeft 0.5s ease-out forwards',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
      },
      keyframes: {
        countUp: {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        slideLeft: {
          from: { opacity: '0', transform: 'translateX(24px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0.7' },
        },
      },
      backgroundImage: {
        'hero-gradient':    'linear-gradient(135deg, rgba(26,107,60,0.92) 0%, rgba(15,23,42,0.7) 100%)',
        'card-gradient':    'linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.85) 100%)',
        'section-gradient': 'linear-gradient(180deg, #f8faf9 0%, #ffffff 100%)',
      },
      boxShadow: {
        'card':  '0 4px 24px rgba(0,0,0,0.08)',
        'hover': '0 8px 40px rgba(0,0,0,0.15)',
        'ong':   '0 4px 24px rgba(26,107,60,0.2)',
      },
    },
  },
  plugins: [],
}
