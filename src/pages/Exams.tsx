import React from 'react';
import { GraduationCap, Calendar, Clock, ChevronRight, Plus, FileText } from 'lucide-react';
import { mockExams } from '../mockData';
import { cn } from '../lib/utils';

export default function Exams() {
  return (
    <div className="space-y-8 animate-in slide-in-from-top-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-sans">Examinations</h2>
          <p className="text-slate-500 text-sm">Review schedules, draft papers, and publish results.</p>
        </div>
        <button className="bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 hover:bg-primary-dark transition-all shadow-lg shadow-blue-200">
          <Plus className="w-4 h-4" /> Schedule Exam
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="space-y-4">
          <h3 className="font-bold text-slate-400 uppercase text-[11px] tracking-[0.1em] pl-1">Upcoming Assessments</h3>
          {mockExams.filter(e => e.status === 'upcoming').map((exam) => (
            <div key={exam.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-6 group hover:border-primary/30 hover:shadow-md transition-all cursor-pointer">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex flex-col items-center justify-center text-primary shrink-0 transition-colors group-hover:bg-primary group-hover:text-white">
                <span className="text-[10px] font-bold uppercase mb-0.5">{new Date(exam.date).toLocaleString('default', { month: 'short' })}</span>
                <span className="text-2xl font-black leading-none">{new Date(exam.date).getDate()}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[10px] font-bold px-2.5 py-0.5 bg-blue-50 text-primary rounded-full uppercase tracking-wider">{exam.type}</span>
                  <span className="w-1 h-1 bg-slate-300 rounded-full" />
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Draft Ready</span>
                </div>
                <h4 className="font-bold text-lg text-slate-900">{exam.subject}</h4>
                <div className="flex items-center gap-4 mt-2.5 text-slate-500">
                  <div className="flex items-center gap-1.5 text-xs font-medium">
                    <Clock className="w-3.5 h-3.5 text-slate-400" /> 09:00 AM
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-medium">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" /> Room B-302
                  </div>
                </div>
              </div>
              <button className="p-3 bg-slate-50 text-slate-400 rounded-2xl group-hover:bg-primary group-hover:text-white transition-all transform group-hover:scale-110">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          ))}
        </section>

        <section className="space-y-4">
          <h3 className="font-bold text-slate-400 uppercase text-[11px] tracking-[0.1em] pl-1">Recent Results</h3>
          {mockExams.filter(e => e.status === 'completed').map((exam) => (
            <div key={exam.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
              <div className="flex items-start justify-between mb-5">
                <div>
                  <h4 className="font-bold text-lg text-slate-900">{exam.subject}</h4>
                  <p className="text-xs text-slate-500 font-medium">Completed on {new Date(exam.date).toLocaleDateString()}</p>
                </div>
                <div className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded-full uppercase tracking-wider border border-emerald-100">Results Published</div>
              </div>
              <div className="grid grid-cols-3 gap-1 pt-5 border-t border-slate-100">
                <div className="px-1 text-center border-r border-slate-50">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Avg. Score</p>
                  <p className="text-xl font-black text-slate-800 tracking-tight">78%</p>
                </div>
                <div className="px-1 text-center border-r border-slate-50">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Highest</p>
                  <p className="text-xl font-black text-emerald-600 tracking-tight">98%</p>
                </div>
                <div className="px-1 text-center">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Pass Rate</p>
                  <p className="text-xl font-black text-primary tracking-tight">92%</p>
                </div>
              </div>
              <button className="w-full mt-6 py-2.5 bg-slate-50 border border-slate-200 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-100 transition-all flex items-center justify-center gap-2 group">
                <FileText className="w-4 h-4 text-slate-400 group-hover:text-primary transition-colors" /> View Full Report
              </button>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
