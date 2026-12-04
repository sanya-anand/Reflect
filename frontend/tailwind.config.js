/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0F1115',
        surface: '#171A21',
        surfaceHover: '#1F232C',
        text: '#F2EFE9',
        textMuted: '#9CA3AF',
        border: '#2A2F3A',
        primary: '#6366F1',
        primaryHover: '#4F46E5',
        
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
        serif: ['Fraunces', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
