import React, { useState } from 'react';
import { Users, Check, X, ArrowLeft, ChevronRight, School, GraduationCap, Search, BookOpen, ArrowRight, Library, CheckSquare } from 'lucide-react';
import { mockStudents, mockSubjects } from '../mockData';
import { cn } from '../lib/utils';

export default function Subjects() {
  const [selectedClass, setSelectedClass] = useState<number | null>(null);
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'attendance' | 'subjects'>('attendance');
  const [attendance, setAttendance] = useState<Record<string, 'present' | 'absent' | null>>(
    mockStudents.reduce((acc, student) => ({ ...acc, [student.id]: null }), {})
  );

  const classes = Array.from({ length: 10 }, (_, i) => i + 1);
  const sections = ['A', 'B', 'C', 'D'];

  const handleAttendance = (studentId: string, status: 'present' | 'absent') => {
    setAttendance(prev => ({
      ...prev,
      [studentId]: prev[studentId] === status ? null : status
    }));
  };

  const resetSelection = () => {
    setSelectedSection(null);
    setSelectedClass(null);
    setActiveTab('attendance');
  };

  return (
    <div 
      className="animate-in slide-in-from-right-8 duration-700 bg-white shadow-2xl rounded-[2.5rem] border border-slate-200 overflow-hidden flex flex-col"
      style={{ width: '987.6px', height: '461.6px' }}
    >
      {/* Header */}
      <div 
        className="bg-slate-900 text-white px-8 py-4 flex items-center justify-between shrink-0"
        style={{ width: '886px', height: '72px' }}
      >
        <div className="flex items-center gap-4">
          {(selectedClass || selectedSection) && (
            <button 
              onClick={() => selectedSection ? setSelectedSection(null) : setSelectedClass(null)}
              className="p-2 hover:bg-white/10 rounded-xl transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <div>
            <h2 className="text-xl font-black uppercase tracking-tight">
              {selectedSection 
                ? `Class ${selectedClass} — Section ${selectedSection}`
                : selectedClass 
                ? `Class ${selectedClass} Sections`
                : "School Grade Levels"}
            </h2>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none mt-0.5">
              {selectedSection ? (activeTab === 'attendance' ? "Attendance Register" : "Subject Overview") : "Select Level to Manage"}
            </p>
          </div>
        </div>
        {!selectedClass ? (
          <div className="flex items-center gap-3">
             <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
             <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Term 2 Active</span>
          </div>
        ) : selectedSection && (
          <div className="flex bg-slate-800 rounded-xl p-1 shrink-0 overflow-hidden shadow-inner">
            <button
              onClick={() => setActiveTab('subjects')}
              className={cn(
                "px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all flex items-center gap-2",
                activeTab === 'subjects' ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-slate-400 hover:text-white"
              )}
            >
              <Library className="w-3 h-3" />
              Subjects
            </button>
            <button
              onClick={() => setActiveTab('attendance')}
              className={cn(
                "px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all flex items-center gap-2",
                activeTab === 'attendance' ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-slate-400 hover:text-white"
              )}
            >
              <CheckSquare className="w-3 h-3" />
              Attendance
            </button>
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-6 custom-scrollbar bg-slate-50/50">
        {!selectedClass ? (
          <div className="grid grid-cols-5 gap-4">
            {classes.map((cls) => (
              <button
                key={cls}
                onClick={() => setSelectedClass(cls)}
                className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col items-center justify-center text-center"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/5 text-primary flex items-center justify-center font-black text-2xl group-hover:scale-110 transition-transform mb-3">
                  {cls}
                </div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Class</p>
              </button>
            ))}
          </div>
        ) : !selectedSection ? (
          <div className="grid grid-cols-4 gap-6 px-4">
            {sections.map((section) => (
              <button
                key={section}
                onClick={() => setSelectedSection(section)}
                className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col items-center justify-center text-center relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-16 h-16 bg-primary opacity-[0.03] rounded-full -mr-4 -mt-4 transition-transform group-hover:scale-150" />
                <div className="w-16 h-16 rounded-[1.5rem] bg-blue-50 text-primary flex items-center justify-center font-black text-3xl shadow-lg shadow-blue-50/50 mb-4 transition-transform group-hover:rotate-6">
                  {section}
                </div>
                <h3 className="font-black text-slate-900 uppercase text-lg tracking-tight">Section {section}</h3>
                <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest mt-2">{30 + Math.floor(Math.random() * 5)} Students</p>
              </button>
            ))}
          </div>
        ) : activeTab === 'subjects' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mockSubjects.map((subject) => (
              <div key={subject.id} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-lg transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{subject.code}</span>
                </div>
                <h4 className="font-black text-lg text-slate-900 mb-1">{subject.name}</h4>
                <div className="flex items-center gap-3 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                  <span>Room: {subject.room}</span>
                  <span>•</span>
                  <span>{subject.grade}</span>
                </div>
                <div className="mt-6 pt-6 border-t border-slate-50 flex items-center justify-between">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-slate-200" />
                    ))}
                    <div className="w-6 h-6 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[8px] font-black text-slate-400">
                      +28
                    </div>
                  </div>
                  <button className="p-2 hover:bg-slate-50 rounded-lg text-primary">
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm mb-6 flex items-center justify-between sticky top-0 z-10 backdrop-blur-sm bg-white/90">
              <div className="flex items-center gap-4">
                <Search className="w-5 h-5 text-slate-300" />
                <input 
                  type="text" 
                  placeholder="Filter students..." 
                  className="bg-transparent border-none text-sm font-medium focus:ring-0 w-64"
                />
              </div>
              <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest">
                <span className="text-emerald-600">Present: {Object.values(attendance).filter(v => v === 'present').length}</span>
                <span className="text-slate-300">|</span>
                <span className="text-rose-600">Absent: {Object.values(attendance).filter(v => v === 'absent').length}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {mockStudents.map((student) => (
                <div 
                  key={student.id} 
                  className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between group hover:border-primary/20 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center font-black text-slate-300 text-sm border border-slate-100 group-hover:text-primary transition-colors">
                      {student.rollNo}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 group-hover:text-primary transition-colors">{student.name}</p>
                      <p className="text-[10px] font-medium text-slate-400 uppercase tracking-widest">ID: #ST2024{student.rollNo}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleAttendance(student.id, 'present')}
                      className={cn(
                        "px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                        attendance[student.id] === 'present'
                          ? "bg-emerald-500 text-white shadow-lg shadow-emerald-200"
                          : "bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white"
                      )}
                    >
                      Present
                    </button>
                    <button
                      onClick={() => handleAttendance(student.id, 'absent')}
                      className={cn(
                        "px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                        attendance[student.id] === 'absent'
                          ? "bg-rose-500 text-white shadow-lg shadow-rose-200"
                          : "bg-rose-50 text-rose-600 hover:bg-rose-500 hover:text-white"
                      )}
                    >
                      Absent
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer / Stats bar */}
      <div className="bg-white border-t border-slate-100 px-8 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-slate-300" />
          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Academic Year 2026-2027</span>
        </div>
        {selectedSection && (
          <button 
            onClick={resetSelection}
            className="text-primary font-black text-[10px] uppercase tracking-[0.2em] hover:underline"
          >
            Submit Report
          </button>
        )}
      </div>
    </div>
  );
}
