import React, { useState } from 'react';
import { Download, Calendar, Users, Clock, AlertTriangle } from 'lucide-react';

export function Reports() {
  const [dateRange, setDateRange] = useState({
    start: '2023-10-01',
    end: '2023-10-31'
  });

  return (
    <div className="flex-1 flex flex-col min-h-screen p-4 md:p-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-primary-blue tracking-tight">Global Management & Reports</h1>
          <p className="text-gray-500 text-sm mt-1">Analytics and attendance summaries across all your classes.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg p-1 shadow-sm">
            <div className="relative">
              <Calendar className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
              <input 
                type="date" 
                value={dateRange.start}
                onChange={e => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                className="pl-8 pr-2 py-1.5 text-sm bg-transparent border-none focus:ring-0 text-gray-700"
              />
            </div>
            <span className="text-gray-300">-</span>
            <input 
              type="date" 
              value={dateRange.end}
              onChange={e => setDateRange(prev => ({ ...prev, end: e.target.value }))}
              className="px-2 py-1.5 text-sm bg-transparent border-none focus:ring-0 text-gray-700"
            />
          </div>
          
          <button className="flex flex-1 md:flex-none items-center justify-center gap-2 px-4 py-2 bg-primary-blue text-white rounded-lg text-sm font-semibold hover:bg-primary-blue-dark transition-colors shadow-sm focus:ring-4 focus:ring-primary-blue/20">
            <Download size={16} />
            Download PDF
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <SummaryCard 
          title="Total Present" 
          value="1,248" 
          subtitle="85% average attendance"
          icon={Users}
          color="bg-green-100 text-green-700"
          trend="+5.2% from last month"
          trendUp={true}
        />
        <SummaryCard 
          title="Total Late" 
          value="156" 
          subtitle="10% of total records"
          icon={Clock}
          color="bg-yellow-100 text-yellow-700"
          trend="-2.1% from last month"
          trendUp={true} // Lower is better here, so trend is technically "good"
        />
        <SummaryCard 
          title="Total Absent" 
          value="82" 
          subtitle="5% of total records"
          icon={AlertTriangle}
          color="bg-red-100 text-red-700"
          trend="+1.4% from last month"
          trendUp={false}
        />
      </div>

      {/* Placeholder for Detailed Chart/Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 flex-1 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4 border border-gray-100">
          <FileBarChartIcon className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2">Detailed Analytics Hub</h3>
        <p className="text-gray-500 max-w-md">
          Granular attendance charts mapping PostgreSQL data will appear here once connected to the Supabase backend.
        </p>
      </div>
    </div>
  );
}

function SummaryCard({ title, value, subtitle, icon: Icon, color, trend, trendUp }: any) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{title}</p>
          <h3 className="text-3xl font-bold text-gray-900 mt-1">{value}</h3>
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon size={24} />
        </div>
      </div>
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
        <span className="text-sm font-medium text-gray-600">{subtitle}</span>
        <span className={`text-xs font-bold ${trendUp ? 'text-green-600' : 'text-red-600'}`}>
          {trend}
        </span>
      </div>
    </div>
  );
}

function FileBarChartIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M8 18v-1" />
      <path d="M12 18v-6" />
      <path d="M16 18v-3" />
    </svg>
  );
}
