import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FF6B00',
          50: '#FFF4E6',
          100: '#FFE8CC',
          200: '#FFD199',
          300: '#FFBA66',
          400: '#FFA333',
          500: '#FF6B00',
          600: '#CC5500',
          700: '#994000',
          800: '#662A00',
          900: '#331500',
        },
        secondary: {
          DEFAULT: '#2D3436',
          50: '#F5F6F6',
          100: '#E8EAEB',
          200: '#D1D5D6',
          300: '#B3BABD',
          400: '#7A8286',
          500: '#5A6266',
          600: '#2D3436',
          700: '#262B2C',
          800: '#1E2223',
          900: '#171A1B',
        },
        accent: {
          DEFAULT: '#00D9A5',
          50: '#E6FFF9',
          100: '#CCFFF3',
          200: '#99FFE6',
          300: '#66FFD9',
          400: '#33FFCC',
          500: '#00D9A5',
          600: '#00AE85',
          700: '#008264',
          800: '#005743',
          900: '#002B22',
        },
        background: '#F5F5F5',
        surface: '#FFFFFF',
        error: '#E74C3C',
        border: '#DFE6E9',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        '4.5': '1.125rem',
        '13': '3.25rem',
        '15': '3.75rem',
        '18': '4.5rem',
      },
      borderRadius: {
        'card': '8px',
        'button': '12px',
        'modal': '16px',
      },
      boxShadow: {
        'card': '0 2px 8px rgba(0,0,0,0.08)',
        'modal': '0 4px 16px rgba(0,0,0,0.12)',
        'button': '0 2px 4px rgba(255,107,0,0.2)',
      },
      animation: {
        'shimmer': 'shimmer 2s infinite',
        'fade-in': 'fadeIn 300ms ease-out',
        'slide-up': 'slideUp 300ms ease-out',
        'bounce-in': 'bounceIn 400ms ease-out',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '50%': { transform: 'scale(1.05)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

export default config