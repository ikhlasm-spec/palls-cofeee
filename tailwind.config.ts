import type { Config } from 'tailwindcss';
const config: Config = {
  darkMode: ['class'],
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: { extend: { colors: { border: 'hsl(var(--border))', background: 'hsl(var(--background))', foreground: 'hsl(var(--foreground))', primary: { DEFAULT: '#095D40', foreground: '#ffffff' }, muted: { DEFAULT: '#e8efea', foreground: '#64746b' } } } },
  plugins: [],
};
export default config;
