
import React from 'react';
import { Sidebar } from '../components/Sidebar';
import { GlassCard } from '../components/GlassCard';

interface FinancingProps {
  onNavigate: (page: any) => void;
}

export const Financing: React.FC<FinancingProps> = ({ onNavigate }) => {
  const ops = [
    { 
      title: 'SBIR Phase I Grant', 
      agency: 'National Science Foundation (NSF)', 
      type: 'Grant', 
      amount: 'Up to $275,000', 
      deadline: 'Oct 15, 2023',
      match: 'High Match'
    },
    { 
      title: '7(a) Loan Program', 
      agency: 'Small Business Admin (SBA)', 
      type: 'Loan', 
      amount: 'Up to $5,000,000', 
      deadline: 'Rolling',
      match: 'Verified'
    },
    { 
      title: 'Rural Energy Program', 
      agency: 'Dept. of Energy (DOE)', 
      type: 'Grant', 
      amount: 'Up to $500,000', 
      deadline: '3 Days Left',
      match: 'Closing Soon'
    }
  ];

  return (
    <div className="flex h-screen bg-background-light dark:bg-background-dark overflow-hidden">
      <Sidebar onNavigate={onNavigate} activePage="financing" />
      
      <main className="flex-1 overflow-y-auto mesh-gradient p-6 md:p-10">
        <div className="max-w-7xl mx-auto space-y-10">
          <header className="space-y-6">
            <h1 className="text-4xl font-black text-text-dark dark:text-white tracking-tight">Find Financing for Your Business</h1>
            <p className="text-lg text-gray-500 max-w-2xl leading-relaxed">Search for government grants, contracts, and SBA loan information tailored to your industry.</p>
            
            <div className="glass h-14 w-full max-w-3xl rounded-2xl border border-white/40 flex items-stretch p-1 group focus-within:ring-2 focus-within:ring-primary transition-all">
               <div className="flex items-center justify-center px-4 text-gray-400 group-focus-within:text-primary">
                 <span className="material-symbols-outlined">search</span>
               </div>
               <input 
                type="text" 
                placeholder="Search by keywords (e.g., 'biotech', 'rural development')..." 
                className="flex-1 bg-transparent border-none outline-none text-sm font-medium placeholder-gray-400"
               />
               <button className="bg-primary text-background-dark px-8 rounded-xl font-black text-sm">Search</button>
            </div>

            <div className="flex gap-3 flex-wrap">
               {['All', 'Grants', 'Loans', 'Closing Soon'].map((tag, i) => (
                 <button key={tag} className={`px-4 py-1.5 glass rounded-xl text-xs font-bold border ${i === 0 ? 'border-primary/40 text-primary' : 'border-white/20 text-gray-500'}`}>
                   {tag}
                 </button>
               ))}
            </div>
          </header>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
             {/* Left Column: Filters */}
             <aside className="lg:col-span-3 space-y-6 lg:sticky lg:top-10">
                <GlassCard className="p-6 border border-white/40 space-y-6">
                   <div className="flex justify-between items-center border-b border-white/10 pb-4">
                      <h3 className="text-lg font-black">Filters</h3>
                      <button className="text-xs text-primary font-bold">Reset</button>
                   </div>
                   
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Federal Agency</label>
                      <select className="w-full glass border border-white/20 rounded-xl p-3 text-sm font-bold outline-none cursor-pointer">
                        <option>All Agencies</option>
                        <option>NSF</option>
                        <option>SBA</option>
                        <option>DOE</option>
                      </select>
                   </div>

                   <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Amount Range</label>
                      <input type="range" className="w-full accent-primary h-1 bg-gray-200 dark:bg-white/10 rounded-full" />
                      <div className="flex justify-between text-[10px] font-black text-gray-400">
                        <span>$0</span>
                        <span>$1M+</span>
                      </div>
                   </div>
                </GlassCard>

                <div className="p-6 bg-primary/10 rounded-3xl border border-primary/20 space-y-3">
                   <div className="flex items-center gap-2 text-primary">
                      <span className="material-symbols-outlined text-xl">lightbulb</span>
                      <h4 className="font-bold text-sm">Need Help?</h4>
                   </div>
                   <p className="text-xs text-gray-600 leading-relaxed">Our AI experts can help you navigate the application process.</p>
                   <button className="text-xs font-black text-primary hover:underline">Get Assistance →</button>
                </div>
             </aside>

             {/* Right Column: List */}
             <div className="lg:col-span-9 space-y-6">
                <div className="flex justify-between items-center px-2">
                   <h3 className="text-lg font-black">145 Opportunities Found</h3>
                   <div className="flex items-center gap-2 text-xs font-bold text-gray-400">
                      Sort by: <span className="text-text-dark dark:text-white cursor-pointer hover:text-primary">Relevance</span>
                   </div>
                </div>

                {ops.map((op, i) => (
                  <GlassCard key={i} className="p-8 border border-white/40 group hover:border-primary/40 hover:-translate-y-1 transition-all duration-500">
                    <div className="flex flex-col md:flex-row gap-8">
                       <div className="flex-1 space-y-4">
                          <div className="flex items-center gap-3">
                             <span className={`px-3 py-1 glass rounded-full text-[10px] font-black ${op.type === 'Grant' ? 'text-primary border-primary/20' : 'text-purple-400 border-purple-400/20'} uppercase`}>
                               {op.type}
                             </span>
                             <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">•</span>
                             <span className="text-[10px] font-black text-emerald-500 flex items-center gap-1">
                               <span className="material-symbols-outlined text-sm">stars</span>
                               {op.match}
                             </span>
                          </div>
                          <h3 className="text-2xl font-black group-hover:text-primary transition-colors">{op.title}</h3>
                          <div className="flex items-center gap-2 text-sm text-gray-500">
                             <img src={`https://picsum.photos/seed/${i}/40/40`} className="w-6 h-6 rounded-full border border-white/20" alt="" />
                             {op.agency}
                          </div>
                          
                          <div className="grid grid-cols-2 gap-8 pt-4 border-t border-white/10">
                             <div className="space-y-1">
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Amount</p>
                                <p className="text-sm font-bold">{op.amount}</p>
                             </div>
                             <div className="space-y-1">
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Deadline</p>
                                <p className={`text-sm font-bold ${op.deadline.includes('Days') ? 'text-red-500' : ''}`}>{op.deadline}</p>
                             </div>
                          </div>
                       </div>
                       <div className="md:w-48 flex flex-row md:flex-col justify-end gap-3">
                          <button className="flex-1 md:flex-none py-3 bg-primary text-background-dark rounded-2xl font-black text-sm shadow-xl shadow-primary/20 hover:scale-105 transition-all">
                             Apply Now
                          </button>
                          <button className="flex-1 md:flex-none py-3 glass rounded-2xl border border-white/20 font-bold text-sm hover:bg-white/10 transition-all">
                             Details
                          </button>
                       </div>
                    </div>
                  </GlassCard>
                ))}
             </div>
          </div>
        </div>
      </main>
    </div>
  );
};
