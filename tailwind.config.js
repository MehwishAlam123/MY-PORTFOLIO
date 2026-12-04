/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#09070e',
        surface: {
          DEFAULT: '#14101d',
          hover: '#1e172c',
          light: '#faf2ec',
          border: 'rgba(253, 224, 171, 0.16)',
        },
        primary: {
          DEFAULT: '#F59E0B', // metallic champagne gold
          hover: '#D97706',
          light: '#FDE68A',
        },
        secondary: {
          DEFAULT: '#EC4899', // rose quartz shimmer
          hover: '#DB2777',
          light: '#F9A8D4',
        },
        highlight: {
          DEFAULT: '#C4B5FD', // iridescent diamond lavender
          light: '#E0E7FF',
        },
        text: {
          DEFAULT: '#FFFDF9',
          muted: '#BEB6CC',
          subtle: '#8A809C',
          dark: '#09070E',
          darkMuted: '#524B5E',
        }
      },
      fontFamily: {
        display: ['Anton', 'Oswald', 'sans-serif'],
        condensed: ['Oswald', 'Anton', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Space Grotesk', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #FDE68A 0%, #F59E0B 30%, #EC4899 70%, #A855F7 100%)',
        'gradient-brand-subtle': 'linear-gradient(135deg, rgba(245, 158, 11, 0.16) 0%, rgba(236, 72, 153, 0.16) 55%, rgba(196, 181, 253, 0.16) 100%)',
        'gradient-glow': 'radial-gradient(circle, rgba(253, 230, 138, 0.22) 0%, rgba(236, 72, 153, 0.18) 45%, rgba(168, 85, 247, 0.10) 70%, transparent 80%)',
      },
      boxShadow: {
        'glass': '0 10px 40px 0 rgba(0, 0, 0, 0.55)',
        'glow-primary': '0 0 28px rgba(251, 191, 36, 0.35)',
        'glow-secondary': '0 0 28px rgba(236, 72, 153, 0.38)',
        'glow-brand': '0 0 40px rgba(251, 191, 36, 0.25), 0 0 24px rgba(236, 72, 153, 0.28), 0 0 14px rgba(196, 181, 253, 0.22)',
      },
      borderRadius: {
        'card': '18px',
      }
    },
  },
  plugins: [],
};
