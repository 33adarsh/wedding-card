/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FFFDF5',
          100: '#FFF8E7',
          200: '#FFF1CC',
          300: '#FFE8A8',
        },
        gold: {
          100: '#FFF3D4',
          200: '#FFD97A',
          300: '#FFC93C',
          400: '#FFB800',
          500: '#D4A017',
          600: '#B8860B',
          700: '#8B6914',
          800: '#5C4509',
          900: '#3A2B04',
        },
        maroon: {
          100: '#FFE4E4',
          200: '#FFC0C0',
          300: '#FF8080',
          400: '#CC3333',
          500: '#8B0000',
          600: '#6B0000',
          700: '#4A0000',
          800: '#2D0000',
          900: '#1A0000',
        },
        saffron: {
          100: '#FFF3E0',
          200: '#FFE0B2',
          300: '#FFCC80',
          400: '#FFB74D',
          500: '#FF8C00',
          600: '#E65100',
        },
        royal: {
          50: '#F5F0FF',
          100: '#EDE0FF',
          200: '#D4B8FF',
          300: '#B388FF',
          400: '#8B5CF6',
          500: '#6C21A8',
          600: '#4A1080',
          700: '#2D0A57',
        },
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        vibes: ['"Great Vibes"', 'cursive'],
        cinzel: ['Cinzel', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4A017 0%, #FFD97A 50%, #D4A017 100%)',
        'maroon-gradient': 'linear-gradient(135deg, #8B0000 0%, #CC3333 50%, #8B0000 100%)',
        'royal-gradient': 'linear-gradient(180deg, #1A0000 0%, #3A0A0A 40%, #4A1000 100%)',
        'hero-gradient': 'linear-gradient(180deg, rgba(26,0,0,0.95) 0%, rgba(58,10,10,0.85) 50%, rgba(26,0,0,0.95) 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'fade-in': 'fadeIn 1.2s ease-out',
        'slide-up': 'slideUp 0.8s ease-out',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(60px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(212, 160, 23, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(212, 160, 23, 0.7)' },
        },
      },
      boxShadow: {
        'gold': '0 4px 30px rgba(212, 160, 23, 0.4)',
        'gold-lg': '0 8px 50px rgba(212, 160, 23, 0.5)',
        'maroon': '0 4px 30px rgba(139, 0, 0, 0.4)',
        'royal': '0 0 60px rgba(212, 160, 23, 0.15)',
      },
    },
  },
  plugins: [],
}
