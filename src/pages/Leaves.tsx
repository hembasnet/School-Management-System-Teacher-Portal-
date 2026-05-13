import React from 'react';
import { LogOut, Plus, Clock, CheckCircle2, XCircle, AlertCircle, Calendar } from 'lucide-react';
import { mockLeaves } from '../mockData';
import { cn } from '../lib/utils';

export default function Leaves() {
  return (
    <div className="space-y-8 animate-in slide-in-from-left-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-sans">Leave Management</h2>
          <p className="text-slate-500 text-sm">Apply for leave and track your application status.</p>
        </div>
        <button className="bg-primary text-white px-6 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 hover:bg-primary-dark transition-all shadow-lg shadow-blue-200">
          <Plus className="w-4 h-4" /> Apply for Leave
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Annual Leave', total: 15, used: 8, color: 'bg-blue-500', light: 'bg-blue-50' },
          { label: 'Sick Leave', total: 10, used: 3, color: 'bg-rose-500', light: 'bg-rose-50' },
          { label: 'Casual Leave', total: 5, used: 1, color: 'bg-amber-500', light: 'bg-amber-50' },
        ].map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden group">
            <div className={`absolute top-0 right-0 w-24 h-24 -mr-12 -mt-12 rounded-full opacity-5 ${item.color} group-hover:scale-150 transition-transform duration-700`} />
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">{item.label}</h4>
            <div className="flex items-end justify-between mb-5">
              <span className="text-3xl font-black text-slate-900 tracking-tight">{item.total - item.used} <span className="text-sm font-semibold text-slate-400 ml-1">Days Left</span></span>
              <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", item.light)}>
                <Calendar className={cn("w-5 h-5", item.color.replace('bg-', 'text-'))} />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider">
                <span className="text-slate-400">Used: {item.used}</span>
                <span className="text-slate-900">Total: {item.total}</span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className={cn("h-full rounded-full transition-all duration-1000", item.color)} style={{ width: `${(item.used / item.total) * 100}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-8 py-5 border-b border-slate-100 bg-slate-50/30">
          <h3 className="font-bold text-slate-900 tracking-tight">Leave History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none border-b border-slate-100">Type</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none border-b border-slate-100">Duration</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none border-b border-slate-100">Reason</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none border-b border-slate-100">Status</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none border-b border-slate-100 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {mockLeaves.map((leave) => (
                <tr key={leave.id} className="hover:bg-blue-50/20 transition-colors">
                  <td className="px-8 py-5">
                    <span className="font-bold text-sm text-slate-900">{leave.type}</span>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold tracking-tight text-slate-700">{leave.startDate}</span>
                      <span className="text-[10px] font-bold text-slate-400 mt-0.5">TO {leave.endDate}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <p className="text-xs text-slate-500 max-w-xs truncate">{leave.reason}</p>
                  </td>
                  <td className="px-8 py-5">
                    <div className={cn(
                      "flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider w-fit border",
                      leave.status === 'approved' && "bg-emerald-50 text-emerald-700 border-emerald-100",
                      leave.status === 'pending' && "bg-amber-50 text-amber-700 border-amber-100",
                      leave.status === 'rejected' && "bg-rose-50 text-rose-700 border-rose-100",
                    )}>
                      {leave.status === 'approved' && <CheckCircle2 className="w-3 h-3" />}
                      {leave.status === 'pending' && <Clock className="w-3 h-3" />}
                      {leave.status === 'rejected' && <XCircle className="w-3 h-3" />}
                      <span>{leave.status}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <button className="text-xs font-bold text-primary hover:text-primary-dark transition-colors px-3 py-1.5 bg-blue-50 rounded-lg border border-blue-100">View Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
