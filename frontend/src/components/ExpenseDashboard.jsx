import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { 
  Plus, X, IndianRupee, TrendingUp, TrendingDown, 
  Settings as Config, Save, Loader2, Trash2, 
  ArrowUpRight, ArrowDownLeft, ChevronRight 
} from 'lucide-react';

const API_BASE = 'http://localhost:5000/api';

const ExpenseDashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [manualIncome, setManualIncome] = useState(0);
  const [startingBalance, setStartingBalance] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const [formData, setFormData] = useState({ 
    title: '', amount: '', category: 'Food', paidBy: 'Dad',
    date: new Date().toISOString().split('T')[0] 
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [e, s] = await Promise.all([
          axios.get(`${API_BASE}/expenses`),
          axios.get(`${API_BASE}/settings`)
        ]);
        setTransactions(e.data);
        setManualIncome(s.data.monthlyIncome || 0);
        setStartingBalance(s.data.startingBalance || 0);
      } catch (err) { console.error("Sync Error"); }
      finally { setLoading(false); }
    };
    fetchData();
  }, []);

  const stats = useMemo(() => {
    const totalExp = transactions.reduce((acc, t) => acc + Math.abs(t.amount), 0);
    const bal = (startingBalance + manualIncome) - totalExp;
    return { income: manualIncome, expenses: totalExp, balance: bal, isHealthy: bal > 0 };
  }, [transactions, manualIncome, startingBalance]);

  const handleAdd = async (e) => {
    e.preventDefault();
    const payload = { ...formData, amount: -Math.abs(formData.amount), icon: '💸' };
    const res = await axios.post(`${API_BASE}/expenses`, payload);
    setTransactions([res.data, ...transactions]);
    setIsModalOpen(false);
    setFormData({ ...formData, title: '', amount: '' });
  };

  const saveConfig = async () => {
    await axios.post(`${API_BASE}/settings`, { monthlyIncome: manualIncome, startingBalance: startingBalance });
    setShowSettings(false);
  };

  const delExp = async (id) => {
    await axios.delete(`${API_BASE}/expenses/${id}`);
    setTransactions(transactions.filter(t => t._id !== id));
  };

  const fmt = (v) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(v);

  if (loading) return (
    <div className="h-screen w-full flex items-center justify-center bg-[#050505]">
      <Loader2 className="animate-spin text-blue-500" size={32} />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#050505] text-slate-300 font-sans selection:bg-blue-500/30">
      <div className="max-w-5xl mx-auto px-2 py-5 space-y-10">
        
        {/* --- NAVBAR --- */}
        <header className="flex justify-between items-center bg-white/5 backdrop-blur-md p-5 rounded-[2rem] border border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
              <IndianRupee className="text-white" size={20} />
            </div>
            <div>
              
              <p className="text-[16px] font-bold text-slate-500 uppercase tracking-widest mt-1">Money!</p>
            </div>
          </div>
          <button onClick={() => setShowSettings(!showSettings)} className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 text-slate-400 transition-all">
            <Config size={20} />
          </button>
        </header>

        {/* --- SETTINGS PANEL --- */}
        {showSettings && (
          <section className="bg-slate-900/40 border border-white/5 p-8 rounded-[2.5rem] backdrop-blur-xl animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="space-y-3">
                <label className="text-xs font-black uppercase text-slate-500 tracking-widest ml-1">Monthly Allowance</label>
                <input type="number" className="w-full bg-black/40 border border-white/10 p-5 rounded-2xl text-white text-xl font-bold focus:border-blue-500 transition-all outline-none" value={manualIncome} onChange={e => setManualIncome(Number(e.target.value))} />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black uppercase text-slate-500 tracking-widest ml-1">Vault Start Balance</label>
                <input type="number" className="w-full bg-black/40 border border-white/10 p-5 rounded-2xl text-white text-xl font-bold focus:border-blue-500 transition-all outline-none" value={startingBalance} onChange={e => setStartingBalance(Number(e.target.value))} />
              </div>
            </div>
            <button onClick={saveConfig} className="w-full bg-white text-black font-black py-5 rounded-2xl flex items-center justify-center gap-2 hover:bg-blue-50 transition-all shadow-xl shadow-white/5 uppercase text-xs tracking-widest">
              <Save size={18} /> Synchronize Cloud
            </button>
          </section>
        )}

        {/* --- METRIC CARDS --- */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-600 p-8 rounded-[2.5rem] shadow-2xl shadow-blue-600/20 relative overflow-hidden group border border-white/20">
            <div className="flex justify-between items-start relative z-10">
              <span className="text-blue-100 text-[10px] font-black uppercase tracking-tighter">Current Balance</span>
              <div className="bg-white/20 p-1.5 rounded-lg backdrop-blur-md">
                {stats.isHealthy ? <ArrowUpRight size={16} className="text-emerald-300" /> : <ArrowDownLeft size={16} className="text-rose-300 animate-pulse" />}
              </div>
            </div>
            <h2 className="text-2xl font-black text-white mt-4 tracking-tighter relative z-10">{fmt(stats.balance)}</h2>
            <IndianRupee size={150} className="absolute -bottom-10 -right-10 text-white/10 rotate-12 group-hover:rotate-0 transition-transform duration-700" />
          </div>

          <div className="bg-[#0A0A0A] border border-white/5 p-8 rounded-[2.5rem] flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Total Income</p>
              <TrendingUp className="text-emerald-500/50" size={20} />
            </div>
            <div className="mt-6 flex items-end gap-2">
              <h2 className="text-2xl font-black text-white">{fmt(stats.income)}</h2>
              <div className="flex items-center text-emerald-500 text-[10px] font-black mb-1 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
                <ArrowUpRight size={10} /> IN
              </div>
            </div>
          </div>

          <div className="bg-[#0A0A0A] border border-white/5 p-8 rounded-[2.5rem] flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Spent Monthly</p>
              <TrendingDown className="text-rose-500/50" size={20} />
            </div>
            <div className="mt-6 flex items-end gap-2">
              <h2 className="text-2xl font-black text-white">{fmt(stats.expenses)}</h2>
              <div className="flex items-center text-rose-500 text-[10px] font-black mb-1 bg-rose-500/10 px-2 py-0.5 rounded-md border border-rose-500/20">
                <ArrowDownLeft size={10} /> OUT
              </div>
            </div>
          </div>
        </section>

        {/* --- LEDGER --- */}
        <section className="bg-[#0A0A0A] border border-white/5 rounded-[3rem] overflow-hidden shadow-2xl">
          <div className="p-10 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
            <h3 className="text-white font-black text-2xl tracking-tighter italic uppercase">Transaction History</h3>
            <button onClick={() => setIsModalOpen(true)} className="bg-white text-black px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:scale-105 transition-transform">
              <Plus size={18} strokeWidth={3} /> New Entry
            </button>
          </div>
          <div className="divide-y divide-white/5 max-h-[500px] overflow-y-auto">
            {transactions.map(t => {
              const isNeg = t.amount < 0;
              return (
                <div key={t._id} className="p-8 flex items-center justify-between group hover:bg-white/[0.03] transition-all">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-white/[0.03] border border-white/5 rounded-[1.5rem] flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                      {t.icon}
                    </div>
                    <div>
                      <p className="text-white font-black text-lg group-hover:text-blue-400 transition-colors">{t.title}</p>
                      <p className="text-slate-600 text-[10px] font-black uppercase tracking-widest mt-1 flex items-center gap-2">
                        {t.category} <span className="w-1 h-1 bg-slate-800 rounded-full"></span> {t.paidBy}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-xl border ${isNeg ? 'bg-rose-500/10 border-rose-500/20 text-rose-500' : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500'}`}>
                        {isNeg ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
                      </div>
                      <div className="text-right">
                        <p className={`text-xl font-black ${isNeg ? 'text-white' : 'text-emerald-400'}`}>{fmt(Math.abs(t.amount))}</p>
                        <p className="text-slate-700 text-[10px] font-black uppercase tracking-tighter mt-1">{t.date}</p>
                      </div>
                    </div>
                    <button onClick={() => delExp(t._id)} className="p-3 text-slate-800 hover:text-rose-500 transition-all opacity-0 group-hover:opacity-100"><Trash2 size={20}/></button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* --- MODAL --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl p-6">
          <div className="bg-[#111] w-full max-w-md rounded-[3.5rem] p-12 border border-white/10 space-y-8 animate-in zoom-in-95 duration-300">
            <div className="flex justify-between items-center">
              <h2 className="text-white font-black text-3xl tracking-tighter italic">LOG EXPENSE</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-500 hover:text-white"><X size={28}/></button>
            </div>
            <form onSubmit={handleAdd} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[16px] font-black text-slate-600 uppercase  ml-1">Purpose</label>
                <input placeholder="Ex: Grocery Shopping" required className="w-full bg-black border border-white/10 p-5 rounded-2xl text-white  outline-none focus:border-blue-500" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})}/>
              </div>
              <div className="space-y-2">
                <label className="text-[16px] font-black text-slate-600 uppercase  ml-1">Amount</label>
                <div className="relative">
            
                  <input placeholder="0.00" type="number" required className="w-full bg-black border border-white/10 p-5 pl-14 rounded-2xl text-white font-black text-2xl outline-none focus:border-blue-500" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})}/>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <select className="bg-black border border-white/10 p-5 rounded-2xl text-white  outline-none appearance-none" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}><option>Food</option><option>Rent</option><option>Travel</option><option>Utilities</option></select>
                <select className="bg-black border border-white/10 p-5 rounded-2xl text-white  outline-none appearance-none" value={formData.paidBy} onChange={e => setFormData({...formData, paidBy: e.target.value})}><option>Dad</option><option>Mom</option><option>Son</option></select>
              </div>
              <button type="submit" className="w-full bg-blue-600 py-3 rounded-[2rem] text-white font-black uppercase  text-lg shadow-2xl shadow-blue-600/30 hover:scale-[1.02] transition-transform">Save Transaction</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExpenseDashboard;