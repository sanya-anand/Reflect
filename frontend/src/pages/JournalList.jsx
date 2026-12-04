import { useQuery } from '@tanstack/react-query';
import api from '../api/axios';
import { Link } from 'react-router-dom';
import { getEmotionData, ACCENT } from '../utils/emotions'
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
          <h1 className="font-serif text-3xl font-semibold text-text mb-2 flex items-center">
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
                  <div className={`glass-card h-full p-6 rounded-2xl border-l-4 ${ACCENT[entry.emotion?.toLowerCase()] || 'border-l-neutral'} flex flex-col hover:-translate-y-0.5 transition-transform duration-300`}>
                    <div className="flex items-center justify-between mb-4">
                      <span className={`text-xs font-medium uppercase tracking-wide ${emotion.color}`}>
                        {emotion.label}
                      </span>
                      <span className="text-xs text-textMuted">
                        {format(new Date(entry.created_at), 'MMM d, yyyy')}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-text mb-2 line-clamp-1">{entry.title}</h3>
                    <p className="text-textMuted text-sm leading-relaxed line-clamp-3 flex-1">{entry.content}</p>
                    <p className="mt-4 pt-4 border-t border-white/5 text-xs text-textMuted">
                      {(entry.confidence * 100).toFixed(0)}% confidence
                    </p>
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
