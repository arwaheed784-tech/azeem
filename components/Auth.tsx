
import React, { useState } from 'react';

interface AuthProps {
  onLogin: () => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate authentication
    onLogin();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-white dark:bg-black relative overflow-hidden transition-colors duration-500">
      <div className="w-full max-w-md z-10 animate-in fade-in zoom-in-95 duration-500">
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-black dark:bg-white flex items-center justify-center font-bold text-3xl shadow-xl text-white dark:text-black">S</div>
            <span className="text-3xl font-bold font-outfit tracking-tight text-black dark:text-white">STAKE.AI</span>
          </div>
        </div>

        <div className="glass-panel p-8 rounded-3xl shadow-2xl">
          <div className="flex gap-4 mb-8 border-b border-gray-100 dark:border-gray-800 pb-4">
            <button 
              onClick={() => setIsLogin(true)}
              className={`text-sm font-bold uppercase tracking-wider transition-all ${isLogin ? 'text-black dark:text-white border-b-2 border-black dark:border-white pb-4 -mb-[18px]' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'}`}
            >
              Sign In
            </button>
            <button 
              onClick={() => setIsLogin(false)}
              className={`text-sm font-bold uppercase tracking-wider transition-all ${!isLogin ? 'text-black dark:text-white border-b-2 border-black dark:border-white pb-4 -mb-[18px]' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'}`}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase mb-2 ml-1">Email Address</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl py-3 px-4 text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white focus:ring-1 focus:ring-black dark:focus:ring-white transition-all placeholder:text-gray-400"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase mb-2 ml-1">Password</label>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl py-3 px-4 text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white focus:ring-1 focus:ring-black dark:focus:ring-white transition-all placeholder:text-gray-400"
              />
            </div>
            {!isLogin && (
              <div className="flex items-center gap-2 px-1">
                <input type="checkbox" required className="w-