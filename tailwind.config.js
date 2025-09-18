/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(220 15% 98%)',
        'accent': 'hsl(160 70% 45%)',
        'primary': 'hsl(220 70% 45%)',
        'success': 'hsl(140 70% 50%)',
        'surface': 'hsl(220 10% 100%)',
        'destructive': 'hsl(0 70% 50%)',
        'text-primary': 'hsl(220 15% 15%)',
        'text-secondary': 'hsl(220 10% 40%)',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        'xxl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220 10% 5% / 0.15)',
        'dialog': '0 16px 48px hsla(220 10% 5% / 0.2)',
      },
      animation: {
        'slide-up': 'slideUp 0.25s cubic-bezier(0.22,1,0.36,1)',
        'fade-in': 'fadeIn 0.15s cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}