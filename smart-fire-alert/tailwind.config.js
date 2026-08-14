/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
    colors: {
  primary: {
    DEFAULT: '#2563EB', // Blue - primary brand color
    light: '#3B82F6',
    dark: '#1D4ED8',
  },
  status: {
    normal: '#22C55E',  // Green - normal / safe status
    alert: '#EF4444',   // Red - fire alert / critical
    warning: '#F59E0B', // Amber - warning state
  },
  surface: {
    DEFAULT: '#FFFFFF', // White cards
    muted: '#F8FAFC',   // Light grey app background
  },
  ink: {
    DEFAULT: '#1E293B', // Dark text
    muted: '#64748B',
  },
},
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(30, 41, 59, 0.08), 0 1px 2px -1px rgba(30, 41, 59, 0.06)',
        'card-hover': '0 4px 12px -2px rgba(30, 41, 59, 0.12)',
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.25rem',
      },
      animation: {
        'pulse-slow': 'pulse 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};
