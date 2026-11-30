import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        burgundy: {
          50: '#FBF2F3',
          100: '#F7E5E6',
          200: '#EDC0C4',
          300: '#DF949B',
          400: '#BD4D59',
          500: '#9E2431',
          600: '#851D28', // Primary Brand Color
          700: '#6E161F',
          800: '#541017',
          900: '#3D0B10',
          950: '#26050A',
        },
        gold: {
          50: '#FCF8ED',
          100: '#F8EED6',
          200: '#EEDBA9',
          300: '#E3C67C',
          400: '#D8AD52', // Accent Gold
          500: '#C79738',
          600: '#A97C27',
          700: '#865F1D',
          800: '#644616',
          900: '#463110',
        },
        ivory: {
          50: '#FFFCF7',
          100: '#FFF8EC', // Warm Ivory Background
          200: '#FBF1DE',
          300: '#F4E5C7',
        },
        espresso: {
          600: '#705953',
          700: '#57433E',
          800: '#42322E',
          900: '#30221F', // Primary Typography
        },
        heritage: {
          green: '#486044',
          gold: '#D8AD52',
          red: '#851D28',
        },
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        cormorant: ['var(--font-cormorant)', 'Garamond', 'serif'],
        sans: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
        telugu: ['var(--font-telugu-serif)', 'Noto Serif Telugu', 'serif'],
        'telugu-sans': ['var(--font-telugu-sans)', 'Noto Sans Telugu', 'sans-serif'],
        montserrat: ['var(--font-montserrat)', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 10px 40px -10px rgba(133, 29, 40, 0.12), 0 2px 10px -2px rgba(48, 34, 31, 0.05)',
        'luxury-hover': '0 20px 50px -10px rgba(133, 29, 40, 0.22), 0 4px 20px -2px rgba(216, 173, 82, 0.2)',
        'gold-glow': '0 0 25px rgba(216, 173, 82, 0.35)',
      },
    },
  },
  plugins: [],
};

export default config;
