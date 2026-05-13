import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  BookOpen, 
  Calendar, 
  TrendingUp, 
  Clock, 
  AlertCircle,
  ChevronRight,
  ArrowRight
} from 'lucide-react';
import { mockSubjects, mockTimetable, mockAnnouncements, mockAssignments } from '../mockData';
import { cn } from '../lib/utils';

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 font-sans">Good morning, Dr. Wilson 👋</h2>
          <p className="text-slate-500 font-medium text-lg mt-1">Here's what's happening in your classes today.</p>
        </div>
        <div className="bg-white px-5 py-3 border border-slate-200 rounded-2xl text-xs font-bold text-slate-500 tracking-[0.2em] shadow-sm flex items-center gap-3">
          <Calendar className="w-4 h-4 text-primary" /> MON, 11 MAY 2026
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Active Classes', value: '4', sub: '/ day', icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Pending Grades', value: '24', sub: 'Needs Review', icon: TrendingUp, color: 'text-orange-600', bg: 'bg-orange-50' },
          { label: 'Attendance', value: '98%', sub: 'Last 7 Days', icon: Users, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Messages', value: '12', sub: 'Unread', icon: BookOpen, color: 'text-slate-700', bg: 'bg-slate-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 group relative overflow-hidden">
            <div className={cn("absolute top-0 right-0 w-24 h-24 -mr-12 -mt-12 opacity-[0.03] rounded-full transition-transform group-hover:scale-150 bg-current", stat.color.replace('text-', 'bg-'))} />
            <div className="flex items-start justify-between relative z-10">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">{stat.label}</p>
                <h3 className={cn("text-3xl font-black mt-2 tracking-tighter", stat.color)}>
                  {stat.value} 
                </h3>
                <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider">{stat.sub}</p>
              </div>
              <div className={cn("p-3 rounded-2xl transition-all duration-300 group-hover:shadow-lg group-hover:shadow-current/10", stat.bg, stat.color)}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Main Feed */}
        <div className="lg:col-span-2 space-y-10">
          {/* Today's Schedule */}
          <section className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-xl flex items-center gap-3 tracking-tight text-slate-900 font-sans">
                  <Calendar className="w-6 h-6 text-primary" />
                  Today's Timetable
                </h3>
              </div>
              <button 
                onClick={() => navigate('/subjects')}
                className="text-[10px] font-bold text-primary uppercase tracking-widest hover:underline bg-blue-50 px-4 py-2 rounded-lg"
              >
                View Full Schedule
              </button>
            </div>
            <div className="flex-1">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="text-slate-400 uppercase text-[10px] font-bold tracking-[0.2em]">
                      <th className="px-8 py-4 border-b border-slate-50">Time</th>
                      <th className="px-8 py-4 border-b border-slate-50">Subject & Grade</th>
                      <th className="px-8 py-4 border-b border-slate-50 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {mockTimetable.filter(t => t.day === 'Monday').map((slot, i) => (
                      <tr key={i} className="group hover:bg-slate-50/50 transition-colors">
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                            <span className="font-bold text-slate-700 font-mono tracking-tight">{slot.time}</span>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex flex-col">
                            <span className="font-bold text-slate-900 text-base">{slot.subject}</span>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{slot.grade} • Room B-302</span>
                          </div>
                        </td>
                        <td className="px-8 py-6 text-right">
                          <button 
                            onClick={() => navigate('/subjects')}
                            className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-[10px] font-bold text-primary uppercase tracking-widest group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all shadow-sm hover:shadow-md"
                          >
                            Start Session
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="p-8 bg-slate-50/50 border-t border-slate-100 flex gap-4">
              <button 
                onClick={() => navigate('/subjects')}
                className="flex-1 py-3.5 bg-primary text-white rounded-2xl text-xs font-bold uppercase tracking-[0.2em] shadow-xl shadow-blue-200 hover:bg-primary-dark transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Mark Attendance
              </button>
              <button className="px-8 py-3.5 bg-white border border-slate-200 text-slate-600 rounded-2xl text-xs font-bold uppercase tracking-[0.2em] hover:bg-white hover:shadow-md transition-all">Report</button>
            </div>
          </section>

          {/* Pending Assignments */}
          <section className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-xl flex items-center gap-3 tracking-tight text-slate-900 font-sans">
                <Clock className="w-6 h-6 text-orange-500" />
                Pending Submissions
              </h3>
              <button className="p-2 hover:bg-slate-50 rounded-full transition-colors text-slate-400"><ChevronRight className="w-5 h-5" /></button>
            </div>
            <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {mockAssignments.map((a) => (
                <div key={a.id} className="p-6 rounded-3xl border border-slate-100 hover:border-primary/20 transition-all group bg-slate-50/30 hover:bg-white hover:shadow-xl duration-500">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[9px] font-bold px-3 py-1 bg-blue-50 text-primary rounded-full uppercase tracking-[0.15em] border border-blue-100">{a.subject}</span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Due in 2 days</span>
                  </div>
                  <h4 className="font-bold text-lg text-slate-900 leading-tight group-hover:text-primary transition-colors tracking-tight mb-6">{a.title}</h4>
                  <div className="flex items-center justify-between">
                    <div className="flex -space-x-2">
                      {[1, 2, 3, 4].map(i => (
                        <div key={i} className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white group-hover:border-blue-50 transition-all shadow-sm" />
                      ))}
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Submissions</p>
                      <span className="text-sm font-black text-slate-900 tracking-tighter">{a.submissions} <span className="text-slate-300">/ {a.totalStudents}</span></span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar Feed */}
        <div className="space-y-8">
          {/* Announcements */}
          <section className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full hover:shadow-xl transition-all duration-700">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-white to-slate-50/50">
              <h2 className="font-bold text-lg flex items-center gap-3 tracking-tight text-slate-900">
                <AlertCircle className="w-5 h-5 text-blue-500" /> 
                Announcements
              </h2>
              <div className="w-8 h-8 rounded-full bg-blue-50 text-primary flex items-center justify-center font-black text-xs">3</div>
            </div>
            <div className="p-8 space-y-8 flex-1">
              {mockAnnouncements.slice(0, 3).map((item, i) => (
                <div key={i} className={cn(
                  "border-l-4 pl-6 py-1 relative group cursor-pointer hover:translate-x-1 transition-all duration-300",
                  item.priority === 'high' ? "border-rose-500" : "border-amber-500"
                )}>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1.5">{item.date}</p>
                  <h4 className="text-base font-bold text-slate-900 group-hover:text-primary transition-colors leading-tight tracking-tight uppercase">{item.title}</h4>
                </div>
              ))}
            </div>
            <button className="w-full py-5 bg-slate-50 border-t border-slate-100 text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] hover:bg-primary hover:text-white transition-all group italic">
              View Bulletin Board <ArrowRight className="inline w-3 h-3 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </section>

          {/* Resource Shortcuts */}
          <section className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-8">
            <h2 className="font-bold text-lg mb-6 tracking-tight text-slate-900 border-b border-slate-50 pb-4">Academic Tools</h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Library', emoji: '📘', color: 'bg-blue-50 text-blue-600' },
                { label: 'Work', emoji: '🏠', color: 'bg-emerald-50 text-emerald-600' },
                { label: 'Reports', emoji: '📈', color: 'bg-amber-50 text-amber-600' },
                { label: 'Events', emoji: '📅', color: 'bg-purple-50 text-purple-600' },
              ].map((tool, i) => (
                <div key={i} className={cn("p-5 rounded-[1.5rem] border border-transparent flex flex-col items-center justify-center space-y-3 hover:border-current hover:shadow-lg transition-all cursor-pointer group", tool.color)}>
                  <span className="text-3xl group-hover:rotate-12 transition-transform duration-300">{tool.emoji}</span>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em]">{tool.label}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
