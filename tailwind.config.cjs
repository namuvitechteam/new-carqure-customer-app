module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#5A2BE6',
          'primary-dark': '#4720B8',
          'primary-light': '#7B6BF0',
          navy: '#0D1626',
          accent: '#34D399',
          'accent-dark': '#0E9F6E',
          purple2: '#7B6BF0',
          tint: '#F3F0FE',
          'tint-2': '#EAE4FC',
          surface: '#F8F9FC',
          'surface-2': '#F1F3F8',
          ink: '#0D1626',
          'ink-soft': '#475069',
          'ink-mute': '#8A91A5'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif']
      },
      boxShadow: {
        card: '0 1px 2px rgba(13,22,38,0.04), 0 8px 24px rgba(13,22,38,0.06)',
        'card-hover': '0 2px 4px rgba(13,22,38,0.06), 0 16px 40px rgba(90,43,230,0.14)',
        cta: '0 8px 24px rgba(90,43,230,0.35)'
      },
      keyframes: {
        'wipe-in': {
          '0%': { 'clip-path': 'inset(0 100% 0 0)' },
          '100%': { 'clip-path': 'inset(0 0 0 0)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        }
      },
      animation: {
        'wipe-in': 'wipe-in 1.1s cubic-bezier(0.65, 0, 0.35, 1) forwards',
        float: 'float 5s ease-in-out infinite',
        marquee: 'marquee 40s linear infinite'
      }
    }
  },
  plugins: []
}
