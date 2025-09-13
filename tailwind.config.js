/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f4f8',
          100: '#d9e2ec',
          500: '#0B2545',
          600: '#092039',
          700: '#071b2d',
          800: '#051621',
          900: '#031115'
        },
        secondary: {
          50: '#e6f3ff',
          100: '#b3d9ff',
          500: '#0A74DA',
          600: '#0866c2',
          700: '#0659aa',
          800: '#054b92',
          900: '#043e7a'
        },
        accent: {
          50: '#fef9e7',
          100: '#fdf0b3',
          500: '#F2C94C',
          600: '#e6b843',
          700: '#d9a73a',
          800: '#cc9631',
          900: '#bf8528'
        },
        background: '#F8FAFC',
        text: '#111827'
      },
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'body': ['Inter', 'sans-serif']
      },
      transitionDuration: {
        '180': '180ms',
        '260': '260ms'
      },
      gridTemplateColumns: {
        '12': 'repeat(12, minmax(0, 1fr))'
      }
    },
  },
  plugins: [],
}