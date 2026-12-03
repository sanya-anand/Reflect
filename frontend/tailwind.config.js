/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0B0F19',
        surface: '#1A2235',
        surfaceHover: '#252F48',
        primary: '#6366F1',
        primaryHover: '#4F46E5',
        text: '#F8FAFC',
        textMuted: '#94A3B8',
        border: '#334155',
        
        // Emotion colors
        joy: '#10B981',      // Emerald
        sadness: '#3B82F6',  // Blue
        anger: '#EF4444',    // Red
        fear: '#8B5CF6',     // Violet
        disgust: '#F59E0B',  // Amber
        surprise: '#EC4899', // Pink
        neutral: '#64748B',  // Slate
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
