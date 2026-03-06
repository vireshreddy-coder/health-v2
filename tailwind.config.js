/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg:           '#07070C',
        card:         '#0D0D17',
        elevated:     '#13131F',
        accent:       '#B8FF00',
        'accent-dim': 'rgba(184,255,0,0.10)',
        warm:         '#FF5C35',
        'warm-dim':   'rgba(255,92,53,0.10)',
        blue:         '#4A9EFF',
        'blue-dim':   'rgba(74,158,255,0.10)',
        success:      '#00E87A',
        danger:       '#FF3B5C',
        muted:        '#5A5A6E',
        'border-subtle': 'rgba(255,255,255,0.06)',
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body:    ['DM Sans', 'sans-serif'],
      },
      animation: {
        'fade-in':  'fadeIn 0.35s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn:    { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp:   { from: { opacity: 0, transform: 'translateY(14px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        pulseSoft: { '0%,100%': { opacity: 1 }, '50%': { opacity: 0.6 } },
      },
    },
  },
  plugins: [],
}
