/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#FFF5F7',
          100: '#FADADD',
          200: '#FFC0CB',
          300: '#F8BBD0',
          400: '#F48FB1',
          500: '#EC407A',
          600: '#E91E63',
          700: '#C2185B',
        },
        rose: {
          gold: '#B76E79',
          glow: '#F7C8B0',
        },
        champagne: {
          100: '#F7E7CE',
          200: '#E8D4A0',
          300: '#D4AF6A',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        script: ['"Dancing Script"', 'cursive'],
        sans: ['"Poppins"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-rose': '0 0 40px rgba(233, 30, 99, 0.25)',
        'glow-soft': '0 20px 60px -15px rgba(248, 187, 208, 0.55)',
        'glass': '0 8px 32px rgba(248, 187, 208, 0.25)',
        'premium': '0 25px 70px -20px rgba(233, 30, 99, 0.35)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-22px) rotate(8deg)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0) translateX(0) rotate(0deg)' },
          '33%': { transform: 'translateY(-15px) translateX(10px) rotate(6deg)' },
          '66%': { transform: 'translateY(8px) translateX(-8px) rotate(-6deg)' },
        },
        sway: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.2', transform: 'scale(0.7)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(233,30,99,0.3)' },
          '50%': { boxShadow: '0 0 45px rgba(233,30,99,0.6)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        petalFall: {
          '0%': { transform: 'translateY(-10vh) translateX(0) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '0.9' },
          '90%': { opacity: '0.9' },
          '100%': { transform: 'translateY(110vh) translateX(120px) rotate(360deg)', opacity: '0' },
        },
        butterfly: {
          '0%': { transform: 'translate(0,0) rotate(0deg)' },
          '25%': { transform: 'translate(60px,-40px) rotate(15deg)' },
          '50%': { transform: 'translate(120px,20px) rotate(-10deg)' },
          '75%': { transform: 'translate(40px,80px) rotate(10deg)' },
          '100%': { transform: 'translate(0,0) rotate(0deg)' },
        },
        firefly: {
          '0%, 100%': { opacity: '0', transform: 'translate(0,0) scale(0.5)' },
          '50%': { opacity: '0.9', transform: 'translate(20px,-30px) scale(1)' },
        },
        ripple: {
          '0%': { transform: 'scale(0)', opacity: '0.6' },
          '100%': { transform: 'scale(4)', opacity: '0' },
        },
        auroraShift: {
          '0%, 100%': { transform: 'translateX(-5%) translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateX(5%) translateY(-3%) rotate(2deg)' },
        },
        breathe: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.9' },
          '50%': { transform: 'scale(1.06)', opacity: '1' },
        },
        spinSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        floatSlow: 'floatSlow 9s ease-in-out infinite',
        sway: 'sway 5s ease-in-out infinite',
        twinkle: 'twinkle 3s ease-in-out infinite',
        pulseGlow: 'pulseGlow 2.5s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
        gradientShift: 'gradientShift 12s ease infinite',
        ripple: 'ripple 0.8s ease-out',
        auroraShift: 'auroraShift 14s ease-in-out infinite',
        breathe: 'breathe 5s ease-in-out infinite',
        spinSlow: 'spinSlow 18s linear infinite',
      },
      backgroundImage: {
        'gradient-blush': 'linear-gradient(135deg, #FFF5F7 0%, #FADADD 50%, #FFC0CB 100%)',
        'gradient-rose-gold': 'linear-gradient(135deg, #FADADD 0%, #F8BBD0 50%, #B76E79 100%)',
      },
    },
  },
  plugins: [],
};
