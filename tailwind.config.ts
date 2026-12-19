import type { Config } from 'tailwindcss';

/**
 * Kestrel tokens. See DESIGN_SYSTEM.md for the reasoning behind each value.
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#07070B',
          900: '#0B0B10',
          850: '#101017',
          800: '#14141C',
          700: '#1B1B26',
          600: '#262635',
          500: '#35354A',
        },
        fg: {
          DEFAULT: '#F4F3FA',
          muted: '#A9A7BD',
          subtle: '#8785A0',
          faint: '#55536A',
        },
        violet: {
          200: '#D6CCFF',
          300: '#B3A1FF',
          400: '#9881FF',
          500: '#7C5CFF',
          600: '#6B4BF6',
          700: '#4F31C4',
        },
        cyan: {
          300: '#7FF3E8',
          400: '#2EE6D6',
          600: '#14B8AA',
        },
        amber: '#FFB84D',
        rose: '#FF6B8B',
        lime: '#9BE564',
        line: {
          DEFAULT: 'rgba(255,255,255,0.08)',
          strong: 'rgba(255,255,255,0.14)',
        },
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', '"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      fontSize: {
        display: ['clamp(2.75rem, 7.2vw, 5.5rem)', { lineHeight: '1', letterSpacing: '-0.04em', fontWeight: '600' }],
        h1: ['clamp(2.375rem, 5.4vw, 4rem)', { lineHeight: '1.04', letterSpacing: '-0.035em', fontWeight: '600' }],
        h2: ['clamp(1.875rem, 3.8vw, 2.875rem)', { lineHeight: '1.08', letterSpacing: '-0.03em', fontWeight: '600' }],
        h3: ['1.375rem', { lineHeight: '1.25', letterSpacing: '-0.015em', fontWeight: '600' }],
        lead: ['clamp(1.0625rem, 1.5vw, 1.25rem)', { lineHeight: '1.55', letterSpacing: '-0.005em' }],
        micro: ['0.6875rem', { lineHeight: '1.3', letterSpacing: '0.04em' }],
      },
      maxWidth: {
        narrow: '760px',
        content: '1180px',
        wide: '1320px',
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '14px',
        xl: '20px',
        '2xl': '28px',
      },
      boxShadow: {
        ring: '0 0 0 1px rgba(255,255,255,0.08)',
        card: 'inset 0 1px 0 rgba(255,255,255,0.06), 0 0 0 1px rgba(255,255,255,0.07), 0 24px 48px -24px rgba(0,0,0,0.7)',
        window:
          'inset 0 1px 0 rgba(255,255,255,0.1), 0 0 0 1px rgba(255,255,255,0.09), 0 40px 100px -30px rgba(0,0,0,0.9), 0 0 120px -20px rgba(124,92,255,0.25)',
        key: 'inset 0 1px 0 rgba(255,255,255,0.14), inset 0 -2px 0 rgba(0,0,0,0.5), 0 0 0 1px rgba(0,0,0,0.8), 0 3px 0 #050508, 0 6px 12px rgba(0,0,0,0.5)',
        'key-pressed': 'inset 0 1px 0 rgba(255,255,255,0.1), inset 0 -1px 0 rgba(0,0,0,0.5), 0 0 0 1px rgba(0,0,0,0.8), 0 1px 0 #050508',
        'glow-violet': '0 0 0 1px rgba(124,92,255,0.5), 0 0 32px -4px rgba(124,92,255,0.55)',
        'glow-cyan': '0 0 0 1px rgba(46,230,214,0.45), 0 0 32px -6px rgba(46,230,214,0.45)',
        button:
          'inset 0 1px 0 rgba(255,255,255,0.28), inset 0 -1px 0 rgba(0,0,0,0.25), 0 0 0 1px rgba(124,92,255,0.55), 0 10px 28px -10px rgba(124,92,255,0.8)',
      },
      backgroundImage: {
        brand: 'linear-gradient(120deg, #7C5CFF 0%, #5B8CFF 45%, #2EE6D6 100%)',
        'brand-text': 'linear-gradient(100deg, #C9BCFF 0%, #9881FF 35%, #2EE6D6 100%)',
        surface: 'linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.015))',
        hairline: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.16), transparent)',
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        blink: { '0%, 49%': { opacity: '1' }, '50%, 100%': { opacity: '0' } },
        float: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
        'pulse-glow': { '0%, 100%': { opacity: '0.55' }, '50%': { opacity: '1' } },
        'grid-pan': { from: { backgroundPosition: '0 0' }, to: { backgroundPosition: '0 56px' } },
        drift: {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '50%': { transform: 'translate3d(3%, -4%, 0) scale(1.08)' },
        },
        shimmer: { from: { backgroundPosition: '200% 0' }, to: { backgroundPosition: '-200% 0' } },
        orbit: { from: { transform: 'rotate(0deg)' }, to: { transform: 'rotate(360deg)' } },
        'orbit-reverse': { from: { transform: 'rotate(360deg)' }, to: { transform: 'rotate(0deg)' } },
      },
      animation: {
        marquee: 'marquee var(--marquee-duration, 40s) linear infinite',
        blink: 'blink 1.1s steps(1) infinite',
        float: 'float 7s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'grid-pan': 'grid-pan 6s linear infinite',
        drift: 'drift 18s ease-in-out infinite',
        shimmer: 'shimmer 6s linear infinite',
        orbit: 'orbit var(--orbit-duration, 60s) linear infinite',
        'orbit-reverse': 'orbit-reverse var(--orbit-duration, 60s) linear infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
