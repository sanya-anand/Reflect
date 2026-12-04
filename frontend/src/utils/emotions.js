// Standardized emotion metadata for the frontend
export const EMOTIONS = {
  joy: {
    label: 'Joy',
    emoji: '✨',
    color: 'text-joy',
    bg: 'bg-joy/10',
    border: 'border-joy/20',
    fill: '#10B981'
  },
  sadness: {
    label: 'Sadness',
    emoji: '🌧️',
    color: 'text-sadness',
    bg: 'bg-sadness/10',
    border: 'border-sadness/20',
    fill: '#3B82F6'
  },
  anger: {
    label: 'Anger',
    emoji: '🔥',
    color: 'text-anger',
    bg: 'bg-anger/10',
    border: 'border-anger/20',
    fill: '#EF4444'
  },
  fear: {
    label: 'Fear',
    emoji: '🌪️',
    color: 'text-fear',
    bg: 'bg-fear/10',
    border: 'border-fear/20',
    fill: '#8B5CF6'
  },
  disgust: {
    label: 'Disgust',
    emoji: '🤢',
    color: 'text-disgust',
    bg: 'bg-disgust/10',
    border: 'border-disgust/20',
    fill: '#F59E0B'
  },
  surprise: {
    label: 'Surprise',
    emoji: '⚡',
    color: 'text-surprise',
    bg: 'bg-surprise/10',
    border: 'border-surprise/20',
    fill: '#EC4899'
  },
  neutral: {
    label: 'Neutral',
    emoji: '☁️',
    color: 'text-neutral',
    bg: 'bg-neutral/10',
    border: 'border-neutral/20',
    fill: '#64748B'
  }
};

export const getEmotionData = (emotionKey) => {
  if (!emotionKey) return null;
  return EMOTIONS[emotionKey.toLowerCase()] || EMOTIONS.neutral;
};

export const ACCENT = {
  joy: 'border-l-joy',
  sadness: 'border-l-sadness',
  anger: 'border-l-anger',
  fear: 'border-l-fear',
  disgust: 'border-l-disgust',
  surprise: 'border-l-surprise',
  neutral: 'border-l-neutral',
};