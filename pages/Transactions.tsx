
import React, { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { GlassCard } from '../components/GlassCard';

interface TransactionsProps {
  onNavigate: (page: any) => void;
}

export const Transactions: React.FC<TransactionsProps> = ({ onNavigate }) => {
  const [selectedTx, setSelectedTx] = useState<any>(null);

  const txs = [
    { id: 1, name: 'Stripe Payout', date: 'Oct 24, 2023', category: 'Sales', account: 'Business Checking', amount: '+$1,200.00', icon: '🛍️', type: 'income' },
    { id: 2, name: 'Office Depot', date: 'Oct 23, 2023', category: 'Supplies', account: 'Credit Card', amount: '-$45.50', icon: '📎', type: 'expense' },
    { id: 3, name: 'Starbucks', date: 'Oct 23, 2023', category: 'Meals', account: 'Corporate Card', amount: '-$12.40', icon: '☕', type: 'expense' },
    { id: 4, name: 'AWS Services', date: 'Oct 22, 2023', category: 'Software', account: 'Credit Card', amount: '-$240.00', icon: '☁️', type: 'expense' },
    { id: 5, name: 'Consulting Fee', date: 'Oct 21, 2023', category: 'Services', account: 'Business Checking', amount: '+$3,500.00', icon: '💡', type: 'income' },
  ];

  return (
    <div className="flex h-screen bg-background-light dark:bg-background-dark overflow-hidden">
      <Sidebar onNavigate={onNavigate} activePage="transactions" />
      
      <main className="flex-1 overflow-hidden mesh-gradient flex relative">
        <div className="flex-1 p-6 md:p-10 overflow-y-auto">
          <div className="max-w-6xl mx-auto space-y-8">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl font-black text-text-dark dark:text-white tracking-tight">Transactions</h2>
                <p className="text-gray-500 dark:text-gray-400">Manage and track your financial movements</p>
              </div>
              <button className="bg-primary text-background-dark px-6 py-2.5 rounded-xl text-sm font-black shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px]">add</span>
                New Transaction
              </button>
            </header>

            {/* Quick Filter Bar */}
            <GlassCard className="p-4 border border-white/40 flex flex-wrap items-center justify-between gap-4">
               <div className="flex gap-2">
                  <button className="px-4 py-2 glass rounded-xl text-xs font-black border border-primary/30">All</button>
                  <button className="px-4 py-2 hover:bg-white/10 rounded-xl text-xs font-bold text-gray-500">Income</button>
                  <button className="px-4 py-2 hover:bg-white/10 rounded-xl text-xs font-bold text-gray-500">Expense</button>
               </div>
               <div className="relative">
                 <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">search</span>
                 <input type="text" placeholder="Search..." className="pl-10 pr-4 py-2 glass rounded-xl border-white/20 text-xs focus:ring-1 focus:ring-primary focus:border-transparent outline-none" />
               </div>
            </GlassCard>

            <div className="glass rounded-2xl border border-white/40 overflow-hidden">
               <table className="w-full text-left border-collapse">
                 <thead>
                   <tr className="border-b border-white/20 bg-white/10">
                     <th className="p-4 text-[10px] font-black uppercase text-gray-400 tracking-widest">Date</th>
                     <th className="p-4 text-[10px] font-black uppercase text-gray-400 tracking-widest">Description</th>
                     <th className="p-4 text-[10px] font-black uppercase text-gray-400 tracking-widest">Category</th>
                     <th className="p-4 text-[10px] font-black uppercase text-gray-400 tracking-widest text-right">Amount</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-white/10">
                   {txs.map((tx) => (
                     <tr 
                      key={tx.id} 
                      onClick={() => setSelectedTx(tx)}
                      className={`group cursor-pointer hover:bg-primary/5 transition-all ${selectedTx?.id === tx.id ? 'bg-primary/10' : ''}`}
                     >
                       <td className="p-4 text-xs font-bold text-gray-500">{tx.date}</td>
                       <td className="p-4">
                         <div className="flex items-center gap-3">
                           <div className="size-8 glass border border-white/20 rounded-lg flex items-center justify-center text-lg">{tx.icon}</div>
                           <div>
                              <p className="text-sm font-black text-text-dark dark:text-white">{tx.name}</p>
                              <p className="text-[10px] text-gray-400">{tx.account}</p>
                           </div>
                         </div>
                       </td>
                       <td className="p-4">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-black ${tx.type === 'income' ? 'bg-primary/10 text-primary-dark' : 'bg-purple-400/10 text-purple-500'}`}>
                             {tx.category}
                          </span>
                       </td>
                       <td className={`p-4 text-right font-black text-sm ${tx.type === 'income' ? 'text-primary' : 'text-red-400'}`}>
                         {tx.amount}
                       </td>
                     </tr>
                   ))}
                 </tbody>
               </table>
            </div>
          </div>
        </div>

        {/* Details Panel */}
        {selectedTx && (
          <aside className="w-[400px] h-full glass border-l border-white/20 animate-fade-in-left flex flex-col">
            <div className="p-6 border-b border-white/20 flex items-center justify-between">
               <h3 className="text-lg font-black tracking-tight">Transaction Details</h3>
               <button onClick={() => setSelectedTx(null)} className="text-gray-400 hover:text-red-500 transition-colors">
                  <span className="material-symbols-outlined">close</span>
               </button>
            </div>
            
            <div className="p-8 space-y-8 flex-1 overflow-y-auto">
               <div className="flex flex-col items-center justify-center py-10 glass border border-white/20 rounded-3xl border-dashed">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Total Amount</p>
                  <h4 className="text-4xl font-black text-text-dark dark:text-white tracking-tighter">{selectedTx.amount}</h4>
                  <span className="mt-4 px-3 py-1 glass rounded-full text-[10px] font-black text-primary border border-primary/20 uppercase">
                    {selectedTx.type}
                  </span>
               </div>

               <div className="space-y-6">
                 {[
                   { label: 'Date & Time', val: selectedTx.date + ', 10:42 AM', icon: 'calendar_today' },
                   { label: 'Description', val: selectedTx.name, icon: 'edit' },
                   { label: 'Account', val: selectedTx.account, icon: 'account_balance' }
                 ].map((field, i) => (
                   <div key={i} className="space-y-2">
                     <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">{field.label}</label>
                     <div className="flex items-center gap-3 px-4 py-3 glass rounded-2xl border border-white/20 text-sm font-bold">
                        <span className="material-symbols-outlined text-gray-400 text-lg">{field.icon}</span>
                        {field.val}
                     </div>
                   </div>
                 ))}

                 <div className="space-y-2 pt-4">
                    <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Attachment</label>
                    <div className="glass rounded-2xl border border-white/20 p-4 flex items-center justify-between group cursor-pointer hover:border-primary/40 transition-all">
                       <div className="flex items-center gap-3">
                          <span className="material-symbols-outlined text-red-400">picture_as_pdf</span>
                          <span className="text-xs font-bold">receipt_INV_2023.pdf</span>
                       </div>
                       <span className="material-symbols-outlined text-gray-400 group-hover:text-primary transition-colors">download</span>
                    </div>
                 </div>
               </div>
            </div>

            <div className="p-6 border-t border-white/20 grid grid-cols-2 gap-4">
               <button className="py-3 font-bold glass rounded-2xl border border-white/20 hover:bg-white transition-all">Cancel</button>
               <button className="py-3 font-black bg-primary text-background-dark rounded-2xl shadow-xl shadow-primary/20">Save Changes</button>
            </div>
          </aside>
        )}
      </main>
    </div>
  );
};
