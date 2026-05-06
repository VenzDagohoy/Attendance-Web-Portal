import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Clock, User, LogOut, CheckCircle2, AlertCircle, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router';

export function StudentPortal() {
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const navigate = useNavigate();

  const handleCheckIn = () => {
    setIsCheckedIn(true);
    // In a real app, this would trigger an API call
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans pt-[72px]">
      {/* Header */}
      <header className="fixed top-0 w-full bg-primary-blue text-white px-6 py-4 flex justify-between items-center shadow-md z-50">
        <div>
          <h1 className="text-xl font-bold tracking-tight">Attendance</h1>
          <p className="text-accent-gold text-xs font-medium">Juan Dela Cruz</p>
        </div>
        <button 
          onClick={() => navigate('/')}
          className="p-2 hover:bg-white/10 rounded-full transition-colors"
          aria-label="Logout"
        >
          <LogOut size={20} />
        </button>
      </header>

      <main className="flex-1 p-4 flex flex-col max-w-md mx-auto w-full">
        {/* Status Card */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-8"
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="inline-block px-2 py-1 bg-green-100 text-green-800 text-xs font-bold rounded-full mb-2">
                ACTIVE SESSION
              </span>
              <h2 className="text-xl font-bold text-gray-900">CS 301: Software Engineering</h2>
            </div>
          </div>
          
          <div className="space-y-3 text-sm text-gray-600">
            <div className="flex items-center gap-3">
              <User size={16} className="text-primary-blue" />
              <span>Prof. Maria Santos</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin size={16} className="text-primary-blue" />
              <span>Room 402, Main Building</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock size={16} className="text-primary-blue" />
              <span>10:00 AM - 11:30 AM</span>
            </div>
          </div>
        </motion.div>

        {/* Action Area */}
        <div className="flex-1 flex flex-col items-center justify-center py-8">
          <div className="relative">
            {!isCheckedIn && (
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0, 0.3]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute inset-0 bg-primary-blue rounded-full"
              />
            )}
            <button
              onClick={handleCheckIn}
              disabled={isCheckedIn}
              className={`relative w-48 h-48 rounded-full flex flex-col items-center justify-center text-white shadow-xl transition-all duration-300 ${
                isCheckedIn 
                  ? 'bg-green-500 scale-95' 
                  : 'bg-primary-blue hover:bg-primary-blue-dark active:scale-95'
              }`}
            >
              {isCheckedIn ? (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="flex flex-col items-center"
                >
                  <CheckCircle2 size={48} className="mb-2" />
                  <span className="font-bold text-lg">Checked In</span>
                  <span className="text-sm opacity-90">10:02 AM</span>
                </motion.div>
              ) : (
                <>
                  <span className="text-2xl font-bold mb-1 tracking-tight">JOIN</span>
                  <span className="text-xl font-bold">SESSION</span>
                </>
              )}
            </button>
          </div>
          <p className="text-center text-gray-500 mt-6 text-sm">
            {isCheckedIn ? 'You are present for this class.' : 'Tap to record your attendance instantly.'}
          </p>
        </div>

        {/* Recent Activity */}
        <div className="mt-auto">
          <h3 className="font-semibold text-gray-900 mb-4 px-1">Recent Activity</h3>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="divide-y divide-gray-50">
              <ActivityRow 
                course="IT 211: Database Mgmt" 
                date="Today, 8:00 AM" 
                status="present" 
              />
              <ActivityRow 
                course="GE 104: Math in Modern World" 
                date="Yesterday, 1:00 PM" 
                status="late" 
              />
              <ActivityRow 
                course="PE 102: Fitness" 
                date="Mon, 9:00 AM" 
                status="absent" 
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function ActivityRow({ course, date, status }: { course: string, date: string, status: 'present' | 'late' | 'absent' }) {
  const statusConfig = {
    present: { icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-100', label: 'Present' },
    late: { icon: AlertCircle, color: 'text-yellow-600', bg: 'bg-yellow-100', label: 'Late' },
    absent: { icon: XCircle, color: 'text-red-600', bg: 'bg-red-100', label: 'Absent' }
  };
  
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
      <div>
        <p className="font-medium text-gray-900 text-sm">{course}</p>
        <p className="text-xs text-gray-500 mt-1">{date}</p>
      </div>
      <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full ${config.bg} ${config.color}`}>
        <Icon size={14} />
        <span className="text-xs font-bold">{config.label}</span>
      </div>
    </div>
  );
}
