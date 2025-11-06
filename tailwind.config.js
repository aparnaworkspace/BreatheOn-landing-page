/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'breath-soft': {
          50: '#f8faf9',
          100: '#f0f5f3',
          200: '#dce8e3',
          300: '#bdd4ca',
          400: '#99b8ac',
          500: '#7a9c8d',
          600: '#5f7d72',
          700: '#4d6760',
          800: '#405450',
          900: '#374845',
        },
        lavender: {
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
        },
      },
      animation: {
        'breathe': 'breathe 6s ease-in-out infinite',
        'float': 'float 8s ease-in-out infinite',
        'fade-in': 'fadeIn 2s ease-in',
        'focus-in': 'focusIn 0.3s ease-out',
      },
      keyframes: {
        breathe: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.6' },
          '50%': { transform: 'scale(1.1)', opacity: '0.8' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        focusIn: {
          '0%': { transform: 'scale(0.98)', opacity: '0.8' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

