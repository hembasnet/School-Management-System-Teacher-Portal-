import React from 'react';
import { MessageCircleQuestion, Star, MessageSquare, User, Filter, MoreHorizontal, Quote, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Feedback() {
  const feed = [
    { from: 'David Miller', role: 'Parent (Grade 11-A)', content: 'The extra sessions for calculus have been very helpful for James. Thank you for your dedication.', rating: 5, date: '2 days ago' },
    { from: 'Student Council', role: 'Feedback Committee', content: 'Students requested more interactive projects for physics labs.', rating: 4, date: '1 week ago' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-sans">Feedback & Reviews</h2>
          <p className="text-slate-500 text-sm">Insights from parents and students regarding teaching quality.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="px-5 py-3 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 group hover:shadow-md transition-all">
            <div className="flex text-amber-400 group-hover:scale-110 transition-transform">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
            </div>
            <div className="flex flex-col border-l border-slate-100 pl-4">
              <span className="text-lg font-black text-slate-900 leading-none">4.8</span>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">Average Score</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="space-y-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-slate-400 uppercase text-[11px] tracking-[0.15em] pl-1">Recent Feedback</h3>
            <button className="text-[11px] font-bold text-primary hover:text-primary-dark transition-colors px-3 py-1 bg-blue-50 rounded-lg">View All</button>
          </div>
          
          {feed.map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm relative overflow-hidden group hover:shadow-lg transition-all duration-500">
              <div className="absolute top-6 right-8 text-primary opacity-[0.03] group-hover:opacity-10 transition-opacity">
                <Quote className="w-16 h-16 fill-current" />
              </div>
              
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-primary flex items-center justify-center font-bold text-lg border border-blue-100 transition-transform group-hover:rotate-6">
                  {item.from.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold tracking-tight text-slate-900">{item.from}</h4>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em]">{item.role}</p>
                </div>
              </div>

              <p className="text-slate-600 italic leading-relaxed mb-6 font-medium relative z-10">
                "{item.content}"
              </p>

              <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                <div className="flex text-amber-400 gap-0.5">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">{item.date}</span>
              </div>
            </div>
          ))}
        </section>

        <section className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm h-fit">
          <h3 className="font-bold text-lg mb-8 tracking-tight text-slate-900 border-b border-slate-50 pb-4">Performance Summary</h3>
          <div className="space-y-8">
            {[
              { label: 'Teaching Quality', score: 92, color: 'bg-primary' },
              { label: 'Responsiveness', score: 85, color: 'bg-emerald-500' },
              { label: 'Study Material', score: 96, color: 'bg-amber-500' },
              { label: 'Student Engagement', score: 89, color: 'bg-purple-500' },
            ].map((metric, i) => (
              <div key={i} className="space-y-3 px-2">
                <div className="flex justify-between items-end">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">{metric.label}</span>
                  <span className="text-sm font-black text-slate-900 tracking-tight">{metric.score}%</span>
                </div>
                <div className="h-2 w-full bg-slate-50 rounded-full overflow-hidden border border-slate-100 shadow-inner">
                  <div 
                    className={cn("h-full rounded-full transition-all duration-1000", metric.color)} 
                    style={{ width: `${metric.score}%` }} 
                  />
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 p-8 bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200">
            <h4 className="text-sm font-bold text-slate-700 mb-2">Suggestion Box</h4>
            <p className="text-[11px] text-slate-400 mb-6 font-medium">Have something to share with the admin about this teacher?</p>
            <textarea 
              className="w-full bg-white border border-slate-200 rounded-2xl p-5 text-sm focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all placeholder:text-slate-300"
              placeholder="Enter your suggestions here..."
              rows={3}
            />
            <button className="w-full mt-6 py-3.5 bg-primary text-white rounded-2xl text-xs font-bold uppercase tracking-[0.2em] hover:bg-primary-dark transition-all shadow-lg shadow-blue-100 group">
              Submit Suggestion <ChevronRight className="inline w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
