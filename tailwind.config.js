/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        noir: {
          DEFAULT: '#0B0A08',
          soft: '#14120F',
          card: '#1A1814',
          line: '#2A2620',
        },
        gold: {
          100: '#F9F0DC',
          200: '#F0DFB8',
          300: '#E4C98A',
          400: '#D4AF6A',
          500: '#C9A45C',
          600: '#A98544',
          700: '#8A6A34',
        },
        cream: '#F5EFE4',
        beige: '#E8DFD0',
        ink: '#3A342A',
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        body: ['Jost', 'sans-serif'],
        accent: ['Italiana', 'serif'],
      },
      letterSpacing: {
        widest2: '0.35em',
        wide2: '0.2em',
      },
      keyframes: {
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in-slow': { from: { opacity: '0' }, to: { opacity: '1' } },
        'letter-space-in': {
          from: { letterSpacing: '0.9em', opacity: '0' },
          to: { letterSpacing: '0.35em', opacity: '1' },
        },
        'gold-sweep': {
          '0%': { transform: 'translateX(-150%) skewX(-20deg)' },
          '100%': { transform: 'translateX(250%) skewX(-20deg)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-18px) rotate(1deg)' },
        },
        'spin-slow': { from: { transform: 'rotate(0deg)' }, to: { transform: 'rotate(360deg)' } },
        'particle-rise': {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '0' },
          '15%': { opacity: '0.9' },
          '100%': { transform: 'translateY(-120vh) scale(0.4)', opacity: '0' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.5', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.08)' },
        },
        'bottle-reveal': {
          '0%': { opacity: '0', transform: 'scale(0.5) rotate(-12deg)' },
          '60%': { opacity: '1', transform: 'scale(1.08) rotate(3deg)' },
          '100%': { opacity: '1', transform: 'scale(1) rotate(0deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'scale-line': {
          from: { transform: 'scaleX(0)' },
          to: { transform: 'scaleX(1)' },
        },
        'modal-in': {
          from: { opacity: '0', transform: 'translateY(40px) scale(0.96)' },
          to: { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'modal-backdrop': { from: { opacity: '0' }, to: { opacity: '1' } },
        'brand-mask': {
          from: { clipPath: 'inset(0 100% 0 0)' },
          to: { clipPath: 'inset(0 0 0 0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.8s ease both',
        'fade-in-slow': 'fade-in-slow 1.6s ease both',
        'fade-up': 'fade-up 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
        'letter-space-in': 'letter-space-in 2.4s cubic-bezier(0.22, 1, 0.36, 1) both',
        'gold-sweep': 'gold-sweep 3s ease-in-out infinite',
        'float-slow': 'float-slow 7s ease-in-out infinite',
        'spin-slow': 'spin-slow 14s linear infinite',
        'particle-rise': 'particle-rise linear infinite',
        'glow-pulse': 'glow-pulse 4s ease-in-out infinite',
        'bottle-reveal': 'bottle-reveal 1.4s cubic-bezier(0.22, 1, 0.36, 1) both',
        shimmer: 'shimmer 2.4s linear infinite',
        'scale-line': 'scale-line 1.2s cubic-bezier(0.22, 1, 0.36, 1) both',
        'modal-in': 'modal-in 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
        'modal-backdrop': 'modal-backdrop 0.4s ease both',
        'brand-mask': 'brand-mask 2.8s cubic-bezier(0.65, 0, 0.35, 1) both',
      },
    },
  },
  plugins: [],
};
