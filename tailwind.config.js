/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    screens: {
      xs: '400px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        'neo-bg': '#FFFDF5',
        'neo-secondary': '#FFD93D',
        'neo-accent': '#FF6B6B',
        'neo-muted': '#C4B5FD',
      },
      fontFamily: {
        space: ['"Space Grotesk"', 'sans-serif'],
      },
      boxShadow: {
        'neo-sm': '4px 4px 0 0 #000',
        neo: '8px 8px 0 0 #000',
        'neo-lg': '12px 12px 0 0 #000',
        'neo-xl': '16px 16px 0 0 #000',
        'neo-wh-sm': '4px 4px 0 0 #fff',
        'neo-wh': '8px 8px 0 0 #fff',
      },
    },
  },
  plugins: [],
};
