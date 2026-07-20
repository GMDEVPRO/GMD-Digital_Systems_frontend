/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Krona One"', 'sans-serif'],
        body: ['"Jost"', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      colors: {
        bg: {
          DEFAULT: '#E8E8E6',
          2: '#D4D7E3',
        },
        dark: {
          DEFAULT: '#2D2F3A',
          2: '#3A3D4A',
        },
        ink: '#1C1F2A',
        muted: '#6B6E7A',
        ac: {
          DEFAULT: '#5c2000',
          2: '#7a2a00',
          3: '#3d1500',
          bg: '#f5ece6',
        },
        teal: {
          DEFAULT: '#5DCAA5',
          bg: 'rgba(93,202,165,0.12)',
        },
        warn: {
          DEFAULT: '#EF9F27',
          bg: 'rgba(239,159,39,0.12)',
        },
        info: {
          DEFAULT: '#378ADD',
          bg: 'rgba(55,138,221,0.12)',
        },
        danger: {
          DEFAULT: '#E24B4A',
          bg: 'rgba(226,75,74,0.12)',
        },
        success: {
          DEFAULT: '#639922',
          bg: 'rgba(99,153,34,0.12)',
        },
      },
      borderColor: {
        DEFAULT: 'rgba(28,31,42,0.1)',
      },
      boxShadow: {
        nav: '0 2px 20px rgba(0,0,0,0.06)',
        card: '0 8px 32px rgba(0,0,0,0.10)',
        modal: '0 24px 60px rgba(0,0,0,0.18)',
      },
      transitionTimingFunction: {
        ease: 'cubic-bezier(0.4,0,0.2,1)',
      },
    },
  },
  plugins: [],
}
