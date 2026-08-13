/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,typescript,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        moss: {
          950: '#050806',
          900: '#0a0f0c',
          850: '#111915',
          800: '#18241f',
          700: '#23342d',
          600: '#324b41',
        },
        neon: {
          lime: '#00ff87',
          mint: '#22c55e',
          emerald: '#10b981',
          teal: '#14b8a6',
          cyan: '#06b6d4',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'moss-card': '0 20px 40px -15px rgba(0, 0, 0, 0.9), inset 0 1px 0 0 rgba(34, 197, 94, 0.15)',
        'neon-glow': '0 0 35px -5px rgba(0, 255, 135, 0.35)',
        'mint-glow': '0 0 35px -5px rgba(34, 197, 94, 0.35)',
        'cyan-glow': '0 0 35px -5px rgba(6, 182, 212, 0.35)',
      }
    },
  },
  plugins: [],
}
