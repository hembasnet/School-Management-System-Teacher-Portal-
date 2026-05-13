import React from 'react';
import { Palmtree, Calendar, Info, MapPin, ChevronRight } from 'lucide-react';
import { mockHolidays } from '../mockData';

export default function Holidays() {
  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-sans">School Holidays 2026</h2>
          <p className="text-slate-500 text-sm">Upcoming national and institutional holidays.</p>
        </div>
        <div className="flex items-center gap-2.5 text-xs font-bold text-slate-500 bg-white px-4 py-2.5 rounded-xl border border-slate-200 shadow-sm">
          <Info className="w-4 h-4 text-primary" /> Academic Year 2025-26
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockHolidays.map((h, i) => (
          <div key={i} className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-xl transition-all group overflow-hidden relative">
            <div className={`absolute top-0 right-0 w-32 h-32 -mr-16 -mt-16 rounded-full opacity-[0.03] bg-primary transition-transform group-hover:scale-150 duration-700`} />
            
            <div className="flex items-center gap-5 mb-8">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-primary shrink-0 transition-transform group-hover:rotate-6">
                <Palmtree className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-bold text-lg leading-tight text-slate-900 font-sans tracking-tight">{h.name}</h3>
                <p className="text-[10px] font-bold text-primary mt-1.5 uppercase tracking-[0.15em]">Official Holiday</p>
              </div>
            </div>

            <div className="space-y-4 border-t border-slate-50 pt-8">
              <div className="flex items-center gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-slate-400" />
                </div>
                <span className="text-sm font-bold text-slate-700 tracking-tight">{h.date}</span>
              </div>
              <div className="flex items-center gap-3.5 opacity-60">
                <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-slate-400" />
                </div>
                <span className="text-xs font-semibold text-slate-500">All Main Campuses</span>
              </div>
            </div>

            <button className="mt-8 w-full py-3 bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em] rounded-xl group-hover:bg-primary group-hover:text-white transition-all shadow-sm border border-slate-100 italic">
              Add to Calendar
            </button>
          </div>
        ))}

        {/* Summer Vacation Card */}
        <div className="bg-primary p-8 rounded-[2rem] text-white shadow-xl shadow-blue-100 flex flex-col justify-between relative overflow-hidden group border border-primary-dark">
          <div className="absolute top-0 right-0 w-48 h-48 -mr-24 -mt-24 bg-white/10 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-1000" />
          <div className="relative z-10">
            <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6">
              <Palmtree className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-black mb-3 tracking-tight">Summer Vacation</h3>
            <p className="text-blue-50 text-sm mb-10 leading-relaxed font-medium">
              Plan your summer ahead! The school will remain closed for a period of 45 days.
            </p>
          </div>
          <button className="bg-white text-primary px-6 py-3.5 rounded-2xl text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-blue-50 transition-all flex items-center justify-center gap-2 group-hover:shadow-lg">
            View Schedule <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
