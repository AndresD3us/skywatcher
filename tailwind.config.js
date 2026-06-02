/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"DM Serif Display"', 'Georgia', 'serif'],
        sans: ['Outfit', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        sky: {
          950: '#020b18',
          900: '#041020',
          800: '#071828',
          700: '#0d2540',
          600: '#123358',
          500: '#1a4a7a',
          400: '#2563a8',
          300: '#3b82d4',
          200: '#7fb3e8',
          100: '#bfd9f5',
          50:  '#e8f3fc',
        },
        amber: {
          glow: '#f59e0b',
          soft: '#fbbf24',
          pale: '#fde68a',
        },
        glass: {
          white: 'rgba(255,255,255,0.06)',
          whiteHover: 'rgba(255,255,255,0.10)',
          border: 'rgba(255,255,255,0.08)',
          borderHover: 'rgba(255,255,255,0.16)',
        },
      },
      backgroundImage: {
        'night-sky': 'radial-gradient(ellipse at top, #071828 0%, #020b18 60%)',
        'dawn': 'linear-gradient(to bottom, #0f2744 0%, #1a3a5c 40%, #2d5a8c 100%)',
        'storm': 'radial-gradient(ellipse at top, #1a1a2e 0%, #0d0d1a 100%)',
        'glass-card': 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 100%)',
        'glass-shine': 'linear-gradient(135deg, rgba(255,255,255,0.12) 0%, transparent 50%)',
      },
      backdropBlur: {
        xs: '2px',
        '2xl': '40px',
        '3xl': '60px',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease forwards',
        'fade-up': 'fadeUp 0.5s ease forwards',
        'fade-down': 'fadeDown 0.4s ease forwards',
        'scale-in': 'scaleIn 0.3s ease forwards',
        'slide-right': 'slideRight 0.4s ease forwards',
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s infinite',
        'spin-slow': 'spin 8s linear infinite',
        'bounce-soft': 'bounceSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        bounceSoft: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
      },
      boxShadow: {
        'glass': '0 4px 24px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.08)',
        'glass-lg': '0 8px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.10)',
        'glow-blue': '0 0 30px rgba(59,130,212,0.3)',
        'glow-amber': '0 0 30px rgba(245,158,11,0.3)',
        'inner-glow': 'inset 0 1px 0 rgba(255,255,255,0.1)',
      },
    },
  },
  plugins: [],
}
