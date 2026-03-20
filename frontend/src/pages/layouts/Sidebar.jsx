import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, Calendar, Image, Heart, Wallet, Bell, 
  FileText, LogOut, Plus, Activity, CheckSquare 
} from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { icon: <Home size={20} />, label: 'Dashboard', path: '/dashboard', color: 'text-blue-400' },
    { icon: <CheckSquare size={20} />, label: 'Tasks', path: '/tasks', color: 'text-emerald-400' },
    { icon: <Activity size={20} />, label: 'Health', path: '/health', color: 'text-red-400' },
    { icon: <Calendar size={20} />, label: 'Calendar', path: '/calendar', color: 'text-orange-400' },
    { icon: <Wallet size={20} />, label: 'Expenses', path: '/expenses', color: 'text-amber-400' },
    { icon: <Bell size={20} />, label: 'Reminders', path: '/reminders', color: 'text-cyan-400' },
    { icon: <FileText size={20} />, label: 'Documents', path: '/documents', color: 'text-indigo-400' },
    { icon: <Image size={20} />, label: 'Photos', path: '/photos', color: 'text-purple-400' },
    { icon: <Heart size={20} />, label: 'Memories', path: '/memories', color: 'text-rose-400' },
  ];

  const familyMembers = [
    { initial: 'D', color: 'bg-blue-600' },
    { initial: 'M', color: 'bg-rose-500' },
    { initial: 'S', color: 'bg-emerald-500' },
    { initial: 'D', color: 'bg-amber-500' },
  ];

  return (
    <aside className="w-64 h-screen bg-slate-950 border-r border-slate-800 flex flex-col fixed left-0 top-0 z-50 shadow-2xl">
      <div className="p-6 flex items-center space-x-3 border-b border-slate-800">
        <div className="bg-blue-600 p-2 rounded-lg text-white">
          <Home size={20} fill="white" />
        </div>
        <h1 className="text-xl font-medium text-white tracking-tight">Family Hub</h1>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        {menuItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            className={({ isActive }) => `
              flex items-center group px-4 py-3 rounded-xl transition-all
              ${isActive ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
            `}
          >
            {({ isActive }) => (
              <>
                <span className={`${isActive ? item.color : 'text-slate-500'} group-hover:${item.color} transition-transform group-hover:scale-110`}>
                  {item.icon}
                </span>
                <span className="ml-4 font-medium">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 bg-slate-950 border-t border-slate-800">
        <div className="flex items-center space-x-[-8px] mb-6 px-2">
          {familyMembers.map((m, i) => (
            <div key={i} className={`w-8 h-8 rounded-full ${m.color} border-2 border-slate-950 flex items-center justify-center text-[10px] font-medium text-white`}>
              {m.initial}
            </div>
          ))}
          <button className="w-8 h-8 rounded-full bg-slate-800 border-2 border-slate-950 flex items-center justify-center text-slate-400 hover:bg-slate-700">
            <Plus size={12} />
          </button>
        </div>

        <button className="flex items-center w-full px-4 py-3 text-red-400 bg-red-500/10 hover:bg-red-500 hover:text-white rounded-xl transition-all group">
          <LogOut size={18} />
          <span className="ml-4 font-medium text-sm">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;