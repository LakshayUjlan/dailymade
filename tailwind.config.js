/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        cream:      '#F7F2EA',
        'warm-white': '#FDF9F3',
        clay:       '#C4694A',
        'clay-light': '#E08B6E',
        'clay-dark':  '#9A4D33',
        sand:       '#E8D9C0',
        'sand-dark':  '#C9B898',
        ink:        '#2A2118',
        'ink-mid':    '#4A3D30',
        'ink-soft':   '#7A6A58',
        moss:       '#5A7A52',
        gold:       '#C9962A',
      },
      fontFamily: {
        sans:  ["'DM Sans'", 'sans-serif'],
        serif: ["'Lora'", 'serif'],
      },
      borderRadius: {
        DEFAULT: '14px',
      },
    },
  },
  plugins: [],
}
