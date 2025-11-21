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
        heading: ['"Distant Galaxy"', 'Rajdhani', 'sans-serif'],
        mono: ['"Roboto Mono"', 'monospace'],
        symbols: ['"Distant Galaxy Symbols"', 'monospace'],
      },
    },
  },
  plugins: [],
} satisfies Config
