import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/axios';
import toast from 'react-hot-toast';
import { PenTool, Save, Loader2 } from 'lucide-react';
import { getEmotionData } from '../utils/emotions';
import { motion, AnimatePresence } from 'framer-motion';

const JournalEditor = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [result, setResult] = useState(null);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (newJournal) => {
      return api.post('/api/journals/', newJournal);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['journals'] });
      queryClient.invalidateQueries({ queryKey: ['analytics'] });
      setResult(data.data);
      toast.success('Journal saved! AI analyzed your emotion.');
      reset();
    },
    onError: (error) => {
      toast.error(error.response?.data?.detail || 'Failed to save journal');
    }
  });

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  const handleCreateNew = () => {
    setResult(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <header className="mb-8">
        <h1 className="font-serif text-3xl font-semibold text-text mb-2 flex items-center">
          <PenTool className="mr-3 text-primary" /> Write a Reflection
        </h1>
        <p className="text-textMuted text-lg">
          Express yourself freely. Our AI will analyze the underlying emotions.
        </p>
      </header>

      <AnimatePresence mode="wait">
        {!result ? (
          <motion.div 
            key="editor"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="glass-panel p-6 sm:p-8 rounded-3xl"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <input 
                  {...register('title', { required: 'A title is required' })}
                  className="w-full bg-transparent border-none font-serif text-2xl font-semi-bold text-text placeholder:text-textMuted/50 focus:outline-none focus:ring-0 px-0"
                  placeholder="Give your entry a title..."
                />
                {errors.title && <p className="text-anger text-sm mt-1">{errors.title.message}</p>}
              </div>
              
              <div className="h-px w-full bg-gradient-to-r from-border via-border/50 to-transparent my-4"></div>

              <div>
                <textarea 
                  {...register('content', { 
                    required: 'Content is required to analyze emotion',
                    minLength: { value: 10, message: 'Please write a bit more so the AI can understand.' }
                  })}
                  className="w-full bg-transparent border-none font-serif text-lg leading-relaxed text-text/90 placeholder:text-textMuted/50 focus:outline-none focus:ring-0 min-h-[300px] resize-none px-0 leading-relaxed"
                  placeholder="How are you feeling right now? What happened today?..."
                />
                {errors.content && <p className="text-anger text-sm mt-1">{errors.content.message}</p>}
              </div>

              <div className="flex justify-end pt-4 border-t border-border/50">
                <button 
                  type="submit" 
                  disabled={mutation.isPending}
                  className="btn-primary flex items-center shadow-primary/30 shadow-lg px-8 py-3 text-lg"
                >
                  {mutation.isPending ? (
                    <><Loader2 className="mr-2 animate-spin" size={20} /> Analyzing...</>
                  ) : (
                    <><Save className="mr-2" size={20} /> Save & Analyze</>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        ) : (
          <motion.div 
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-panel p-8 sm:p-12 rounded-3xl text-center"
          >
            <h2 className="text-2xl font-bold text-text mb-8">Reflection Saved</h2>
            
            <div className="mb-10">
              <p className="text-textMuted mb-4">The AI detected your primary emotion as:</p>
              
              {(() => {
                const emotion = getEmotionData(result.emotion);
                return (
                  <div className={`inline-flex flex-col items-center justify-center p-8 rounded-full ${emotion.bg} border-2 ${emotion.border} shadow-2xl`}>
                    <span className="text-6xl mb-4">{emotion.emoji}</span>
                    <span className={`text-2xl font-bold ${emotion.color}`}>{emotion.label}</span>
                  </div>
                );
              })()}
              
              <div className="mt-6 inline-block bg-surface px-4 py-2 rounded-full border border-border">
                <span className="text-textMuted text-sm">Confidence: </span>
                <span className="text-text font-bold ml-1">
                  {(result.confidence * 100).toFixed(1)}%
                </span>
              </div>
            </div>

            <div className="flex justify-center space-x-4">
              <button onClick={handleCreateNew} className="btn-secondary">
                Write Another
              </button>
              <button onClick={() => navigate('/journals')} className="btn-primary">
                View All Journals
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default JournalEditor;
