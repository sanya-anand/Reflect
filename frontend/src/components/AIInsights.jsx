import React from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../api/axios';
import { Sparkles, Loader2, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const AIInsights = () => {
  const { data: insights, isLoading, refetch, isRefetching } = useQuery({
    queryKey: ['insights'],
    queryFn: async () => {
      const res = await api.get('/api/analytics/insights');
      return res.data;
    },
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
  });

  const handleGenerateInsight = async () => {
    try {
      await api.post('/api/analytics/insights/generate');
      toast.success('Generated fresh AI insights!');
      refetch();
    } catch (error) {
      toast.error('Failed to generate insights. Write more entries!');
    }
  };

  if (isLoading) {
    return (
      <div className="glass-panel p-8 rounded-2xl flex items-center justify-center min-h-[200px]">
        <Loader2 className="animate-spin text-primary w-8 h-8" />
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel p-8 rounded-3xl relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-fear to-surprise"></div>
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h3 className="text-2xl font-bold text-text flex items-center">
          <Sparkles className="text-primary mr-2" /> AI Psychological Insight
        </h3>
        <button 
          onClick={handleGenerateInsight}
          disabled={isRefetching}
          className="btn-secondary text-sm flex items-center py-1.5"
        >
          <RefreshCw size={16} className={`mr-2 ${isRefetching ? 'animate-spin' : ''}`} /> 
          Generate New
        </button>
      </div>

      {!insights || insights.length === 0 ? (
        <div className="text-textMuted text-center py-8">
          Not enough entries to generate meaningful insights yet. Keep journaling!
        </div>
      ) : (
        <div className="space-y-6">
          <div className="prose prose-invert max-w-none text-text/90 leading-relaxed text-lg">
            {insights.map((insight, idx) => (
              <p key={idx} className="mb-4">{insight.message}</p>
            ))}
          </div>
          <div className="text-xs text-textMuted font-medium pt-4 border-t border-border inline-block">
            Powered by Reflect AI
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default AIInsights;
