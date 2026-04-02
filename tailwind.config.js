/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3237DB',
          50: '#EEF0FF',
          100: '#DADCFD',
          200: '#B5B7FB',
          300: '#8C90F7',
          400: '#6369F2',
          500: '#3237DB',
          600: '#2B30C2',
          700: '#2429A6',
          800: '#1C2189',
          900: '#151A6F'
        },
        accent: '#151A6F',
        background: '#F6F8FF',
        surface: '#FFFFFF',
        border: '#E2E8F0',
        'text-main': '#0F172A',
        'text-muted': '#475569',
        success: '#2E7D32',
        warning: '#D97706',
        error: '#C62828',
        info: '#1D4ED8'
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'SFMono-Regular', 'monospace']
      },
      boxShadow: {
        glow: '0 18px 38px rgba(50, 55, 219, 0.18)'
      }
    }
  },
  plugins: []
};

