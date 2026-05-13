import React from 'react';
import { MessageSquare, Search, Send, User, ChevronRight, MoreHorizontal, Filter } from 'lucide-react';
import { mockMessages } from '../mockData';
import { cn } from '../lib/utils';

export default function Messages() {
  return (
    <div className="h-[calc(100vh-140px)] flex gap-6 animate-in fade-in duration-500">
      {/* Sidebar - Contacts */}
      <div className="w-full md:w-80 bg-white border border-slate-200 rounded-3xl flex flex-col overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-lg text-slate-900 font-sans tracking-tight">Inbox</h3>
            <button className="p-2 hover:bg-slate-50 rounded-xl transition-colors">
              <Filter className="w-4 h-4 text-slate-400" />
            </button>
          </div>
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search chats..." 
              className="w-full bg-slate-50 border border-slate-100 rounded-xl px-10 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            />
            <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto custom-scrollbar divide-y divide-slate-50">
          {mockMessages.map((m) => (
            <div key={m.id} className={cn(
              "p-6 cursor-pointer transition-all hover:bg-blue-50/30 group relative",
              m.unread && "bg-blue-50/10"
            )}>
              {m.unread && <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary rounded-r-full" />}
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <User className="w-6 h-6 text-slate-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className={cn("text-sm truncate", m.unread ? "font-bold text-slate-900" : "font-semibold text-slate-600")}>
                      {m.sender}
                    </h4>
                    <span className="text-[10px] font-bold text-slate-400 whitespace-nowrap ml-2 uppercase tracking-tighter">{m.timestamp}</span>
                  </div>
                  <p className={cn("text-xs line-clamp-2 leading-relaxed", m.unread ? "text-slate-600 font-medium" : "text-slate-400")}>
                    {m.content}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="hidden md:flex flex-1 bg-white border border-slate-200 rounded-3xl flex-col overflow-hidden shadow-sm relative">
        <div className="px-8 py-5 border-b border-slate-100 flex items-center justify-between bg-white/80 backdrop-blur-sm z-10">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
              <User className="w-5 h-5 text-slate-400" />
            </div>
            <div>
              <h3 className="font-bold tracking-tight text-slate-900">Mrs. Gable (Parent)</h3>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <p className="text-[10px] uppercase font-bold text-emerald-500 tracking-[0.1em]">Online</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-xl transition-colors">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 p-8 overflow-y-auto space-y-8 custom-scrollbar bg-slate-50/40">
          <div className="flex flex-col items-center py-4">
            <p className="text-[10px] font-bold text-slate-400 bg-white px-4 py-1.5 rounded-full border border-slate-100 shadow-sm uppercase tracking-[0.2em]">Today</p>
          </div>

          <div className="flex gap-4 max-w-[80%] items-end">
            <div className="w-8 h-8 rounded-lg bg-slate-200 shrink-0 mb-1" />
            <div className="p-4 bg-white border border-slate-200 rounded-2xl rounded-bl-none shadow-sm relative">
              <p className="text-sm text-slate-700 leading-relaxed">
                Hello Dr. Wilson, I would like to discuss James's recent quiz performance. He seems to be struggling with trigonometric functions.
              </p>
              <span className="absolute -left-2 bottom-0 w-4 h-4 bg-white border-l border-b border-slate-200 -rotate-45 block md:hidden" />
            </div>
          </div>

          <div className="flex gap-4 max-w-[80%] ml-auto flex-row-reverse items-end">
            <div className="w-8 h-8 rounded-lg bg-primary shrink-0 mb-1" />
            <div className="p-4 bg-primary text-white rounded-2xl rounded-br-none shadow-lg shadow-blue-100 relative">
              <p className="text-sm leading-relaxed font-medium">
                Of course! I noticed that too. We can schedule a quick call tomorrow at 4 PM or discuss it during the parent meeting next Friday.
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-slate-100 bg-white">
          <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-2xl border border-slate-200 focus-within:ring-2 focus-within:ring-primary/20 transition-all">
            <input 
              type="text" 
              placeholder="Type your message here..." 
              className="flex-1 bg-transparent border-none px-4 text-sm focus:outline-none py-2"
            />
            <button className="p-3 bg-primary text-white rounded-xl hover:bg-primary-dark transition-all shadow-md shadow-blue-100 flex-shrink-0">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
