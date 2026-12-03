import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Brain, Sparkles, TrendingUp, ShieldCheck, ArrowRight } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="glass-card p-8 rounded-3xl"
  >
    <div className="w-14 h-14 bg-primary/20 rounded-2xl flex items-center justify-center mb-6">
      <Icon className="text-primary" size={28} />
    </div>
    <h3 className="text-xl font-bold text-text mb-3">{title}</h3>
    <p className="text-textMuted leading-relaxed">{description}</p>
  </motion.div>
);

const Landing = () => {
  return (
    <div className="min-h-screen bg-background overflow-hidden selection:bg-primary/30">
      {/* Navigation */}
      <nav className="absolute top-0 w-full z-50 px-6 py-6 flex justify-between items-center max-w-7xl mx-auto left-0 right-0">
        <div className="flex items-center space-x-2 text-primary">
          <Brain size={28} />
          <span className="text-2xl font-bold tracking-tight text-text">REFLECT</span>
        </div>
        <div className="space-x-4">
          <Link to="/login" className="text-text hover:text-primary transition-colors font-medium">Log in</Link>
          <Link to="/signup" className="btn-primary py-2 px-6">Get Started</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6">
        {/* Background Elements */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -z-10 mix-blend-screen"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-fear/20 rounded-full blur-[120px] -z-10 mix-blend-screen"></div>
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center space-x-2 bg-surface border border-border px-4 py-2 rounded-full mb-8">
              <Sparkles size={16} className="text-primary" />
              <span className="text-sm font-medium text-textMuted">Powered by DistilBERT AI</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-text via-text to-textMuted mb-6 tracking-tight leading-tight">
              Journaling, <br className="hidden md:block" />
              <span className="text-primary">supercharged by AI.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-textMuted max-w-2xl mx-auto mb-10 leading-relaxed">
              Reflect is an intelligent emotion-aware journaling platform. 
              Write your thoughts freely, and let our AI analyze your emotions, 
              find patterns, and provide psychological insights.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/signup" className="btn-primary text-lg px-8 py-4 flex items-center shadow-primary/25 shadow-2xl w-full sm:w-auto justify-center">
                Start your journey <ArrowRight className="ml-2" size={20} />
              </Link>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Features Section */}
      <section className="py-20 px-6 bg-surface/30 border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">Why use Reflect?</h2>
            <p className="text-textMuted text-lg">More than just a digital diary.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={Brain}
              title="Emotion Analysis"
              description="Our fine-tuned DistilBERT model accurately predicts 7 different emotions from your entries, helping you understand your subconscious feelings."
              delay={0.1}
            />
            <FeatureCard 
              icon={TrendingUp}
              title="Advanced Analytics"
              description="Visualize your emotional trends over time with beautiful charts. Track your streaks and see how your mood fluctuates."
              delay={0.2}
            />
            <FeatureCard 
              icon={ShieldCheck}
              title="Private & Secure"
              description="Your thoughts belong to you. Secure authentication and local exports mean your mental wellness journey is safe."
              delay={0.3}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
