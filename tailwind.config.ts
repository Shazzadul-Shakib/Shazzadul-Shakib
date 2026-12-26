import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Not in this Tailwind version's default scale.
      opacity: { 15: '0.15' },
      colors: {
        ink: '#070914',
        panel: '#0e1122',
        raised: '#181c33',
        line: 'rgb(150 160 255 / 0.15)',
        'line-strong': 'rgb(150 160 255 / 0.3)',
        fg: '#eef0ff',
        muted: '#9ea6c9',
        accent: '#9284ff',
        'accent-bright': '#bcb3ff',
        cyan: '#3fe0d0',
        danger: '#ff8ea0',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
