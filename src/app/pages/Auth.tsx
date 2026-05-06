import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { GraduationCap, Users } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function Auth() {
  const [role, setRole] = useState<'student' | 'faculty'>('student');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (role === 'student') {
      navigate('/student');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden"
      >
        <div className="bg-primary-blue p-8 text-center text-white">
          <div className="mx-auto w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-lg">
            <span className="text-primary-blue font-bold text-2xl tracking-tighter">A</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Attendance</h1>
          <p className="text-accent-gold mt-2 font-medium">Real-time Tracker</p>
        </div>

        <div className="p-8">
          <div className="flex bg-gray-100 p-1 rounded-lg mb-8">
            <button
              onClick={() => setRole('student')}
              className={cn(
                "flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all flex items-center justify-center gap-2",
                role === 'student' ? "bg-white text-primary-blue shadow-sm" : "text-gray-500 hover:text-gray-700"
              )}
            >
              <GraduationCap size={18} />
              Student
            </button>
            <button
              onClick={() => setRole('faculty')}
              className={cn(
                "flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all flex items-center justify-center gap-2",
                role === 'faculty' ? "bg-white text-primary-blue shadow-sm" : "text-gray-500 hover:text-gray-700"
              )}
            >
              <Users size={18} />
              Faculty
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {role === 'student' ? 'Student ID' : 'Faculty ID'}
              </label>
              <input
                type="text"
                placeholder={role === 'student' ? "e.g. 2023-0123" : "e.g. F-1029"}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors"
                required
              />
            </div>
            
            <button
              type="submit"
              className="w-full bg-primary-blue hover:bg-primary-blue-dark text-white font-semibold py-3 px-4 rounded-lg transition-colors focus:ring-4 focus:ring-primary-blue/20"
            >
              Secure Login
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
