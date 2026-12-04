import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie
} from 'recharts';
import { getEmotionData } from '../utils/emotions';
import { motion } from 'framer-motion';

const EmotionTrendChart = ({ trends }) => {
  if (!trends || trends.length === 0) {
    return <div className="glass-card rounded-2xl p-10 text-center">
  <p className="font-serif text-lg text-text mb-1">Your emotional trend will appear here</p>
  <p className="text-sm text-textMuted">Write a few entries over several days to see how your mood changes.</p>
</div>;
  }

  // Format data for Recharts
  const data = trends.map(item => {
    const emotionInfo = getEmotionData(item.emotion);
    return {
      name: emotionInfo.label,
      count: item.count,
      color: emotionInfo.fill
    };
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card p-6 rounded-2xl h-80"
      >
        <h3 className="text-lg font-bold text-text mb-4">Emotion Frequency</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
            <XAxis dataKey="name" stroke="#94A3B8" tick={{ fill: '#94A3B8' }} />
            <YAxis stroke="#94A3B8" tick={{ fill: '#94A3B8' }} allowDecimals={false} />
            <Tooltip 
              cursor={{ fill: '#ffffff10' }}
              contentStyle={{ backgroundColor: '#1A2235', borderColor: '#334155', borderRadius: '12px' }}
              itemStyle={{ color: '#F8FAFC' }}
            />
            <Bar dataKey="count" radius={[4, 4, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-6 rounded-2xl h-80 flex flex-col"
      >
        <h3 className="text-lg font-bold text-text mb-4">Emotion Distribution</h3>
        <div className="flex-1 min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="count"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#1A2235', borderColor: '#334155', borderRadius: '12px' }}
                itemStyle={{ color: '#F8FAFC' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
};

export default EmotionTrendChart;
