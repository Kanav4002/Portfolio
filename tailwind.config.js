/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ["./*.{html,js}"],
  theme: {
    extend: {
      colors: {
        charcoal: {
          50: '#f6f6f7',
          100: '#e1e1e3',
          200: '#cfcfd1',
          300: '#b0b0b3',
          400: '#909094',
          500: '#717175',
          600: '#48484a', // Text-secondary
          700: '#3a3a3c',
          800: '#2c2c2e', 
          900: '#1c1c1e', // Text-primary, Background-dark
          950: '#151516',
        },
        cream: {
          50: '#fdfbf7', // Background-light
          100: '#f7f4ea',
          200: '#ede6d1',
        },
        sand: {
          100: '#f3f0e6',
        },
        beige: {
          100: '#e8e4d9',
        },
        taupe: {
          50: '#f5f5f4',
          100: '#e5e5e0', 
          200: '#d1d1cd', // Selection
          300: '#b8b8b3',
          400: '#9e9e98',
          500: '#85857e',
          600: '#6b6b65',
          700: '#5e5e5b', // Accents
          800: '#454542',
          900: '#2b2b29',
        },
        stone: {
            50: '#fafaf9',
            100: '#f5f5f4',
            200: '#e7e5e4',
            300: '#d6d3d1',
            400: '#a8a29e',
            500: '#78716c',
            600: '#57534e',
            700: '#44403c',
            800: '#292524',
            900: '#1c1917',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        serif: ['"DM Serif Display"', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'subtle-pulse': 'subtlePulse 4s infinite ease-in-out',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        subtlePulse: {
            '0%, 100%': { opacity: '1' },
            '50%': { opacity: '0.8' },
        }
      }
    },
  },
  plugins: [],
}
