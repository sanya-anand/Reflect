import { useQuery } from '@tanstack/react-query';
import api from '../api/axios';
import { Link } from 'react-router-dom';
import { getEmotionData } from '../utils/emotions';
import { format } from 'date-fns';
import { BookHeart, Plus, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const JournalList = () => {
  const { data: journals, isLoading } = useQuery({
    queryKey: ['journals'],
    queryFn: async () => {
      const res = await api.get('/api/journals/');
      return res.data;
    }
  });

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-text mb-2 flex items-center">
            <BookHeart className="mr-3 text-primary" /> My Journals
          </h1>
          <p className="text-textMuted text-lg">
            Review your past reflections and emotional journey.
          </p>
        </div>
        <Link to="/write" className="btn-primary inline-flex items-center">
          <Plus size={20} className="mr-1" /> New Entry
        </Link>
      </header>

      {isLoading ? (
        <div className="flex justify-center p-20">
          <Loader2 className="animate-spin text-primary w-12 h-12" />
        </div>
      ) : journals?.length === 0 ? (
        <div className="glass-panel p-16 rounded-3xl text-center">
          <div className="w-24 h-24 mx-auto mb-6 bg-surface/50 rounded-full flex items-center justify-center border border-border">
            <BookHeart className="text-textMuted w-12 h-12" />
          </div>
          <h2 className="text-2xl font-bold text-text mb-3">No journals yet</h2>
          <p className="text-textMuted text-lg mb-8 max-w-md mx-auto">
            Your journal is empty. Start writing to track your thoughts and AI-analyzed emotions.
          </p>
          <Link to="/write" className="btn-primary text-lg px-8 py-3">
            Start Writing
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {journals?.map((entry, index) => {
            const emotion = getEmotionData(entry.emotion);
            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link to={`/journals/${entry.id}`} className="block h-full">
                  <div className="glass-card h-full p-6 rounded-2xl flex flex-col hover:-translate-y-1 transition-transform duration-300">
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-xs font-medium text-textMuted bg-surface px-3 py-1 rounded-full border border-border">
                        {format(new Date(entry.created_at), 'MMM d, yyyy h:mm a')}
                      </span>
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl shadow-lg border ${emotion.bg} ${emotion.color} ${emotion.border}`}>
                        {emotion.emoji}
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-text mb-2 line-clamp-1">{entry.title}</h3>
                    <p className="text-textMuted text-sm line-clamp-3 mb-6 flex-1">
                      {entry.content}
                    </p>
                    
                    <div className="mt-auto pt-4 border-t border-border flex items-center justify-between">
                      <span className={`text-sm font-semibold ${emotion.color}`}>
                        {emotion.label}
                      </span>
                      <span className="text-xs text-textMuted">
                        Conf: {(entry.confidence * 100).toFixed(0)}%
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default JournalList;
