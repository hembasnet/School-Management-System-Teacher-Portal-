import React from 'react';
import { FolderKanban, Search, Plus, Calendar, Users } from 'lucide-react';
import { mockResources } from '../mockData';
import { cn } from '../lib/utils';

export default function Projects() {
  const projects = mockResources.filter(r => r.type === 'project');

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-sans">Active Projects</h2>
          <p className="text-slate-500 text-sm">Review student projects, research work, and prototypes.</p>
        </div>
        <button className="bg-primary text-white px-6 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 hover:bg-primary-dark transition-all shadow-lg shadow-blue-200">
          <Plus className="w-4 h-4" /> New Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {projects.map((res) => (
          <div key={res.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group flex flex-col h-full relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-32 bg-gradient-to-b from-purple-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="flex items-start justify-between mb-8">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110 bg-purple-50 text-purple-600 border border-purple-100 shadow-sm shadow-purple-50">
                <FolderKanban className="w-8 h-8" />
              </div>
              <div className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded-full uppercase tracking-widest border border-emerald-100">
                In Progress
              </div>
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{res.category}</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-slate-900 group-hover:text-primary transition-colors tracking-tight leading-tight">{res.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed line-clamp-3 mb-6">
                {res.description}
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-xs font-semibold text-slate-500">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  Deadline: 25th May 2024
                </div>
                <div className="flex items-center gap-3 text-xs font-semibold text-slate-500">
                  <Users className="w-4 h-4 text-slate-400" />
                  Team: 4 Students
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
              <div className="flex -space-x-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white group-hover:border-purple-50 transition-colors" />
                ))}
              </div>
              <button className="text-[10px] font-bold text-primary uppercase tracking-widest hover:underline">View Submissions</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
