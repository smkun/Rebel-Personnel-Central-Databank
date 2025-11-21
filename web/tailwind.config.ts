import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        stone: {
          800: '#292524',
          900: '#1c1917',
        },
        yellow: {
          500: '#eab308',
        },
        red: {
          500: '#ef4444',
        },
      },
      fontFamily: {
        sans: ['"Exo 2"', 'sans-serif'],
        heading: ['Rajdhani', 'sans-serif'],
        mono: ['"Roboto Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
} satisfies Config
