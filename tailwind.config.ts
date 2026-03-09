import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fdf5f5',
          100: '#fae6e6',
          200: '#f4d1d1',
          300: '#e9b3b3',
          400: '#d87c7c',
          500: '#c85a5a',
          600: '#a83838',
          700: '#8b2f2f',
          800: '#6b1d1d',
          900: '#4a0e0e',
        },
        accent: {
          50: '#fefdf5',
          100: '#fffbe3',
          200: '#fff7cc',
          300: '#fff3b3',
          400: '#ffe680',
          500: '#ffd700',
          600: '#e6b800',
          700: '#cc9900',
          800: '#997700',
          900: '#665500',
        },
        neutral: {
          50: '#faf9f7',
          100: '#efefed',
          200: '#e5e3e0',
          300: '#d8d5d0',
          400: '#c9c5be',
          500: '#b8b4ac',
          600: '#9d9893',
          700: '#7a7671',
          800: '#5a5650',
          900: '#3a3530',
        },
      },
      fontFamily: {
        sans: ['var(--font-poppins)'],
        serif: ['var(--font-playfair)'],
      },
      spacing: {
        128: '32rem',
        144: '36rem',
      },
      borderRadius: {
        lg: '1rem',
      },
      animation: {
        fadeIn: 'fadeIn 0.6s ease-in-out',
        slideUp: 'slideUp 0.6s ease-out',
        float: 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
