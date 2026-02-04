/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Noto Sans TC', 'Microsoft JhengHei', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: '#334B68',
        accent: '#B45309',
      },
      fontSize: {
        'fluid-lg': ['clamp(1rem, 2vw + 0.75rem, 1.25rem)', { lineHeight: '1.4' }],
        'fluid-xl': ['clamp(1.25rem, 3vw + 0.75rem, 1.5rem)', { lineHeight: '1.3' }],
        'fluid-2xl': ['clamp(1.5rem, 4vw + 1rem, 2.5rem)', { lineHeight: '1.2' }],
      },
    },
  },
  plugins: [],
}
