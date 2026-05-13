import React from 'react';
import { Mail, Phone, MapPin, Briefcase, Calendar, Award, User, Edit3 } from 'lucide-react';
import { mockTeacher } from '../mockData';

export default function Profile() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        {/* Cover */}
        <div className="h-40 bg-gradient-to-br from-primary to-indigo-800 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
          <button className="absolute top-4 right-4 bg-white/10 backdrop-blur-md text-white border border-white/20 px-4 py-2 rounded-lg hover:bg-white/20 transition-all flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
            <Edit3 className="w-3.5 h-3.5" /> Edit Profile
          </button>
        </div>
        
        <div className="px-8 pb-8 relative">
          {/* Avatar */}
          <div className="absolute -top-16 left-8">
            <img 
              src={mockTeacher.photo} 
              alt={mockTeacher.name} 
              className="w-32 h-32 rounded-2xl border-4 border-white shadow-2xl object-cover"
            />
          </div>

          <div className="pt-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900">{mockTeacher.name}</h2>
              <p className="text-primary font-bold text-sm tracking-wide uppercase mt-1">{mockTeacher.dept}</p>
            </div>
            <div className="flex bg-slate-50 p-1 rounded-xl border border-slate-100 shadow-inner">
              <button className="px-4 py-1.5 bg-white rounded-lg shadow-sm text-[10px] font-bold uppercase tracking-widest text-slate-600">Public Profile</button>
              <button className="px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-600">Account Settings</button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="flex items-center gap-3 text-slate-500">
              <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center border border-slate-100">
                <Mail className="w-4 h-4 text-slate-400" />
              </div>
              <span className="text-sm font-semibold truncate tracking-tight">{mockTeacher.email}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-500">
              <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center border border-slate-100">
                <Phone className="w-4 h-4 text-slate-400" />
              </div>
              <span className="text-sm font-semibold tracking-tight">{mockTeacher.phone}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-500">
              <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center border border-slate-100">
                <MapPin className="w-4 h-4 text-slate-400" />
              </div>
              <span className="text-sm font-semibold tracking-tight">Main Campus, Wing B</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <section className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
            <h3 className="text-sm font-bold mb-6 flex items-center gap-2 uppercase tracking-widest text-slate-400">
              <User className="w-4 h-4 text-primary" />
              Professional Bio
            </h3>
            <p className="text-slate-600 leading-relaxed text-sm font-medium">
              {mockTeacher.bio}
            </p>
          </section>

          <section className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold mb-8 flex items-center gap-2 uppercase tracking-widest text-slate-400">
              <Award className="w-4 h-4 text-orange-500" />
              Core Accomplishments
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { year: '2023', title: 'Excellence in Mathematics Award', org: 'Standardized Board' },
                { year: '2021', title: 'Top 10 Innovators in EdTech', org: 'Regional Council' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-5 rounded-xl bg-slate-50/50 border border-slate-100 group hover:border-primary/20 transition-all">
                  <div className="font-black text-slate-300 text-2xl tabular-nums group-hover:text-primary/20 transition-colors">{item.year}</div>
                  <div>
                    <h4 className="font-bold text-xs text-slate-800 tracking-tight">{item.title}</h4>
                    <p className="text-[10px] font-bold text-slate-400 uppercase mt-1 tracking-tighter">{item.org}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-xs font-bold mb-6 flex items-center gap-2 uppercase tracking-widest text-slate-400">
              <Briefcase className="w-4 h-4 text-primary" />
              Administrative
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between text-xs py-2 border-b border-slate-50">
                <span className="text-slate-400 font-bold uppercase tracking-tighter">Staff ID</span>
                <span className="font-black text-slate-700">{mockTeacher.id}</span>
              </div>
              <div className="flex justify-between text-xs py-2 border-b border-slate-50">
                <span className="text-slate-400 font-bold uppercase tracking-tighter">Hired On</span>
                <span className="font-black text-slate-700">07/2018</span>
              </div>
              <div className="flex justify-between text-xs py-2">
                <span className="text-slate-400 font-bold uppercase tracking-tighter">Tenure</span>
                <span className="font-black text-primary">Senior</span>
              </div>
            </div>
          </section>

          <section className="bg-slate-900 p-6 rounded-xl text-white shadow-xl shadow-slate-200 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-primary/30 transition-colors" />
            <h3 className="font-bold text-xs uppercase tracking-widest text-slate-400 mb-6">Service Summary</h3>
            <div className="grid grid-cols-2 gap-4 relative z-10">
              <div className="bg-white/10 backdrop-blur-sm p-3 rounded-lg border border-white/10">
                <p className="text-[9px] uppercase font-bold text-slate-400 tracking-widest mb-1">Leaves</p>
                <p className="text-xl font-black tabular-nums">12</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-3 rounded-lg border border-white/10">
                <p className="text-[9px] uppercase font-bold text-slate-400 tracking-widest mb-1">Sessions</p>
                <p className="text-xl font-black tabular-nums">1.2k</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
