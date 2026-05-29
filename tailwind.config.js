/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        en: ['"Plus Jakarta Sans"', 'sans-serif'],
        ar: ['"Cairo"', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      colors: {
        bg:    '#06060F',
        bg2:   '#0C0C1E',
        bg3:   '#08081A',
        ac:    '#8B5CF6',
        ac2:   '#A78BFA',
        pink:  '#EC4899',
        cyan:  '#06B6D4',
      },
      animation: {
        shimmer:  'shimmer 4s linear infinite',
        pulse2:   'pulse2 2s ease-in-out infinite',
        morph:    'morph 9s ease-in-out infinite',
        float:    'float 3.5s ease-in-out infinite',
        marquee:  'marquee 22s linear infinite',
        orbit:    'orbit 28s linear infinite',
        blink:    'blink 1s steps(1) infinite',
        fadein:   'fadein .5s ease forwards',
        popIn:    'popIn .5s cubic-bezier(.34,1.56,.64,1)',
      },
      keyframes: {
        shimmer:  { to: { backgroundPosition: '200% center' } },
        pulse2:   { '0%,100%': { opacity: '.6', transform: 'scale(1)' }, '50%': { opacity: '1', transform: 'scale(1.4)' } },
        morph:    { '0%,100%': { borderRadius: '38% 62% 55% 45%/45% 40% 60% 55%', transform: 'translateY(0)' }, '50%': { borderRadius: '55% 45% 40% 60%/60% 55% 45% 40%', transform: 'translateY(-14px)' } },
        float:    { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        marquee:  { to: { transform: 'translateX(-50%)' } },
        orbit:    { to: { transform: 'rotate(360deg)' } },
        blink:    { '50%': { opacity: '0' } },
        fadein:   { from: { opacity: '0', transform: 'translateY(24px)' }, to: { opacity: '1', transform: 'none' } },
        popIn:    { from: { transform: 'scale(0)' }, to: { transform: 'scale(1)' } },
      },
      backgroundSize: { '200': '200% auto' },
    },
  },
  plugins: [],
}
