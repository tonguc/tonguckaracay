import type { Config } from "tailwindcss";

const v = (name: string) => `rgb(var(--c-${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: 'class',
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Gri skala: sabit değerler (temadan etkilenmez). Marka = siyah + turuncu + gri, zemin beyaz (K-25).
        primary: {
          50: '#f8f8f7',
          100: '#f3f3f1',
          200: '#dededb',
          300: '#c7c7c4',
          400: '#a3a3a0',
          500: '#858582',
          600: '#666664',
          700: '#484846',
          800: '#2d2d2c',
          900: '#1b1b1a',
          950: '#0c0c0c',
        },
        // Accent - Warm orange (custom ramp, not stock Tailwind amber)
        accent: {
          50: '#fff5eb',
          100: '#ffe8d1',
          200: '#ffcfa1',
          300: '#ffb266',
          400: '#ff9433',
          500: '#ff7a00',
          600: '#d96200',
          700: '#b34500',
          800: '#8a3800',
          900: '#6b2d05',
          ink: v('accent-ink'), // turuncu yazı: zemine göre okunur ton
        },
        // Role göre renkler: değerleri app/globals.css (:root açık, .on-dark siyah alanlar)
        page: v('page'),
        band: v('band'),
        panel: v('panel'),
        line: v('line'),
        ink: { DEFAULT: v('ink'), soft: v('ink-soft'), body: v('ink-body'), muted: v('ink-muted') },
        surface: { paper: '#f4f4f2' },
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'slide-in-right': 'slideInRight 0.6s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'marquee': 'marquee 70s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(255, 148, 51, 0.1)' },
          '100%': { boxShadow: '0 0 40px rgba(255, 148, 51, 0.2)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
