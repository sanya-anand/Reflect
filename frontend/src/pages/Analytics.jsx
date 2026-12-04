import React from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../api/axios';
import EmotionTrendChart from '../components/EmotionTrendChart';
import AIInsights from '../components/AIInsights';
import ExportData from '../components/ExportData';
import { PieChart, Loader2 } from 'lucide-react';

const Analytics = () => {
  const { data: analytics, isLoading } = useQuery({
    queryKey: ['analytics', 'emotions'],
    queryFn: async () => {
      const res = await api.get('/api/analytics/emotions');
      // res.data is a dictionary like { joy: 2, sadness: 1 }
      // The chart expects an array like [{ emotion: 'joy', count: 2 }, ...]
      const mappedTrends = Object.keys(res.data).map(key => ({
        emotion: key,
        count: res.data[key]
      }));
      return { emotion_trends: mappedTrends };
    }
  });

  return (
    <div className="space-y-8 animate-fade-in max-w-6xl mx-auto">
      <header className="mb-8">
        <h1 className="font-serif text-3xl font-semibold text-text mb-2 flex items-center">
          <PieChart className="mr-3 text-primary" size={32} /> Analytics & Insights
        </h1>
        <p className="text-textMuted text-lg">
          Understand your emotional patterns over time.
        </p>
      </header>

      {/* AI Insights Section */}
      <AIInsights />

      {/* Emotion Charts */}
      {isLoading ? (
        <div className="glass-panel h-80 rounded-3xl flex items-center justify-center">
          <Loader2 className="animate-spin text-primary w-10 h-10" />
        </div>
      ) : (
        <EmotionTrendChart trends={analytics?.emotion_trends || []} />
      )}

      {/* Export Data Section */}
      <div className="mt-12 pt-12 border-t border-border">
        <div className="max-w-2xl mx-auto">
          <ExportData />
        </div>
      </div>
    </div>
  );
};

export default Analytics;
