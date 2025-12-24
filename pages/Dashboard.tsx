
import React from 'react';
import { Sidebar } from '../components/Sidebar';
import { GlassCard } from '../components/GlassCard';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const data = [
  { name: 'May 01', income: 4000, expenses: 2400 },
  { name: 'May 05', income: 3000, expenses: 1398 },
  { name: 'May 10', income: 2000, expenses: 9800 },
  { name: 'May 15', income: 2780, expenses: 3908 },
  { name: 'May 20', income: 1890, expenses: 4800 },
  { name: 'May 25', income: 2390, expenses: 3800 },
  { name: 'May 30', income: 3490, expenses: 4300 },
];

interface DashboardProps {
  onNavigate: (page: any) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  return (
    <div className="flex h-screen bg-background-light dark:bg-background-dark overflow-hidden">
      <Sidebar onNavigate={onNavigate} activePage="dashboard" />
      
      <main className="flex-1 overflow-y-auto mesh-gradient p-4 sm:p-6 md:p-10">
        <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
          {/* Header */}
          <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-text-dark dark:text-white tracking-tight">Dashboard</h2>
              <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">Overview of your financial health</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
              <button className="glass px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl border border-white/20 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 hover:bg-white/50 dark:hover:bg-white/10 transition-all">
                <span className="material-symbols-outlined text-[18px] sm:text-[20px]">calendar_today</span>
                <span className="hidden sm:inline">This Month</span>
                <span className="sm:hidden">Month</span>
              </button>
              <button className="bg-primary text-background-dark px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-black shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-[18px] sm:text-[20px]">add</span>
                <span className="hidden sm:inline">Add Transaction</span>
                <span className="sm:hidden">Add</span>
              </button>
            </div>
          </header>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { label: 'Total Balance', value: '$24,500.00', trend: '+12%', icon: 'account_balance_wallet', color: 'primary', bgColor: 'bg-primary/10', textColor: 'text-primary' },
              { label: 'Monthly Income', value: '$8,200.00', trend: '15 invoices', icon: 'arrow_downward', color: 'blue-500', bgColor: 'bg-blue-500/10', textColor: 'text-blue-500' },
              { label: 'Monthly Expenses', value: '$3,450.00', trend: '+2.4%', icon: 'arrow_upward', color: 'red-500', bgColor: 'bg-red-500/10', textColor: 'text-red-500' },
              { label: 'Net Cash Flow', value: '+$4,750.00', trend: 'Healthy margin', icon: 'monitoring', color: 'emerald-500', bgColor: 'bg-emerald-500/10', textColor: 'text-emerald-500' }
            ].map((stat, i) => (
              <GlassCard key={i} className="p-4 sm:p-6 flex flex-col gap-3 sm:gap-4 border border-white/40">
                <div className="flex justify-between items-start">
                  <p className="text-xs sm:text-sm font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
                  <div className={`p-1.5 sm:p-2 ${stat.bgColor} rounded-lg sm:rounded-xl ${stat.textColor}`}>
                    <span className="material-symbols-outlined text-lg sm:text-xl">{stat.icon}</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-black text-text-dark dark:text-white tracking-tighter">{stat.value}</h3>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`${stat.textColor} text-xs font-black`}>{stat.trend}</span>
                    <span className="text-gray-400 text-[10px] sm:text-xs">vs last month</span>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>

          {/* Chart Section */}
          <GlassCard className="p-4 sm:p-6 md:p-8 border border-white/40">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8 gap-4">
              <div>
                <h3 className="text-lg sm:text-xl font-black text-text-dark dark:text-white">Financial Performance</h3>
                <p className="text-xs sm:text-sm text-gray-400">Income vs Expenses Analysis</p>
              </div>
              <div className="flex gap-3 sm:gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-primary"></span>
                  <span className="text-[10px] sm:text-xs font-bold text-gray-500">Income</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-gray-400"></span>
                  <span className="text-[10px] sm:text-xs font-bold text-gray-500">Expenses</span>
                </div>
              </div>
            </div>
            
            <div className="h-[250px] sm:h-[300px] md:h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0fe68c" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#0fe68c" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#88888822" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: '#888', fontSize: 12}} 
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: '#888', fontSize: 12}} 
                  />
                  <Tooltip 
                    contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', background: 'rgba(255,255,255,0.9)'}}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="income" 
                    stroke="#0fe68c" 
                    strokeWidth={4} 
                    fillOpacity={1} 
                    fill="url(#colorIncome)" 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="expenses" 
                    stroke="#94a3b8" 
                    strokeWidth={2} 
                    strokeDasharray="5 5"
                    fill="transparent" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          {/* Lower Grid */}
          <div className="grid lg:grid-cols-3 gap-8 pb-12">
            {/* Recent Transactions */}
            <GlassCard className="lg:col-span-2 overflow-hidden flex flex-col border border-white/40">
              <div className="p-6 border-b border-white/20 flex justify-between items-center">
                <h3 className="text-lg font-black">Recent Transactions</h3>
                <button 
                  onClick={() => onNavigate('transactions')}
                  className="text-sm font-bold text-primary hover:underline"
                >
                  View All
                </button>
              </div>
              <div className="p-6 space-y-6">
                {[
                  { name: 'Tech Solutions Inc.', date: 'May 24, 2024', status: 'Completed', amount: '+$1,200.00', color: 'primary' },
                  { name: 'Office Staples', date: 'May 23, 2024', status: 'Pending', amount: '-$45.00', color: 'gray-400' },
                  { name: 'Adobe Creative', date: 'May 21, 2024', status: 'Completed', amount: '-$52.99', color: 'gray-400' }
                ].map((tx, i) => (
                  <div key={i} className="flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl glass border border-white/20 flex items-center justify-center text-gray-500 group-hover:bg-primary/20 group-hover:text-primary transition-all">
                        <span className="material-symbols-outlined text-xl">payments</span>
                      </div>
                      <div>
                        <p className="font-bold text-sm text-text-dark dark:text-white">{tx.name}</p>
                        <p className="text-xs text-gray-400">{tx.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-black text-sm text-${tx.color}`}>{tx.amount}</p>
                      <span className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">{tx.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Expense Breakdown */}
            <GlassCard className="p-8 border border-white/40">
               <h3 className="text-lg font-black mb-6">Expense Breakdown</h3>
               <div className="relative h-48 flex items-center justify-center">
                 {/* Simplified Donut Visual */}
                 <div className="w-40 h-40 rounded-full border-[12px] border-primary/20 flex items-center justify-center relative">
                   <div className="absolute inset-0 rounded-full border-[12px] border-primary border-t-transparent border-r-transparent border-l-transparent -rotate-45"></div>
                   <div className="text-center">
                     <p className="text-2xl font-black">$3,450</p>
                     <p className="text-xs text-gray-400 font-bold">TOTAL</p>
                   </div>
                 </div>
               </div>
               <div className="mt-8 space-y-4">
                 {[
                   { label: 'Operations', val: '60%', color: 'primary' },
                   { label: 'Marketing', val: '25%', color: 'blue-500' },
                   { label: 'Payroll', val: '15%', color: 'emerald-500' }
                 ].map((item, i) => (
                   <div key={i} className="flex items-center justify-between">
                     <div className="flex items-center gap-2">
                       <span className={`w-2 h-2 rounded-full bg-${item.color}`}></span>
                       <span className="text-xs font-bold text-gray-500">{item.label}</span>
                     </div>
                     <span className="text-xs font-black">{item.val}</span>
                   </div>
                 ))}
               </div>
            </GlassCard>
          </div>
        </div>
      </main>
    </div>
  );
};
