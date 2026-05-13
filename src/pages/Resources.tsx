import React, { useState } from 'react';
import { Library, Book, FolderKanban, FileText, Search, Plus, ExternalLink, Download } from 'lucide-react';
import { mockResources } from '../mockData';
import { cn } from '../lib/utils';

export default function Resources() {
  const [activeTab, setActiveTab] = useState<'all' | 'book' | 'content' | 'project'>('all');

  const filteredResources = activeTab === 'all' 
    ? mockResources 
    : mockResources.filter(r => r.type === activeTab);

  return (
    <div className="space-y-8 animate-in slide-in-from-top-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-sans">Academic Resources</h2>
          <p className="text-slate-500 text-sm">Curated teaching material, project guides, and library books.</p>
        </div>
        <button className="bg-primary text-white px-6 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 hover:bg-primary-dark transition-all shadow-lg shadow-blue-200">
          <Plus className="w-4 h-4" /> Upload Resource
        </button>
      </div>

      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 bg-white/60 backdrop-blur-sm p-1.5 rounded-2xl border border-slate-200 shadow-sm w-fit overflow-x-auto custom-scrollbar">
          {[
            { id: 'all', label: 'All Resources', icon: Library },
            { id: 'book', label: 'Books', icon: Book },
            { id: 'content', label: 'Teaching Content', icon: FileText },
            { id: 'project', label: 'Projects', icon: FolderKanban },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap",
                activeTab === tab.id 
                  ? "bg-primary text-white shadow-lg shadow-blue-100" 
                  : "text-slate-500 hover:bg-white hover:text-slate-900 hover:shadow-sm"
              )}
            >
              <tab.icon className={cn("w-4 h-4", activeTab === tab.id ? "text-white" : "text-slate-400")} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
        
        <div className="relative group min-w-[300px]">
          <input 
            type="text" 
            placeholder="Search resources..." 
            className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
          <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredResources.map((res) => (
          <div key={res.id} className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group flex flex-col h-full relative overflow-hidden">
            <div className={`absolute top-0 left-0 w-1 h-32 bg-gradient-to-b ${res.type === 'book' ? 'from-blue-500' : res.type === 'content' ? 'from-emerald-500' : 'from-purple-500'} to-transparent opacity-0 group-hover:opacity-100 transition-opacity`} />
            
            <div className="flex items-start justify-between mb-8">
              <div className={cn(
                "w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110",
                res.type === 'book' && "bg-blue-50 text-primary",
                res.type === 'content' && "bg-emerald-50 text-emerald-600",
                res.type === 'project' && "bg-purple-50 text-purple-600",
              )}>
                {res.type === 'book' && <Book className="w-8 h-8" />}
                {res.type === 'content' && <FileText className="w-8 h-8" />}
                {res.type === 'project' && <FolderKanban className="w-8 h-8" />}
              </div>
              <div className="flex items-center gap-1">
                <button className="p-2 text-slate-400 hover:text-primary hover:bg-blue-50 rounded-xl transition-all">
                  <Download className="w-4.5 h-4.5" />
                </button>
                <button className="p-2 text-slate-400 hover:text-primary hover:bg-blue-50 rounded-xl transition-all">
                  <ExternalLink className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <span className={cn(
                  "text-[9px] font-bold uppercase px-2.5 py-1 rounded tracking-widest",
                  res.type === 'book' && "bg-blue-50 text-primary border border-blue-100",
                  res.type === 'content' && "bg-emerald-50 text-emerald-700 border border-emerald-100",
                  res.type === 'project' && "bg-purple-50 text-purple-700 border border-purple-100",
                )}>
                  {res.type}
                </span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{res.category}</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900 group-hover:text-primary transition-colors tracking-tight line-clamp-1">{res.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed line-clamp-3">
                {res.description}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white group-hover:border-blue-50 transition-colors" />
                ))}
                <div className="w-8 h-8 rounded-full bg-blue-50 border-2 border-white flex items-center justify-center text-[10px] font-bold text-primary">+12</div>
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Members</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
