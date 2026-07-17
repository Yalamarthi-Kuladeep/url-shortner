import { UserPlus } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { getApiErrorMessage } from '../utils/apiError.js';

export default function Register() {
  const { register: registerAccount, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const submit = async (values) => {
    try {
      setLoading(true);
      await registerAccount(values);
      navigate('/dashboard');
    } catch (error) {
      toast.error(getApiErrorMessage(error, 'Registration failed'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md">
      <form className="panel space-y-4" onSubmit={handleSubmit(submit)}>
        <h1 className="text-2xl font-bold">Create Account</h1>
        <div>
          <input className="input" placeholder="Name" {...register('name', { required: 'Name is required', minLength: 2 })} />
          {errors.name ? <p className="mt-1 text-sm text-red-600">Name must be at least 2 characters</p> : null}
        </div>
        <div>
          <input className="input" placeholder="Email" type="email" {...register('email', { required: 'Email is required' })} />
          {errors.email ? <p className="mt-1 text-sm text-red-600">{errors.email.message}</p> : null}
        </div>
        <div>
          <input className="input" placeholder="Password" type="password" {...register('password', { required: 'Password is required', minLength: 8 })} />
          {errors.password ? <p className="mt-1 text-sm text-red-600">Password must be at least 8 characters</p> : null}
        </div>
        <button className="btn-primary w-full" disabled={loading}>
          <UserPlus size={16} />
          {loading ? 'Creating...' : 'Register'}
        </button>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          Already registered?{' '}
          <Link className="font-semibold text-emerald-700 dark:text-emerald-400" to="/login">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
