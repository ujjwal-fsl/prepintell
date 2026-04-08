/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        ui: ['DM Sans', 'sans-serif'],
      },
      colors: {
        surface: {
          50: '#f8f9fc',
          100: '#f1f3f9',
          200: '#e4e7ef',
          300: '#cdd2e0',
          400: '#9ca5be',
          500: '#6b7694',
          600: '#4d5874',
          700: '#384058',
          800: '#272e42',
          900: '#181e2e',
        },
        accent: {
          DEFAULT: '#6366f1',
          light: '#eef2ff',
          dark: '#4338ca',
        },
        success: {
          DEFAULT: '#10b981',
          light: '#ecfdf5',
        },
        warning: {
          DEFAULT: '#f59e0b',
          light: '#fffbeb',
        },
        danger: {
          DEFAULT: '#ef4444',
          light: '#fef2f2',
        }
      }
    },
  },
  plugins: [],
};
