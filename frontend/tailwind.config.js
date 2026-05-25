/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50:  '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
        },
        ink: {
          900: '#0b1020',
          800: '#10172a',
          700: '#1e253c',
        },
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #6d28d9 0%, #4f46e5 50%, #2563eb 100%)',
        'brand-soft': 'linear-gradient(135deg, #ede9fe 0%, #e0e7ff 50%, #dbeafe 100%)',
        'grid-pattern': "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 39h40M39 0v40' stroke='%23ffffff' stroke-opacity='0.06' stroke-width='1' fill='none'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        'glow': '0 10px 40px -10px rgba(124, 58, 237, 0.45)',
        'card': '0 1px 2px rgba(16,24,40,0.04), 0 8px 24px -12px rgba(16,24,40,0.12)',
        'card-hover': '0 1px 2px rgba(16,24,40,0.04), 0 20px 40px -16px rgba(76,29,149,0.25)',
      },
      keyframes: {
        'fade-in':   { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        'slide-up':  { '0%': { opacity: 0, transform: 'translateY(16px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        'float':     { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        'blob':      { '0%,100%': { transform: 'translate(0,0) scale(1)' }, '33%': { transform: 'translate(30px,-20px) scale(1.05)' }, '66%': { transform: 'translate(-20px,20px) scale(0.95)' } },
        'shine':     { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
      animation: {
        'fade-in':  'fade-in 0.6s ease-out both',
        'slide-up': 'slide-up 0.6s ease-out both',
        'float':    'float 6s ease-in-out infinite',
        'blob':     'blob 14s ease-in-out infinite',
        'shine':    'shine 3s linear infinite',
      },
    },
  },
  plugins: [],
}
