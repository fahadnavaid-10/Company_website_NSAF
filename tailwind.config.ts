import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        fg: 'var(--fg)',
        muted: 'var(--muted)',
        surface: 'var(--surface)',
        'surface-blue': 'var(--surface-blue)',
        'surface-gold': 'var(--surface-gold)',
        borderc: 'var(--borderc)',
        navy: '#050B1A',
        'navy-2': '#0B1736',
        cobalt: '#1D4ED8',
        'cobalt-bright': '#2563EB',
        'cobalt-deep': '#1E40AF',
        sky: '#93C5FD',
        gold: '#FBBF24',
        'gold-hover': '#F59E0B',
        'gold-ink': 'var(--gold-ink)',
        'cobalt-ink': 'var(--cobalt-ink)',
        slateb: '#A5B8D9',
      },
      fontFamily: {
        display: ['var(--font-archivo)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-archivo)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-martian)', 'monospace'],
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
