export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { bg: '#0b0f14', panel: '#111823', line: '#1f2a3a', fg: '#d6e2f0', dim: '#7d8ea3', green: '#4ade80', amber: '#fbbf24', cyan: '#5eead4', pink: '#f472b6' },
      fontFamily: { mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'] },
    },
  },
  plugins: [],
};
