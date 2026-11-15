/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,js}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace']
      },
      colors: {
        canvas: {
          outer: '#DFDDD9',
          shell: '#F7F6F3',
          card: '#EFECE7',
          inner: '#FFFFFF',
          stone: '#E8E5DF',
          muted: '#9CA3AF'
        },
        brand: {
          primary: '#4F46E5',
          secondary: '#6366F1',
          dark: '#1E1B4B',
          amber: '#F59E0B',
          emerald: '#10B981',
          rose: '#F43F5E'
        }
      },
      boxShadow: {
        'shell': '0 24px 60px -15px rgba(24, 24, 27, 0.12), 0 0 1px 1px rgba(255, 255, 255, 0.7) inset',
        'pill': '0 2px 8px -2px rgba(17, 24, 39, 0.06)',
        'card-hover': '0 14px 30px -8px rgba(79, 70, 229, 0.12)',
        'indigo-glow': '0 10px 25px -5px rgba(79, 70, 229, 0.4)'
      }
    }
  },
  plugins: []
};
