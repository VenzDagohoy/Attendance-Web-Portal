import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router';
import { LayoutDashboard, Users, FileBarChart, LogOut, Menu } from 'lucide-react';
import { useState } from 'react';

export function ProfessorLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans">
      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 z-30 flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setSidebarOpen(true)}
            className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Menu size={24} />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-primary-blue rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs leading-none">A</span>
            </div>
            <span className="font-bold text-gray-900 text-lg tracking-tight">Attendance</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-accent-gold/20 flex items-center justify-center text-accent-gold font-bold text-sm">
            MS
          </div>
        </div>
      </header>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-primary-blue text-white flex flex-col shadow-xl 
        transform transition-transform duration-300 ease-in-out lg:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 border-b border-white/10 mt-12 lg:mt-0">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-white rounded-md flex items-center justify-center shadow-sm">
              <span className="text-primary-blue font-bold text-xl leading-none">A</span>
            </div>
            <h1 className="text-lg font-bold tracking-tight">Attendance</h1>
          </div>
          <p className="text-accent-gold text-xs font-medium uppercase tracking-wider">Faculty Portal</p>
        </div>
        
        <nav className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
          <SidebarLink 
            icon={LayoutDashboard} 
            label="Dashboard" 
            path="/dashboard" 
            active={location.pathname === '/dashboard'} 
            onClick={() => { navigate('/dashboard'); setSidebarOpen(false); }}
          />
          <SidebarLink 
            icon={Users} 
            label="Class List" 
            path="/classes" 
            active={location.pathname.startsWith('/classes')} 
            onClick={() => { navigate('/classes'); setSidebarOpen(false); }}
          />
          <SidebarLink 
            icon={FileBarChart} 
            label="Reports" 
            path="/reports" 
            active={location.pathname.startsWith('/reports')} 
            onClick={() => { navigate('/reports'); setSidebarOpen(false); }}
          />
        </nav>

        <div className="p-4 border-t border-white/10 bg-primary-blue-dark/30">
          <div className="flex items-center gap-3 px-4 py-3 bg-white/5 rounded-lg mb-4 border border-white/5">
            <div className="w-10 h-10 rounded-full bg-accent-gold/20 flex items-center justify-center text-accent-gold font-bold">
              MS
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">Prof. Maria Santos</p>
              <p className="text-xs text-white/60 truncate">CS Department</p>
            </div>
          </div>
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-3 text-white/70 hover:text-red-300 px-4 py-2.5 rounded-lg hover:bg-white/5 transition-colors w-full group"
          >
            <LogOut size={18} className="group-hover:scale-110 transition-transform" />
            <span className="text-sm font-medium">Secure Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen w-full lg:ml-64 pt-16 lg:pt-0">
        <Outlet />
      </main>
    </div>
  );
}

function SidebarLink({ 
  icon: Icon, 
  label, 
  active = false,
  onClick
}: { 
  icon: any, 
  label: string, 
  active?: boolean,
  onClick: () => void
}) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
        active 
          ? 'bg-accent-gold/10 text-accent-gold font-semibold shadow-sm border border-accent-gold/20' 
          : 'text-white/70 hover:bg-white/5 hover:text-white'
      }`}
    >
      <Icon size={20} className={active ? "text-accent-gold" : ""} />
      <span>{label}</span>
    </button>
  );
}
