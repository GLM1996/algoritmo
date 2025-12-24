
import React from 'react';

interface SidebarProps {
  onNavigate: (page: any) => void;
  activePage: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ onNavigate, activePage }) => {
  const items = [
    { id: 'dashboard', icon: 'dashboard', label: 'Dashboard' },
    { id: 'transactions', icon: 'swap_horiz', label: 'Transactions' },
    { id: 'reports', icon: 'bar_chart', label: 'Reports' },
    { id: 'financing', icon: 'payments', label: 'Financing' },
    { id: 'settings', icon: 'settings', label: 'Settings' }
  ];

  return (
    <aside className="w-64 hidden lg:flex flex-col bg-white dark:bg-card-dark border-r border-white/10 glass z-50 relative overflow-y-auto">
      <div className="p-8">
        <div 
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-3 mb-12 cursor-pointer group"
        >
          <div className="text-primary group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined !text-[32px]">finance_chip</span>
          </div>
          <h1 className="text-xl font-black tracking-tight">Algoritmo</h1>
        </div>

        <nav className="space-y-1">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 ${
                activePage === item.id 
                  ? 'bg-primary/20 text-primary font-black shadow-inner border border-primary/20' 
                  : 'text-gray-400 hover:text-text-dark dark:hover:text-white hover:bg-white/10 font-bold'
              }`}
            >
              <span className={`material-symbols-outlined ${activePage === item.id ? 'fill-current' : ''}`}>
                {item.icon}
              </span>
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-8 space-y-6">
        <div className="p-4 glass rounded-2xl border border-white/20 bg-primary/5">
           <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] font-black uppercase text-gray-500 tracking-widest">Monthly Limit</span>
              <span className="text-[10px] font-black text-primary">75%</span>
           </div>
           <div className="h-1.5 w-full bg-white dark:bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-primary" style={{ width: '75%' }}></div>
           </div>
        </div>

        <div className="flex items-center gap-3 pt-4 border-t border-white/10">
          <img 
            src="https://picsum.photos/seed/user/80/80" 
            className="size-10 rounded-full border border-primary/40 p-0.5" 
            alt="User" 
          />
          <div>
            <p className="text-xs font-black text-text-dark dark:text-white">Alex Morgan</p>
            <p className="text-[10px] text-gray-400 font-bold">Pro Plan Member</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
