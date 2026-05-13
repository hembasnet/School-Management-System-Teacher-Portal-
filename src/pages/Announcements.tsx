import React from 'react';
import { Bell, Megaphone, Info, AlertTriangle, Search, Filter, MoreHorizontal, ChevronRight } from 'lucide-react';
import { mockAnnouncements } from '../mockData';
import { cn } from '../lib/utils';

export default function Announcements() {
  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-sans">School Announcements</h2>
          <p className="text-slate-500 text-sm">Stay updated with the latest news from the administration.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative group">
            <input 
              type="text" 
              placeholder="Search notices..." 
              className="bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all w-full md:w-64"
            />
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
          </div>
          <button className="p-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 transition-all bg-white shadow-sm">
            <Filter className="w-5 h-5 text-slate-500" />
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {mockAnnouncements.map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-md transition-all group overflow-hidden relative">
            <div className={cn(
              "absolute left-0 top-0 bottom-0 w-1.5",
              item.priority === 'high' ? "bg-rose-500" : item.priority === 'medium' ? "bg-amber-500" : "bg-primary"
            )} />
            
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className={cn(
                "w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 shadow-sm transition-transform group-hover:scale-105",
                item.priority === 'high' ? "bg-rose-50 text-rose-600" : item.priority === 'medium' ? "bg-amber-50 text-amber-600" : "bg-blue-50 text-primary"
              )}>
                {item.priority === 'high' ? <AlertTriangle className="w-8 h-8" /> : <Megaphone className="w-8 h-8" />}
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2.5">
                  <span className={cn(
                    "text-[10px] font-bold uppercase px-2.5 py-1 rounded-full tracking-wider border",
                    item.priority === 'high' ? "bg-rose-50 text-rose-700 border-rose-100" : item.priority === 'medium' ? "bg-amber-50 text-amber-700 border-amber-100" : "bg-blue-50 text-primary border-blue-100"
                  )}>
                    {item.priority} Priority
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.date}</span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900 group-hover:text-primary transition-colors tracking-tight font-sans">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed max-w-3xl">
                  Important update regarding the academic schedule. Please review the attached documents for full details about the upcoming institutional changes.
                </p>
                <div className="mt-6 flex items-center gap-6">
                  <button className="text-xs font-bold text-primary hover:text-primary-dark flex items-center gap-1.5 px-4 py-2 bg-blue-50 rounded-lg border border-blue-100 transition-colors">
                    Read Full Notice <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                  <button className="text-xs font-bold text-slate-400 hover:text-slate-600 flex items-center gap-2">
                    <Info className="w-4 h-4" /> 2 Attachments
                  </button>
                </div>
              </div>

              <button className="p-2 text-slate-300 hover:text-slate-600 transition-colors self-start md:self-center">
                <MoreHorizontal className="w-6 h-6" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
