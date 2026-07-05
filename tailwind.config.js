export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: '#ffffff',
          muted: '#f8fafc',
          sunken: '#f1f5f9',
        },
        line: {
          DEFAULT: '#e2e8f0',
          strong: '#cbd5e1',
        },
        accent: {
          DEFAULT: '#0f766e',
          hover: '#115e59',
          soft: '#f0fdfa',
        },
      },
      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '1rem' }],
      },
      borderRadius: {
        md: '0.375rem',
      },
      boxShadow: {
        panel: '0 1px 2px rgba(15, 23, 42, 0.04)',
        pop: '0 12px 32px rgba(15, 23, 42, 0.18)',
      },
    },
  },
  plugins: [],
};
