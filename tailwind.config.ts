import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        neo: {
          yellow: '#FFDF00',
          blue: '#4169E1',
          red: '#FF4500',
          pink: '#FF69B4',
          green: '#32CD32',
          purple: '#9370DB',
          bg: '#F4F4F0',
          black: '#111111',
          white: '#FFFFFF',
        }
      },
      boxShadow: {
        'neo': '4px 4px 0px 0px rgba(17,17,17,1)',
        'neo-hover': '8px 8px 0px 0px rgba(17,17,17,1)',
        'neo-sm': '2px 2px 0px 0px rgba(17,17,17,1)',
      },
      animation: {
        'slide-left': 'slideLeft 0.5s ease-out forwards',
        'slide-right': 'slideRight 0.5s ease-out forwards',
        'fade-up': 'fadeUp 0.5s ease-out forwards',
        'marquee': 'marquee 25s linear infinite',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'blink': 'blink 1.4s infinite both',
      },
      keyframes: {
        slideLeft: {
          '0%': { transform: 'translateX(-100px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideRight: {
          '0%': { transform: 'translateX(100px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        fadeUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        blink: {
          '0%': { opacity: '0.2' },
          '20%': { opacity: '1' },
          '100%': { opacity: '0.2' },
        }
      }
    },
  },
  plugins: [],
};
export default config;
