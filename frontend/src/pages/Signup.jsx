import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';
import { UserPlus } from 'lucide-react';
import { motion } from 'framer-motion';

const Signup = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting }, watch } = useForm();
  const { signup } = useAuth();
  const navigate = useNavigate();
  const password = watch("password");

  const onSubmit = async (data) => {
    try {
      await signup(data.username, data.email, data.password);
      toast.success('Account created successfully!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Failed to sign up');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel p-8 sm:p-10 rounded-2xl w-full"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-text mb-2">Create Account</h2>
        <p className="text-textMuted">Start your emotional journey today</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label className="label-text">Username</label>
          <input 
            {...register('username', { required: 'Username is required', minLength: 3 })}
            className="input-field" 
            placeholder="johndoe"
          />
          {errors.username && <p className="text-anger text-sm mt-1">{errors.username.message}</p>}
        </div>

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
            {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Min 6 chars' } })}
            className="input-field" 
            placeholder="••••••••"
          />
          {errors.password && <p className="text-anger text-sm mt-1">{errors.password.message}</p>}
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting}
          className="btn-primary w-full flex justify-center items-center py-3 text-lg mt-6"
        >
          {isSubmitting ? 'Creating...' : <><UserPlus className="mr-2" size={20} /> Sign Up</>}
        </button>
      </form>

      <div className="mt-8 text-center text-textMuted">
        Already have an account?{' '}
        <Link to="/login" className="text-primary hover:text-primaryHover font-medium transition-colors">
          Login
        </Link>
      </div>
    </motion.div>
  );
};

export default Signup;
