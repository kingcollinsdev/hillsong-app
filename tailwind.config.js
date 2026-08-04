/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#F7F1E3',
        paper: '#FFFFFF',
        ink: '#211C15',
        mist: '#8C8271',
        line: '#E2D7BE',
        green: {
          DEFAULT: '#234B36',
          2: '#2F6247',
          tint: '#E4EAE0',
        },
        red: {
          DEFAULT: '#A23A22',
          tint: '#F3E1D6',
        },
      },
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
      },
    },
  },
  plugins: [],
};
