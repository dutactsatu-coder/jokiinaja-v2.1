/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: '#1e40af',
        secondary: '#f59e0b',
        accent: '#10b981',
        dark: '#1f2937',
        dim: '#374151',
        light: '#f9fafb',
      },
      animation: {
        'border-light': 'borderLight 4s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'gradient': 'gradient 3s ease infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        borderLight: {
          '0%, 100%': { 
            boxShadow: '0 0 5px 2px rgba(59, 130, 246, 0.5)',
            borderColor: 'rgba(59, 130, 246, 0.8)'
          },
          '50%': { 
            boxShadow: '0 0 15px 5px rgba(59, 130, 246, 0.8)',
            borderColor: 'rgba(96, 165, 250, 1)'
           },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
    },
  },
  plugins: [],
}