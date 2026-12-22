/** @type {import('tailwindcss').Config} */
export default {
  content: { relative: true, files: ['./index.html', './src/**/*.{ts,tsx}'] },
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#0C0C0C', 2: '#141414', 3: '#1C1C1C' },
        bone: '#F5F5F5',
        ash: '#A0A0A0',
        blood: { DEFAULT: '#E11D2E', light: '#FF4D5E', dark: '#8E0F1B' },
        sky: { accent: '#38BDF8' },
        comic: '#FACC15',
      },
      fontFamily: {
        display: ['Kanit', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      screens: { '3xl': '1920px' },
      keyframes: {
        gradient: { '0%,100%': { backgroundPosition: '0% 50%' }, '50%': { backgroundPosition: '100% 50%' } },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        blink: { '0%,49%': { opacity: '1' }, '50%,100%': { opacity: '0' } },
      },
      animation: {
        gradient: 'gradient 6s ease infinite',
        marquee: 'marquee 30s linear infinite',
        blink: 'blink 1s step-end infinite',
      },
    },
  },
  plugins: [],
}
