import { useQuery } from '@tanstack/react-query';
import api from '../api/axios';
import { useAuth } from '../contexts/AuthContext';
import StatCard from '../components/StatCard';
import RecentEntries from '../components/RecentEntries';
import { BookOpen, Flame, Activity } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();

  const { data: analytics, isLoading: analyticsLoading } = useQuery({
    queryKey: ['analytics', 'stats'],
    queryFn: async () => {
      const res = await api.get('/api/analytics/stats');
      return res.data;
    }
  });

  const { data: journals, isLoading: journalsLoading } = useQuery({
    queryKey: ['journals', 'recent'],
    queryFn: async () => {
      const res = await api.get('/api/journals/');
      return res.data; // The backend currently returns all, we'll slice it
    }
  });

  const recentJournals = journals?.slice(0, 5) || [];

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="mb-8">
        <h1 className="font-serif text-3xl font-semibold text-text mb-2">
          Welcome back, {user?.username}
        </h1>
        <p className="text-textMuted text-lg">
          Here's a look at your emotional journey.
        </p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="Total Entries" 
          value={analyticsLoading ? '...' : analytics?.total_entries || 0}
          icon={BookOpen}
          colorClass="bg-primary/20 text-primary border border-primary/30"
          delay={0.1}
        />
        <StatCard 
          title="Current Streak" 
          value={analyticsLoading ? '...' : `${analytics?.current_streak || 0} Days`}
          icon={Flame}
          colorClass="bg-anger/20 text-anger border border-anger/30"
          delay={0.2}
        />
        <StatCard 
          title="Longest Streak" 
          value={analyticsLoading ? '...' : `${analytics?.longest_streak || 0} Days`}
          icon={Activity}
          colorClass="bg-joy/20 text-joy border border-joy/30"
          delay={0.3}
        />
      </div>

      {/* Recent Entries */}
      <div className="mt-8">
        {journalsLoading ? (
          <div className="animate-pulse glass-card h-64 rounded-2xl"></div>
        ) : (
          <RecentEntries entries={recentJournals} />
        )}
      </div>
    </div>
  );
};

export default Dashboard;
