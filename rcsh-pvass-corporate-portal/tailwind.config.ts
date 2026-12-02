import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#061224',
          900: '#0B1F3A',
          800: '#122E54',
          700: '#1B4173',
          600: '#265694',
        },
        graphite: {
          900: '#111827',
          800: '#1E293B',
          700: '#334155',
          600: '#475569',
          200: '#E2E8F0',
          100: '#F1F5F9',
          50: '#F8FAFC',
        },
        rescue: {
          700: '#C2410C',
          600: '#EA580C',
          500: '#F97316',
          100: '#FFEDD5',
          50: '#FFF7ED',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['var(--font-manrope)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        corporate: '0 10px 30px -5px rgba(11, 31, 58, 0.08)',
        'corporate-lg': '0 20px 45px -10px rgba(11, 31, 58, 0.14)',
      },
    },
  },
  plugins: [],
};

export default config;
