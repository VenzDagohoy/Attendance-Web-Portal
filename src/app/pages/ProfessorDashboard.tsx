import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Play, 
  Square,
  Search,
  MoreVertical,
  CheckCircle2,
  Clock,
  Radio,
  Users
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

// Mock Data structure for Supabase readiness
const INITIAL_STUDENTS = [
  { id: '2023-0001', name: 'Garcia, Maria Clara', timestamp: '10:01:23 AM', status: 'present' },
  { id: '2023-0045', name: 'Rizal, Jose', timestamp: '10:02:11 AM', status: 'present' },
  { id: '2023-0102', name: 'Bonifacio, Andres', timestamp: '10:05:44 AM', status: 'present' },
];

const MORE_STUDENTS = [
  { id: '2023-0211', name: 'Mabini, Apolinario', timestamp: '10:16:05 AM', status: 'late' },
  { id: '2023-0342', name: 'Luna, Antonio', timestamp: '10:18:22 AM', status: 'late' },
];

export function ProfessorDashboard() {
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [totalCapacity] = useState(40);
  
  // Simulate incoming real-time check-ins
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isSessionActive && students.length < INITIAL_STUDENTS.length + MORE_STUDENTS.length) {
      let counter = 0;
      interval = setInterval(() => {
        if (counter < MORE_STUDENTS.length) {
          setStudents(prev => [MORE_STUDENTS[counter], ...prev]);
          counter++;
        }
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isSessionActive, students.length]);

  const toggleSession = () => {
    if (!isSessionActive) {
      setStudents(INITIAL_STUDENTS); // Reset for demo
    }
    setIsSessionActive(!isSessionActive);
  };

  const presentCount = students.length;
  const attendanceData = [
    { name: 'Present/Late', value: presentCount },
    { name: 'Empty', value: totalCapacity - presentCount },
  ];
  const COLORS = ['#003366', '#f3f4f6'];

  return (
    <div className="flex-1 flex flex-col min-h-screen">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 md:px-6 py-4 flex flex-col md:flex-row md:justify-between md:items-center sticky top-16 lg:top-0 z-10 gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-gray-900">CS 301: Software Engineering</h2>
          <p className="text-sm text-gray-500 flex items-center gap-2 mt-1">
            <Clock size={14} /> 10:00 AM - 11:30 AM | Room 402
          </p>
        </div>
        
        <div className="flex flex-row items-center justify-between md:justify-end gap-6">
          <div className="flex items-center gap-3">
            <span className={`flex h-3 w-3 relative ${isSessionActive ? '' : 'hidden'}`}>
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            <span className="text-sm font-semibold text-gray-700 hidden sm:inline-block">
              {isSessionActive ? 'Engine Active' : 'Session Ready'}
            </span>
          </div>
          
          <button
            onClick={toggleSession}
            className={`flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg font-bold transition-all shadow-sm focus:ring-4 w-full md:w-auto ${
              isSessionActive 
                ? 'bg-red-50 text-red-600 hover:bg-red-100 focus:ring-red-100 border border-red-200'
                : 'bg-accent-gold text-primary-blue hover:bg-accent-gold-hover focus:ring-accent-gold/30'
            }`}
          >
            {isSessionActive ? <Square size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
            {isSessionActive ? 'Stop Engine' : 'Start Session'}
          </button>
        </div>
      </header>

      {/* Dashboard Content */}
      <div className="p-4 md:p-8 flex-1 grid grid-cols-1 xl:grid-cols-3 gap-6 md:gap-8 max-w-[1600px] w-full mx-auto">
        
        {/* Live Stream Table (Spans 2 columns) */}
        <div className="xl:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col h-[600px] xl:h-[calc(100vh-140px)]">
          <div className="p-4 md:p-5 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gray-50/50 rounded-t-xl">
            <div className="flex items-center gap-2">
              <Radio className={isSessionActive ? "text-red-500 animate-pulse" : "text-gray-400"} size={20} />
              <h3 className="text-lg font-bold text-gray-900">Live Check-In Stream</h3>
            </div>
            <div className="relative w-full sm:w-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                type="text" 
                placeholder="Search student..."
                className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary-blue focus:ring-1 focus:ring-primary-blue w-full sm:w-64 bg-white"
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead className="sticky top-0 bg-white shadow-sm z-10">
                <tr>
                  <th className="py-3 px-4 md:px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Student ID</th>
                  <th className="py-3 px-4 md:px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="py-3 px-4 md:px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Timestamp</th>
                  <th className="py-3 px-4 md:px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="py-3 px-4 md:px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {students.map((student, index) => (
                  <motion.tr 
                    key={student.id + index}
                    initial={{ opacity: 0, x: -10, backgroundColor: '#f8fafc' }}
                    animate={{ opacity: 1, x: 0, backgroundColor: '#ffffff' }}
                    transition={{ duration: 0.3 }}
                    className="hover:bg-gray-50 group transition-colors"
                  >
                    <td className="py-3 md:py-4 px-4 md:px-6 text-sm font-medium text-gray-900">{student.id}</td>
                    <td className="py-3 md:py-4 px-4 md:px-6 text-sm text-gray-700">{student.name}</td>
                    <td className="py-3 md:py-4 px-4 md:px-6 text-sm text-gray-500 font-mono">{student.timestamp}</td>
                    <td className="py-3 md:py-4 px-4 md:px-6">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${
                        student.status === 'present' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {student.status === 'present' ? <CheckCircle2 size={12} /> : <Clock size={12} />}
                        {student.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="py-3 md:py-4 px-4 md:px-6 text-right">
                      <button className="text-gray-400 hover:text-primary-blue p-1 opacity-0 group-hover:opacity-100 transition-all rounded hover:bg-gray-100">
                        <MoreVertical size={16} />
                      </button>
                    </td>
                  </motion.tr>
                ))}
                {students.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-16 text-center text-gray-500 bg-gray-50/30">
                      <div className="flex flex-col items-center justify-center gap-3">
                        <Radio size={32} className="text-gray-300" />
                        <p>No students have checked in yet. Start the session to begin tracking.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Stats Column */}
        <div className="flex flex-col gap-6 h-[600px] xl:h-[calc(100vh-140px)] overflow-y-auto">
          {/* Chart Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col items-center justify-center relative flex-1 min-h-[300px]">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4 self-start">Capacity vs. Attendance</h3>
            <div className="flex-1 w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={attendanceData}
                    cx="50%"
                    cy="50%"
                    innerRadius="70%"
                    outerRadius="90%"
                    startAngle={90}
                    endAngle={-270}
                    dataKey="value"
                    stroke="none"
                  >
                    {attendanceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              {/* Center Text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-5xl font-bold text-primary-blue tracking-tighter">{presentCount}</span>
                <span className="text-sm font-medium text-gray-500 mt-1">/ {totalCapacity}</span>
              </div>
            </div>
            <div className="flex justify-center gap-6 mt-6 w-full pt-4 border-t border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary-blue"></div>
                <span className="text-sm font-medium text-gray-600">Present</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gray-200"></div>
                <span className="text-sm font-medium text-gray-600">Pending</span>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-primary-blue rounded-xl shadow-md p-8 text-white relative overflow-hidden shrink-0">
            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-40 h-40 rounded-full bg-white/10 blur-2xl"></div>
            <div className="absolute bottom-0 right-0 p-4 opacity-10">
              <Users size={64} />
            </div>
            <h3 className="text-sm font-semibold text-accent-gold uppercase tracking-wider mb-3">Check-in Rate</h3>
            <div className="text-5xl font-bold text-white mb-2 tracking-tight">
              {Math.round((presentCount / totalCapacity) * 100)}%
            </div>
            <p className="text-sm text-white/80 font-medium">Of enrolled students are present</p>
          </div>
        </div>
        
      </div>
    </div>
  );
}
