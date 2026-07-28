/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FBF5E9',
          50: '#FFFDF9',
          100: '#FBF5E9',
          200: '#F5EBD6',
          300: '#EDDFC0',
        },
        ink: {
          DEFAULT: '#3B2A1E',
          soft: '#6B5744',
          faint: '#9C876F',
        },
        gold: {
          DEFAULT: '#C68A2E',
          light: '#E3B968',
          dark: '#9C6A1E',
        },
        berry: {
          DEFAULT: '#6E2439',
          light: '#8C3A50',
          dark: '#4E1526',
        },
        line: '#E7D9C2',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Manrope"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 8px rgba(59, 42, 30, 0.06)',
        card: '0 8px 24px -8px rgba(59, 42, 30, 0.18)',
        lift: '0 20px 40px -16px rgba(59, 42, 30, 0.28)',
        glass: '0 8px 32px rgba(59, 42, 30, 0.12)',
      },
      borderRadius: {
        xl2: '1.25rem',
        xl3: '1.75rem',
      },
      backgroundImage: {
        grain: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.6s ease-out both',
        shimmer: 'shimmer 1.6s linear infinite',
      },
    },
  },
  plugins: [],
}
