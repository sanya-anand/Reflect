import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';
import { LogIn } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await login(data.email, data.password);
      toast.success('Welcome back!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Failed to login');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel p-8 sm:p-10 rounded-2xl w-full"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-text mb-2">Welcome Back</h2>
        <p className="text-textMuted">Enter your details to access your journal</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label className="label-text">Email</label>
          <input 
            type="email"
            {...register('email', { 
              required: 'Email is required',
              pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' }
            })}
            className="input-field" 
            placeholder="john@example.com"
          />
          {errors.email && <p className="text-anger text-sm mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="label-text">Password</label>
          <input 
            type="password"
            {...register('password', { required: 'Password is required' })}
            className="input-field" 
            placeholder="••••••••"
          />
          {errors.password && <p className="text-anger text-sm mt-1">{errors.password.message}</p>}
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting}
          className="btn-primary w-full flex justify-center items-center py-3 text-lg mt-4"
        >
          {isSubmitting ? 'Logging in...' : <><LogIn className="mr-2" size={20} /> Login</>}
        </button>
      </form>

      <div className="mt-8 text-center text-textMuted">
        Don't have an account?{' '}
        <Link to="/signup" className="text-primary hover:text-primaryHover font-medium transition-colors">
          Sign up
        </Link>
      </div>
    </motion.div>
  );
};

export default Login;
