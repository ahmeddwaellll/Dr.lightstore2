/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        page: '#0b0d14',
        card: '#11141c',
        raised: '#1a1e28',
        line: 'rgba(238,240,245,0.08)',
        ink: '#eef0f5',
        soft: '#a3a9b8',
        muted: '#7a8296',
        accent: '#f2b53c',
        positive: '#4cc38a',
        negative: '#e5484d',
      },
      fontFamily: {
        sans: ['"Space Grotesk Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
