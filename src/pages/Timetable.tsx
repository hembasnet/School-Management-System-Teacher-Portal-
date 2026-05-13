import React from 'react';
import { Calendar as CalendarIcon, Clock, Users, MapPin, Download, ChevronLeft, ChevronRight } from 'lucide-react';
import { mockTimetable } from '../mockData';
import { cn } from '../lib/utils';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const times = ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM'];

export default function Timetable() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Class Timetable</h2>
          <p className="text-slate-500 text-sm font-medium">Your weekly teaching schedule and room assignments.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 border border-slate-200 rounded-xl hover:bg-white bg-white shadow-sm transition-colors">
            <Download className="w-5 h-5 text-slate-500" />
          </button>
          <div className="flex bg-white border border-slate-200 p-1 rounded-xl shadow-sm">
            <button className="px-4 py-1.5 bg-primary text-white rounded-lg text-[10px] font-bold uppercase tracking-widest shadow-md shadow-primary/10">Full Week</button>
            <button className="px-4 py-1.5 text-slate-500 text-[10px] font-bold uppercase tracking-widest hover:text-slate-900">Next Week</button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-50/30">
                <th className="p-4 border-r border-b border-slate-100 text-[10px] font-black text-slate-300 uppercase tracking-widest">GMT-5</th>
                {days.map(day => (
                  <th key={day} className="p-5 border-r border-b border-slate-100 min-w-[180px]">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{day}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {times.map((time, timeIdx) => (
                <tr key={time} className="group">
                  <td className="p-4 border-r border-b border-slate-100 bg-slate-50/50 text-[10px] font-black text-slate-400 text-center uppercase tracking-tighter tabular-nums">
                    {time}
                  </td>
                  {days.map(day => {
                    const slot = mockTimetable.find(s => s.day === day && s.time.startsWith(time.split(' ')[0]));
                    return (
                      <td key={`${day}-${time}`} className="border-r border-b border-slate-100 p-2 min-h-[110px] bg-white group-hover:bg-slate-50/30 transition-colors">
                        {slot ? (
                          <div className={cn(
                            "p-4 rounded-xl h-full border-t-4 transition-all hover:scale-[1.03] hover:shadow-xl cursor-pointer ring-1 ring-slate-100",
                            slot.subject === 'Calculus' ? 'bg-blue-50/50 border-blue-500' : 
                            slot.subject === 'Physics' ? 'bg-orange-50/50 border-orange-500' : 
                            'bg-emerald-50/50 border-emerald-500'
                          )}>
                            <h4 className="font-bold text-xs text-slate-900 leading-tight mb-2 tracking-tight">{slot.subject}</h4>
                            <div className="space-y-1.5 opacity-80">
                              <p className="text-[9px] font-bold text-slate-500 flex items-center gap-1 uppercase tracking-widest">
                                <Users className="w-3 h-3 text-slate-400" /> {slot.grade}
                              </p>
                              <p className="text-[9px] font-bold text-slate-400 flex items-center gap-1 uppercase tracking-widest">
                                <MapPin className="w-3 h-3 text-slate-300" /> B-302
                              </p>
                            </div>
                            <div className="mt-3 flex gap-1">
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                                <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                            </div>
                          </div>
                        ) : (
                          <div className="h-full min-h-[90px] border border-dashed border-transparent hover:border-slate-100 rounded-xl" />
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
