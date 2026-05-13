import React from 'react';
import { ClipboardList, Plus, Search, Calendar, ChevronRight, UserCheck, MessageSquare } from 'lucide-react';
import { mockAssignments } from '../mockData';

export default function Assignments() {
  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-sans">Assignments & Homework</h2>
          <p className="text-slate-500 text-sm">Track submissions and review student work.</p>
        </div>
        <button className="bg-primary text-white px-6 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 hover:bg-primary-dark transition-all shadow-lg shadow-blue-200">
          <Plus className="w-4 h-4" /> Create New
        </button>
      </div>

      <div className="flex items-center gap-2 bg-white/50 backdrop-blur-sm p-1.5 rounded-2xl border border-slate-200 shadow-sm overflow-x-auto whitespace-nowrap custom-scrollbar">
        {['All', 'Maths', 'Physics', 'Chemistry', 'Biology'].map((cat, i) => (
          <button 
            key={cat} 
            className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all ${i === 0 ? 'bg-primary text-white shadow-md shadow-blue-100' : 'text-slate-500 hover:bg-white hover:text-slate-900 hover:shadow-sm'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {mockAssignments.map((a) => (
          <div key={a.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center gap-6 group hover:border-primary/20 hover:shadow-md transition-all">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${a.id === 'A1' ? 'bg-blue-50 text-primary' : 'bg-amber-50 text-amber-700'}`}>
              <ClipboardList className="w-6 h-6" />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1.5">
                <span className={`text-[10px] font-bold uppercase tracking-wider ${a.id === 'A1' ? 'text-primary' : 'text-amber-600'}`}>{a.subject}</span>
                <span className="w-1 h-1 bg-slate-300 rounded-full" />
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Posted 2 days ago</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 truncate group-hover:text-primary transition-colors">{a.title}</h3>
              <div className="flex items-center gap-5 mt-2.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  Due {a.dueDate}
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <UserCheck className="w-3.5 h-3.5 text-slate-400" />
                  {a.submissions} / {a.totalStudents} Submissions
                </div>
              </div>
            </div>

            <div className="flex items-center gap-5 w-full md:w-64 mt-4 md:mt-0">
              <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: `${(a.submissions/a.totalStudents)*100}%` }} />
              </div>
              <button className="flex items-center gap-2 px-6 py-2.5 bg-blue-50 text-primary text-sm font-bold rounded-xl hover:bg-primary hover:text-white transition-all shadow-sm border border-blue-100 whitespace-nowrap">
                Grade <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
