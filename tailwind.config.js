/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef6ff', 100: '#d9ecff', 200: '#bcddff', 300: '#8ec6ff', 400: '#59a6ff',
          500: '#3385fc', 600: '#1c66f0', 700: '#1551dd', 800: '#1843b3', 900: '#1a3d8c', 950: '#142653',
        },
        accent: {
          50: '#ecfdff', 100: '#cff9fe', 200: '#a5f1fc', 300: '#67e3f8', 400: '#22ccee',
          500: '#06b0d6', 600: '#0890b4', 700: '#0e7292', 800: '#155f78', 900: '#164e66', 950: '#083344',
        },
        success: {
          50: '#edfcf3', 100: '#d3f9e0', 200: '#aaf0c6', 300: '#72e2a3', 400: '#3bcb7c',
          500: '#1db25f', 600: '#12904c', 700: '#107240', 800: '#125b35', 900: '#114b2e', 950: '#072a18',
        },
        warning: {
          50: '#fffbeb', 100: '#fef3c7', 200: '#fde58a', 300: '#fcd34d', 400: '#fbbf24',
          500: '#f59e0b', 600: '#d97706', 700: '#b45309', 800: '#92400e', 900: '#78350f', 950: '#451a03',
        },
        error: {
          50: '#fef2f2', 100: '#fee2e2', 200: '#fecaca', 300: '#fca5a5', 400: '#f87171',
          500: '#ef4444', 600: '#dc2626', 700: '#b91c1c', 800: '#991b1b', 900: '#7f1d1d', 950: '#450a0a',
        },
        neutral: {
          50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 300: '#cbd5e1', 400: '#94a3b8',
          500: '#64748b', 600: '#475569', 700: '#334155', 800: '#1e293b', 900: '#0f172a', 950: '#020617',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Sora"', 'system-ui', 'sans-serif'],
      },
      borderRadius: { '4xl': '2rem', '5xl': '2.5rem' },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(31, 38, 135, 0.18)',
        'glass-lg': '0 20px 60px 0 rgba(31, 38, 135, 0.28)',
        glow: '0 0 40px 0 rgba(51, 133, 252, 0.35)',
        'glow-accent': '0 0 40px 0 rgba(34, 204, 238, 0.35)',
      },
      keyframes: {
        'fade-up': { '0%': { opacity: '0', transform: 'translateY(30px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        'fade-in': { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        'float-slow': { '0%, 100%': { transform: 'translateY(0) rotate(0deg)' }, '50%': { transform: 'translateY(-20px) rotate(3deg)' } },
        'float-medium': { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
        'pulse-glow': { '0%, 100%': { boxShadow: '0 0 30px 0 rgba(51,133,252,0.3)' }, '50%': { boxShadow: '0 0 60px 10px rgba(51,133,252,0.5)' } },
        'spin-slow': { '0%': { transform: 'rotate(0deg)' }, '100%': { transform: 'rotate(360deg)' } },
        'spin-reverse': { '0%': { transform: 'rotate(0deg)' }, '100%': { transform: 'rotate(-360deg)' } },
        'scale-in': { '0%': { opacity: '0', transform: 'scale(0.95)' }, '100%': { opacity: '1', transform: 'scale(1)' } },
        'gradient-x': { '0%, 100%': { backgroundPosition: '0% 50%' }, '50%': { backgroundPosition: '100% 50%' } },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fade-in 0.8s ease forwards',
        'float-slow': 'float-slow 6s ease-in-out infinite',
        'float-medium': 'float-medium 4s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 4s ease-in-out infinite',
        'spin-slow': 'spin-slow 40s linear infinite',
        'spin-reverse': 'spin-reverse 30s linear infinite',
        'scale-in': 'scale-in 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'gradient-x': 'gradient-x 6s ease infinite',
      },
    },
  },
  plugins: [],
};
