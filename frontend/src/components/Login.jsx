import React, { useState } from 'react';
import { User, Lock, IndianRupee, ShieldCheck } from 'lucide-react';

const Login = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState('Dad');

  const roles = [
    { name: 'Dad', icon: '👨‍💼', desc: 'Admin Access', color: 'border-blue-500/50 bg-blue-500/10' },
    { name: 'Mom', icon: '👩‍💼', desc: 'Admin Access', color: 'border-rose-500/50 bg-rose-500/10' },
    { name: 'Son', icon: '👦', desc: 'Viewer Access', color: 'border-emerald-500/50 bg-emerald-500/10' },
    { name: 'Daughter', icon: '👧', desc: 'Viewer Access', color: 'border-amber-500/50 bg-amber-500/10' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    // Pass the selected user back to App.js
    onLogin({ name: selectedRole, role: selectedRole === 'Dad' || selectedRole === 'Mom' ? 'Admin' : 'Viewer' });
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo/Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-blue-600 mb-4 shadow-xl shadow-blue-900/20">
            <IndianRupee className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">Family Hub</h1>
          <p className="text-slate-500 font-medium mt-2">Choose your profile to continue</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 rounded-[3rem] p-8 shadow-2xl">
          <div className="grid grid-cols-2 gap-4 mb-8">
            {roles.map((r) => (
              <button
                key={r.name}
                type="button"
                onClick={() => setSelectedRole(r.name)}
                className={`p-4 rounded-3xl border-2 transition-all flex flex-col items-center text-center ${
                  selectedRole === r.name 
                  ? `${r.color} border-current ring-2 ring-white/10` 
                  : 'border-slate-800 hover:border-slate-700 bg-slate-950/50'
                }`}
              >
                <span className="text-2xl mb-2">{r.icon}</span>
                <span className="text-white font-bold text-sm">{r.name}</span>
                <span className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mt-1">{r.desc}</span>
              </button>
            ))}
          </div>

          <div className="space-y-4">
             <div className="relative">
                <Lock className="absolute left-4 top-4 text-slate-600" size={18} />
                <input 
                  type="password" 
                  placeholder="Enter Pin (Try 1234)" 
                  className="w-full bg-slate-950 border-2 border-slate-800 rounded-2xl p-4 pl-12 text-white outline-none focus:border-blue-500 font-medium"
                />
             </div>

             <button 
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-500 py-5 rounded-2xl text-white font-black uppercase tracking-widest text-sm shadow-xl shadow-blue-900/20 transition-all transform active:scale-95 flex items-center justify-center space-x-2"
              >
                <ShieldCheck size={20} />
                <span>Access Dashboard</span>
              </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;