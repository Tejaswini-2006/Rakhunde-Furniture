/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        maroon: {
          950: '#2E050A',
          900: '#4D0A14',
          800: '#5C0E18',
          700: '#721320',
        },
        crimson: {
          700: '#8B151B',
          600: '#A41D24',
          500: '#BE2B33',
        },
        gold: {
          600: '#A6750B',
          500: '#C89214',
          400: '#E0AC28',
          300: '#F2CA52',
          200: '#FAE29A',
          100: '#FDF3D1',
        },
        cream: {
          50: '#FFFDF7',
          100: '#FDF6E9',
          200: '#F6E9D0',
          300: '#EAD4B0',
        },
        ink: {
          900: '#2B1410',
          700: '#4F2F28',
          500: '#6E4C44',
        },
      },
      fontFamily: {
        mrDisplay: ['"Tiro Devanagari Marathi"', '"Noto Sans Devanagari"', 'serif'],
        mrBody: ['"Noto Sans Devanagari"', '"Poppins"', 'sans-serif'],
        enDisplay: ['"Playfair Display"', 'Georgia', 'serif'],
        enBody: ['"Poppins"', '"Noto Sans Devanagari"', 'sans-serif'],
      },
      boxShadow: {
        card: '0 8px 28px -12px rgba(77, 10, 20, 0.18)',
        goldGlow: '0 6px 24px -6px rgba(200, 146, 20, 0.45)',
        maroonLift: '0 14px 36px -14px rgba(77, 10, 20, 0.32)',
      },
    },
  },
  plugins: [],
};
