import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { 
  LayoutDashboard, 
  UserCircle, 
  BookOpen, 
  CheckSquare, 
  GraduationCap, 
  ClipboardList, 
  MessageSquare, 
  Calendar, 
  Palmtree, 
  FileText, 
  LogOut, 
  Bell, 
  Settings,
  FolderKanban,
  Library,
  MessageCircleQuestion,
  Menu,
  X
} from 'lucide-react';
import { cn } from '../lib/utils';
import { mockTeacher } from '../mockData';

const navItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Profile', path: '/profile', icon: UserCircle },
  { name: 'Classes', path: '/subjects', icon: BookOpen },
  { name: 'Exams', path: '/exams', icon: GraduationCap },
  { name: 'Assignments', path: '/assignments', icon: ClipboardList },
  { name: 'Messages', path: '/messages', icon: MessageSquare },
  { name: 'Timetable', path: '/timetable', icon: Calendar },
  { name: 'Holidays', path: '/holidays', icon: Palmtree },
  { name: 'Leaves', path: '/leaves', icon: LogOut },
  { name: 'Announcements', path: '/announcements', icon: Bell },
  { name: 'Resources', path: '/resources', icon: Library },
  { name: 'Books', path: '/books', icon: BookOpen },
  { name: 'Projects', path: '/projects', icon: FolderKanban },
  { name: 'Feedback', path: '/feedback', icon: MessageCircleQuestion },
];

export default function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-page-bg flex text-slate-800 font-sans">
      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-sidebar text-slate-300 flex flex-col flex-shrink-0 transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 border-r border-slate-800",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="h-full flex flex-col">
          <div className="p-6 flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-primary/20">
              E
            </div>
            <span className="text-xl font-bold text-white tracking-tight">EduPortal</span>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-6 custom-scrollbar scrollbar-hide">
            <div className="space-y-1">
              <p className="px-3 py-2 text-[10px] uppercase tracking-wider text-slate-500 font-bold">General</p>
              {navItems.slice(0, 2).map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsSidebarOpen(false)}
                  className={({ isActive }) => cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group text-sm font-medium",
                    isActive 
                      ? "bg-primary text-white shadow-md shadow-primary/10" 
                      : "text-slate-400 hover:bg-sidebar-accent hover:text-slate-100"
                  )}
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </NavLink>
              ))}
            </div>

            <div className="space-y-1">
              <p className="px-3 py-2 text-[10px] uppercase tracking-wider text-slate-500 font-bold">Academic</p>
              {navItems.slice(2, 8).map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsSidebarOpen(false)}
                  className={({ isActive }) => cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group text-sm font-medium",
                    isActive 
                      ? "bg-primary text-white shadow-md shadow-primary/10" 
                      : "text-slate-400 hover:bg-sidebar-accent hover:text-slate-100"
                  )}
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.name}</span>
                  {item.name === 'Messages' && (
                    <span className="ml-auto bg-red-500 text-[10px] px-1.5 py-0.5 rounded-full text-white">4</span>
                  )}
                </NavLink>
              ))}
            </div>

            <div className="space-y-1">
              <p className="px-3 py-2 text-[10px] uppercase tracking-wider text-slate-500 font-bold">Resources</p>
              {navItems.slice(11, 14).map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsSidebarOpen(false)}
                  className={({ isActive }) => cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group text-sm font-medium",
                    isActive 
                      ? "bg-primary text-white shadow-md shadow-primary/10" 
                      : "text-slate-400 hover:bg-sidebar-accent hover:text-slate-100"
                  )}
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </NavLink>
              ))}
            </div>

            <div className="space-y-1">
              <p className="px-3 py-2 text-[10px] uppercase tracking-wider text-slate-500 font-bold">Admin & More</p>
              {[navItems[8], navItems[9], navItems[10]].map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsSidebarOpen(false)}
                  className={({ isActive }) => cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group text-sm font-medium",
                    isActive 
                      ? "bg-primary text-white shadow-md shadow-primary/10" 
                      : "text-slate-400 hover:bg-sidebar-accent hover:text-slate-100"
                  )}
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </NavLink>
              ))}
            </div>
          </nav>

          <div className="p-4 bg-slate-900/50 border-t border-slate-800">
            <div className="flex items-center space-x-3 p-2">
              <img 
                src={mockTeacher.photo} 
                className="w-9 h-9 rounded-full border-2 border-slate-700 object-cover" 
                alt="Profile"
              />
              <div className="flex-1 overflow-hidden">
                <p className="text-xs font-semibold text-white truncate">{mockTeacher.name}</p>
                <p className="text-[10px] text-slate-500 font-medium truncate uppercase tracking-tighter">{mockTeacher.dept}</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 px-6 lg:px-8 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-slate-50 rounded-lg text-slate-600"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-slate-900 tracking-tight">Teacher Console</h1>
              <span className="text-slate-300 hidden md:inline">/</span>
              <span className="text-slate-500 text-sm hidden md:inline font-medium">Term 2 (2024)</span>
            </div>
          </div>

          <div className="flex items-center gap-4 lg:gap-6">
            <div className="hidden lg:flex items-center bg-slate-100 rounded-md px-3 py-1.5">
              <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest leading-none">AY: 2024-25</span>
            </div>
            
            <div className="flex items-center gap-2">
              <button className="relative p-2 text-slate-400 hover:bg-slate-50 rounded-lg transition-colors group">
                <Bell className="w-5 h-5 group-hover:text-primary transition-colors" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
              </button>
              <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg transition-colors group">
                <Settings className="w-5 h-5 group-hover:text-primary transition-colors" />
              </button>
            </div>
            
            <div className="hidden sm:flex items-center gap-3 pl-4 border-l border-slate-200">
              <div className="text-right">
                <p className="text-xs font-bold text-slate-900 leading-none">Sarah Jenkins</p>
                <p className="text-[10px] text-slate-500 font-medium">Mathematics Faculty</p>
              </div>
              <img src={mockTeacher.photo} className="w-8 h-8 rounded-lg object-cover" />
            </div>
          </div>
        </header>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
