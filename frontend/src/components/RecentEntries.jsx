import React from 'react';
import { Link } from 'react-router-dom';
import { getEmotionData, ACCENT } from '../utils/emotions';
import { format } from 'date-fns';
import { ChevronRight, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

const RecentEntries = ({ entries }) => {
  if (!entries || entries.length === 0) {
    return (
      <div className="glass-card p-8 rounded-2xl text-center">
        <div className="w-16 h-16 mx-auto mb-4 bg-surface rounded-full flex items-center justify-center">
          <Calendar className="text-textMuted" size={32} />
        </div>
        <h3 className="text-lg font-medium text-text mb-2">No entries yet</h3>
        <p className="text-textMuted mb-6">Start tracking your emotions by writing your first journal entry.</p>
        <Link to="/write" className="btn-primary">Write Entry</Link>
      </div>
    );
  }

  return (
    <div className="glass-panel rounded-2xl overflow-hidden">
      <div className="p-6 border-b border-border flex justify-between items-center">
        <h3 className="text-lg font-bold text-text">Recent Reflections</h3>
        <Link to="/journals" className="text-sm text-primary hover:text-primaryHover font-medium flex items-center transition-colors">
          View All <ChevronRight size={16} className="ml-1" />
        </Link>
      </div>
      <div className="divide-y divide-border">
        {entries.map((entry, index) => {
          const emotion = getEmotionData(entry.emotion);
          return (
            <motion.div 
              key={entry.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                  to={`/journals/${entry.id}`}
                  className={`block p-6 border-l-2 ${ACCENT[entry.emotion?.toLowerCase()] || 'border-l-neutral'} hover:bg-surface/50 transition-colors`}
                >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-serif text-text font-semibold text-lg mb-1 truncate max-w-[200px] sm:max-w-md">
                      {entry.title}
                    </h4>
                    <p className="text-textMuted text-sm line-clamp-2">
                      {entry.content}
                    </p>
                  </div>
                  <div className="flex flex-col items-end space-y-2 ml-4">
                    <span className="text-xs text-textMuted whitespace-nowrap">
                      {format(new Date(entry.created_at), 'MMM d, yyyy')}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center space-x-1 ${emotion.bg} ${emotion.color} border ${emotion.border}`}>
                      <span>{emotion.emoji}</span>
                      <span>{emotion.label}</span>
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default RecentEntries;
