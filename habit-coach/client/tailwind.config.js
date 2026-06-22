/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAF9F6',
        surface: '#FFFFFF',
        ink: '#1C2321',
        ember: {
          DEFAULT: '#D9762D',
          light: '#F2A765',
          dark: '#B85F1F'
        },
        moss: {
          DEFAULT: '#4F7358',
          light: '#7C9E81',
          dark: '#3A5641'
        },
        line: '#DEDBD2',
        muted: '#8A8779'
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace']
      },
      borderRadius: {
        card: '14px'
      },
      boxShadow: {
        card: '0 1px 2px rgba(28, 35, 33, 0.04), 0 8px 24px rgba(28, 35, 33, 0.04)'
      }
    }
  },
  plugins: []
}
