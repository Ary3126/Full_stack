import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Lock, Mail, User, ShieldAlert } from 'lucide-react';
import { useStore } from '../store';
import toast from 'react-hot-toast';

const LoginPage = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();
  const location = useLocation();
  
  const { login, register, userInfo, authLoading, authError } = useStore();

  const redirect = new URLSearchParams(location.search).get('redirect') || '/';

  useEffect(() => {
    if (userInfo) {
      if (userInfo.isAdmin && redirect === '/') {
        navigate('/admin');
      } else {
        navigate(redirect);
      }
    }
  }, [userInfo, redirect, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password || (isRegister && !name)) {
      toast.error('Please enter all required fields.');
      return;
    }

    try {
      if (isRegister) {
        await register(name, email, password);
        toast.success('Registration successful!');
      } else {
        await login(email, password);
        toast.success('Welcome back!');
      }
    } catch (error) {
      toast.error(error.message || 'Authentication failed.');
    }
  };

  return (
    <div className="container mx-auto px-4 py-20 flex justify-center items-center dark:bg-slate-900 transition-colors">
      <div className="w-full max-w-md bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-10 border border-gray-100 dark:border-slate-700 shadow-xl space-y-6">
        <div className="text-center">
          <div className="w-12 h-12 bg-pharmacy-green text-white rounded-2xl flex items-center justify-center font-bold text-2xl mx-auto mb-4">
            +
          </div>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
            {isRegister ? 'Create Account' : 'Welcome Back'}
          </h2>
          <p className="text-sm text-gray-400 mt-2">
            {isRegister ? 'Sign up to manage prescriptions and checkout fast.' : 'Sign in to access your dashboard.'}
          </p>
        </div>

        {authError && (
          <div className="bg-red-50 dark:bg-red-950/20 text-red-650 dark:text-red-400 p-4 rounded-xl flex items-center gap-3 text-sm">
            <ShieldAlert size={18} />
            <span>{authError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Full Name</label>
              <div className="relative">
                <input 
                  type="text" 
                  required
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-pharmacy-green text-gray-800 dark:text-gray-200"
                />
                <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Email Address</label>
            <div className="relative">
              <input 
                type="email" 
                required
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-pharmacy-green text-gray-800 dark:text-gray-200"
              />
              <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Password</label>
            <div className="relative">
              <input 
                type="password" 
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-pharmacy-green text-gray-800 dark:text-gray-200"
              />
              <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={authLoading}
            className="w-full btn-primary py-3.5 font-bold shadow-lg shadow-emerald-500/20 active:scale-95 disabled:opacity-50 mt-6 cursor-pointer"
          >
            {authLoading ? 'Loading...' : isRegister ? 'Sign Up' : 'Sign In'}
          </button>
        </form>

        <div className="text-center text-sm pt-4">
          <span className="text-gray-400">
            {isRegister ? 'Already have an account? ' : "Don't have an account? "}
          </span>
          <button 
            onClick={() => setIsRegister(!isRegister)}
            className="text-pharmacy-green font-bold hover:underline"
          >
            {isRegister ? 'Sign In' : 'Sign Up'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
