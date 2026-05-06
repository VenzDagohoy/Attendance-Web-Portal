import React, { useState } from 'react';
import { Search, Eye, Filter } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Badge } from '../components/ui/badge';
import { useNavigate } from 'react-router';

// Mock data structured for future Supabase integration
const CLASSES_DATA = [
  { id: 'cs301', subject: 'CS 301: Software Engineering', schedule: 'MWF 10:00 AM - 11:30 AM', room: 'Room 402', status: 'active', students: 40 },
  { id: 'it211', subject: 'IT 211: Database Mgmt', schedule: 'TTh 8:00 AM - 9:30 AM', room: 'Lab 2', status: 'upcoming', students: 35 },
  { id: 'ge104', subject: 'GE 104: Math in Modern World', schedule: 'MWF 1:00 PM - 2:00 PM', room: 'Room 105', status: 'completed', students: 50 },
  { id: 'cs302', subject: 'CS 302: Operating Systems', schedule: 'TTh 1:00 PM - 2:30 PM', room: 'Lab 1', status: 'active', students: 38 },
];

export function ClassList() {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const filteredClasses = CLASSES_DATA.filter(cls => 
    cls.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cls.room.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex-1 flex flex-col min-h-screen p-4 md:p-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-primary-blue tracking-tight">Class List</h1>
          <p className="text-gray-500 text-sm mt-1">Manage and view attendance records for all assigned classes.</p>
        </div>
        
        <div className="flex w-full md:w-auto gap-3">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Search subjects or rooms..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary-blue focus:ring-1 focus:ring-primary-blue shadow-sm"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors shadow-sm">
            <Filter size={16} />
            <span className="hidden sm:inline">Filter</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex-1">
        <Table>
          <TableHeader>
            <tr>
              <TableHead>Subject Name</TableHead>
              <TableHead>Schedule</TableHead>
              <TableHead>Room</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </tr>
          </TableHeader>
          <TableBody>
            {filteredClasses.map((cls) => (
              <TableRow key={cls.id} className="group cursor-pointer hover:bg-gray-50 transition-colors">
                <TableCell>
                  <div className="font-semibold text-gray-900">{cls.subject}</div>
                  <div className="text-xs text-gray-500 mt-1">{cls.students} Enrolled Students</div>
                </TableCell>
                <TableCell>
                  <span className="text-gray-600 flex items-center gap-2">
                    {cls.schedule}
                  </span>
                </TableCell>
                <TableCell>
                  <span className="font-medium text-gray-700">{cls.room}</span>
                </TableCell>
                <TableCell>
                  {cls.status === 'active' && <Badge variant="success">Active Semester</Badge>}
                  {cls.status === 'upcoming' && <Badge variant="warning">Upcoming</Badge>}
                  {cls.status === 'completed' && <Badge variant="default">Completed</Badge>}
                </TableCell>
                <TableCell className="text-right">
                  <button 
                    onClick={() => navigate('/dashboard')}
                    className="inline-flex items-center justify-center gap-2 px-3 py-1.5 text-sm font-medium text-primary-blue bg-primary-blue/10 hover:bg-primary-blue hover:text-white rounded-md transition-all focus:ring-2 focus:ring-offset-1 focus:ring-primary-blue"
                  >
                    <Eye size={16} />
                    View Records
                  </button>
                </TableCell>
              </TableRow>
            ))}
            {filteredClasses.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="py-12 text-center text-gray-500">
                  No classes found matching your search criteria.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
