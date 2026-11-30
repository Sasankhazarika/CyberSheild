/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#060B18', // deep dark navy
          800: '#0A1226', // card background
          700: '#101F42', // border/surface
          600: '#193066',
        },
        electric: {
          500: '#00E5FF', // electric cyan/blue
          600: '#00B4D8',
          700: '#0077B6',
          400: '#38BDF8',
          300: '#7DD3FC',
        },
        shield: {
          blue: '#1E40AF',
          gold: '#F59E0B',
          red: '#EF4444',
          green: '#10B981',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'glow-cyan': '0 0 20px -2px rgba(0, 229, 255, 0.25)',
        'glow-blue': '0 0 25px -3px rgba(30, 64, 175, 0.4)',
      }
    },
  },
  plugins: [],
}
