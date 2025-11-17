import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        purple: {
          25: '#fdfdff',
          50: '#fcfaff',
          100: '#f8f2ff',
          200: '#f3e8fc',
          300: '#e5d5f4',
          400: '#b097d1',
          500: '#8d74ac',
          600: '#765d92',
          700: '#573e71',
          800: '#41295a',
          900: '#351d4d',
          950: '#1a0e3d',
        },
        gold: {
          25: '#fbf9f7',
          50: '#f7f4ef',
          100: '#eae5d7',
          200: '#d7cab1',
          300: '#b79e73',
          400: '#ad8e62',
          500: '#9e7d54',
          600: '#876547',
          700: '#6d4f3b',
          800: '#5d4336',
          900: '#513b32',
          950: '#2e1f1a',
        },
        gray: {
          0: '#ffffff',
          25: 'rgba(26, 26, 26, 0.02)',
          50: 'rgba(26, 26, 26, 0.05)',
          100: 'rgba(26, 26, 26, 0.1)',
          200: 'rgba(26, 26, 26, 0.2)',
          300: 'rgba(26, 26, 26, 0.3)',
          400: 'rgba(26, 26, 26, 0.4)',
          500: 'rgba(26, 26, 26, 0.5)',
          600: 'rgba(26, 26, 26, 0.6)',
          700: 'rgba(26, 26, 26, 0.7)',
          800: 'rgba(26, 26, 26, 0.8)',
          900: 'rgba(26, 26, 26, 0.9)',
          1000: '#1a1a1a',
        },
        red: {
          600: '#b21a32',
          700: '#9f1430',
        },
      },
      fontFamily: {
        sans: ['Noto Sans JP', 'sans-serif'],
      },
      fontSize: {
        'h1': ['31px', { lineHeight: '155%', fontWeight: '400' }],
        'h2': ['26px', { lineHeight: '155%', fontWeight: '500' }],
        'h3': ['22px', { lineHeight: '145%', fontWeight: '500' }],
        'h4': ['19px', { lineHeight: '170%', fontWeight: '500' }],
        'h5': ['16px', { lineHeight: '150%', fontWeight: '500' }],
        'body-pc': ['13px', { lineHeight: '185%', fontWeight: '400' }],
        'body-sp': ['15px', { lineHeight: '160%', fontWeight: '400' }],
        'button': ['14px', { lineHeight: '170%', fontWeight: '700' }],
        'label': ['14px', { lineHeight: '150%', fontWeight: '500', letterSpacing: '0.04em' }],
        'caption': ['12px', { lineHeight: '130%', fontWeight: '500' }],
      },
      boxShadow: {
        'dialog': '0px 4px 14px 0px rgba(0, 0, 0, 0.24)',
        'user-view': '0px 2px 8px 0px rgba(0, 0, 0, 0.06)',
      },
    },
  },
  plugins: [],
};

export default config;

