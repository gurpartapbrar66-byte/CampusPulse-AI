/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary palette
        'cp-navy': '#080B14',
        'cp-navy-light': '#0D1224',
        'cp-navy-mid': '#111828',
        'cp-violet': '#7C3AED',
        'cp-violet-bright': '#8B5CF6',
        'cp-violet-glow': '#A78BFA',
        'cp-cyan': '#22D3EE',
        'cp-cyan-soft': '#67E8F9',
        'cp-blue': '#3B82F6',
        'cp-blue-soft': '#60A5FA',
        'cp-gold': '#F59E0B',
        'cp-gold-soft': '#FCD34D',
        'cp-green': '#10B981',
        'cp-green-soft': '#34D399',
        'cp-rose': '#F43F5E',
        // Glass
        'glass-border': 'rgba(139,92,246,0.2)',
        'glass-bg': 'rgba(13,18,36,0.6)',
      },
      fontFamily: {
        'body': ['Inter', 'system-ui', 'sans-serif'],
        'heading': ['Space Grotesk', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'radial-glow-violet': 'radial-gradient(ellipse at center, rgba(124,58,237,0.15) 0%, transparent 70%)',
        'radial-glow-cyan': 'radial-gradient(ellipse at center, rgba(34,211,238,0.1) 0%, transparent 70%)',
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E\")",
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
        'spin-slow': 'spin 20s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'breathe': 'breathe 4s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(124,58,237,0.4), 0 0 40px rgba(124,58,237,0.2)' },
          '50%': { boxShadow: '0 0 40px rgba(124,58,237,0.8), 0 0 80px rgba(124,58,237,0.4)' },
        },
        breathe: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.7' },
          '50%': { transform: 'scale(1.15)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backdropBlur: {
        'xs': '2px',
      },
      boxShadow: {
        'glow-violet': '0 0 30px rgba(124,58,237,0.3), 0 0 60px rgba(124,58,237,0.1)',
        'glow-cyan': '0 0 30px rgba(34,211,238,0.3), 0 0 60px rgba(34,211,238,0.1)',
        'glow-gold': '0 0 30px rgba(245,158,11,0.3)',
        'glow-green': '0 0 30px rgba(16,185,129,0.3)',
        'glass': '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)',
        'glass-hover': '0 16px 48px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)',
      },
    },
  },
  plugins: [],
}
