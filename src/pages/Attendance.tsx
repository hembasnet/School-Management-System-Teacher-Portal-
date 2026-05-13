import React, { useState } from 'react';
import { Search, Filter, Check, X, Clock, Calendar as CalendarIcon, Download } from 'lucide-react';
import { mockStudents } from '../mockData';
import { cn } from '../lib/utils';

export default function Attendance() {
  const [students, setStudents] = useState(mockStudents);

  const updateAttendance = (studentId: string, status: 'present' | 'absent' | 'late') => {
    setStudents(prev => prev.map(s => s.id === studentId ? { ...s, attendance: status } : s));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Attendance Register</h2>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase tracking-widest mt-1">
            <CalendarIcon className="w-3.5 h-3.5" />
            <span>Mon, 11 May 2026</span>
            <span className="w-1 h-1 bg-slate-300 rounded-full" />
            <span>Grade 11-A</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 border border-slate-200 rounded-xl hover:bg-white bg-white shadow-sm transition-colors">
            <Filter className="w-4 h-4 text-slate-500" />
          </button>
          <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest text-slate-700 hover:bg-slate-50 shadow-sm transition-colors">
            <Download className="w-3.5 h-3.5" /> Export PDF
          </button>
          <button className="bg-primary text-white px-6 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-lg shadow-primary/20 hover:bg-primary-dark transition-colors">
            Submit Record
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-50 flex items-center justify-between gap-4 flex-wrap bg-slate-50/30">
          <div className="relative flex-1 min-w-[200px]">
            <input 
              type="text" 
              placeholder="Search students..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          </div>
          <div className="flex items-center gap-4 text-[9px] font-bold tracking-widest uppercase text-slate-400">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" /> Present: <span className="text-slate-800">{students.filter(s => s.attendance === 'present').length}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-500" /> Absent: <span className="text-slate-800">{students.filter(s => s.attendance === 'absent').length}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-500" /> Late: <span className="text-slate-800">{students.filter(s => s.attendance === 'late').length}</span>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Roll No</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Student</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <span className="text-xs font-black text-slate-300">#{student.rollNo}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center text-xs font-black uppercase shadow-inner">
                        {student.name.charAt(0)}
                      </div>
                      <span className="font-bold text-slate-800 text-sm tracking-tight">{student.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {!student.attendance ? (
                      <span className="text-[10px] font-bold text-slate-300 uppercase italic tracking-wider">Unmarked</span>
                    ) : (
                      <div className={cn(
                        "inline-flex items-center px-2 py-1 rounded-md text-[9px] font-black uppercase tracking-widest shadow-sm",
                        student.attendance === 'present' && "bg-emerald-500 text-white",
                        student.attendance === 'absent' && "bg-rose-500 text-white",
                        student.attendance === 'late' && "bg-amber-500 text-white",
                      )}>
                        {student.attendance}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-1.5">
                      <button 
                        onClick={() => updateAttendance(student.id, 'present')}
                        className={cn(
                          "w-8 h-8 rounded-lg flex items-center justify-center transition-all",
                          student.attendance === 'present' 
                            ? "bg-primary text-white shadow-lg shadow-primary/20" 
                            : "bg-white border border-slate-100 text-slate-300 hover:text-emerald-500 hover:border-emerald-200"
                        )}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => updateAttendance(student.id, 'absent')}
                        className={cn(
                          "w-8 h-8 rounded-lg flex items-center justify-center transition-all",
                          student.attendance === 'absent' 
                            ? "bg-rose-500 text-white shadow-lg shadow-rose-200" 
                            : "bg-white border border-slate-100 text-slate-300 hover:text-rose-500 hover:border-rose-200"
                        )}
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => updateAttendance(student.id, 'late')}
                        className={cn(
                          "w-8 h-8 rounded-lg flex items-center justify-center transition-all",
                          student.attendance === 'late' 
                            ? "bg-amber-500 text-white shadow-lg shadow-amber-200" 
                            : "bg-white border border-slate-100 text-slate-300 hover:text-amber-500 hover:border-amber-200"
                        )}
                      >
                        <Clock className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
