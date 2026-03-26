/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brique: {
          DEFAULT: '#8B3A2A',
          hover: '#A04535',
          light: '#C4634E',
        },
        or: {
          DEFAULT: '#C9A84C',
          hover: '#DDB95A',
        },
        creme: '#F5EFE6',
        bois: '#3D2314',
        blanc: '#FDFAF6',
        texte: {
          fonce: '#1E0F08',
          moyen: '#4A3728',
          clair: '#7A6860',
        },
      },
      fontFamily: {
        titre: ['"Cormorant Garamond"', 'serif'],
        corps: ['"DM Sans"', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease forwards',
        'fade-up': 'fadeUp 0.6s ease forwards',
        'bounce-slow': 'bounce 2s infinite',
        'pulse-dot': 'pulseDot 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseDot: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.3' },
        },
      },
    },
  },
  plugins: [],
}
