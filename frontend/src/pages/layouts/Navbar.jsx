import React from 'react';
import { useLocation } from 'react-router-dom';
import { Bell, User, Search } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  const getTitle = () => {
    const path = location.pathname.split('/')[1];
    if (!path || path === 'dashboard') return 'Dashboard';
    return path.charAt(0).toUpperCase() + path.slice(1);
  };

  return (
    <header className="h-20 border-b border-slate-800 bg-slate-950/50 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-40">
      <h2 className="text-xl font-semibold text-white tracking-tight">
        {getTitle()}
      </h2>

      <div className="flex items-center space-x-5">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-2.5 text-slate-500" size={18} />
          <input 
            type="text" 
            placeholder="Search..." 
            className="bg-slate-900 border border-slate-800 rounded-xl py-2 pl-10 pr-4 text-sm text-slate-300 focus:outline-none focus:border-blue-500 w-64 transition-all"
          />
        </div>

        <button className="relative p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all">
          <Bell size={20} />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-slate-950"></span>
        </button>

        <div className="flex items-center space-x-3 pl-4 border-l border-slate-800">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-white">Family Admin</p>
            <p className="text-[10px] text-slate-500 font-medium uppercase">Premium</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white border-2 border-slate-800 cursor-pointer">
            <User size={20} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;