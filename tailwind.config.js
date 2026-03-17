/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        swiggy: {
          DEFAULT: '#fc8019',
          50: '#fff3e8',
          100: '#ffe4cc',
          200: '#ffc89a',
          300: '#ffab66',
          400: '#ff8f3a',
          500: '#fc8019',
          600: '#f06e0a',
          700: '#c85506',
          800: '#9c4106',
          900: '#7c3408',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px rgba(17, 24, 39, 0.08)',
        softHover: '0 16px 45px rgba(17, 24, 39, 0.14)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 500ms ease-out both',
      },
    },
  },
  plugins: [],
};
