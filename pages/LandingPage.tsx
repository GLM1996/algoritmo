
import React, { useEffect, useState } from 'react';
import { GlassCard } from '../components/GlassCard';
import { Navbar } from '../components/Navbar';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { motion, useScroll, useTransform } from 'framer-motion';

const chartData = [
  { name: 'Jan', revenue: 42000, efficiency: 88 },
  { name: 'Feb', revenue: 58000, efficiency: 91 },
  { name: 'Mar', revenue: 51000, efficiency: 89 },
  { name: 'Apr', revenue: 74000, efficiency: 94 },
  { name: 'May', revenue: 82000, efficiency: 92 },
  { name: 'Jun', revenue: 112000, efficiency: 97 },
  { name: 'Jul', revenue: 135000, efficiency: 98 },
];

const NumberTicker = ({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) => {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 2500;
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeOutExpo = 1 - Math.pow(2, -10 * progress);
      setCurrent(Math.floor(easeOutExpo * (end - start) + start));
      if (progress < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  }, [value]);
  return <span className="tabular-nums">{prefix}{current.toLocaleString()}{suffix}</span>;
};

export const LandingPage: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const [isPlaidConnected, setIsPlaidConnected] = useState(false);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.1], [1, 0.95]);

  return (
    <div className="mesh-gradient-hero min-h-screen flex flex-col selection:bg-primary/40">
      <Navbar onNavigate={onNavigate} />
      
      {/* Decorative Blur Elements */}
      <div className="fixed inset-0 overflow-hidden -z-10 pointer-events-none">
        <motion.div 
          animate={{ x: [0, 100, 0], y: [0, -50, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-[-10%] right-[-5%] w-[50vw] h-[50vw] bg-primary/10 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ x: [0, -80, 0], y: [0, 100, 0] }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute bottom-[-10%] left-[-5%] w-[40vw] h-[40vw] bg-accent/10 rounded-full blur-[120px]" 
        />
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 sm:pt-40 md:pt-48 pb-20 sm:pb-32 md:pb-40 px-4 sm:px-6 lg:px-12 overflow-hidden">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col items-center text-center space-y-6 sm:space-y-8 md:space-y-12 mb-16 sm:mb-24 md:mb-32">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 sm:gap-3 liquid-glass px-3 sm:px-4 py-1 sm:py-1.5 rounded-full border border-white/10 premium-border"
            >
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
              <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.25em] text-slate-500 dark:text-slate-300">New: Spatial Analytics v4.2</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[100px] font-extrabold font-display leading-[1.1] sm:leading-[1.05] md:leading-[0.9] tracking-tighter text-slate-900 dark:text-white max-w-5xl px-4"
            >
              The Financial OS for the <span className="text-transparent bg-clip-text bg-gradient-to-br from-primary via-emerald-400 to-accent text-glow">Modern Enterprise.</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed font-medium px-4"
            >
              Automate your global liquidity, predict high-confidence growth, and access government-backed capital from a single, unified interface.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-6 justify-center w-full sm:w-auto px-4"
            >
              <button 
                onClick={() => window.open('https://algoritmo.merktop.com/', '_blank', 'noopener,noreferrer')}
                className="btn-premium bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 sm:px-10 md:px-12 py-4 sm:py-5 md:py-6 rounded-xl sm:rounded-2xl font-black text-base sm:text-lg flex items-center justify-center gap-3 w-full sm:w-auto"
              >
                Access Platform
                <span className="material-symbols-outlined font-black">arrow_right_alt</span>
              </button>
              <button className="btn-premium liquid-glass px-8 sm:px-10 md:px-12 py-4 sm:py-5 md:py-6 rounded-xl sm:rounded-2xl font-bold text-base sm:text-lg border border-white/10 hover:bg-white/5 transition-all w-full sm:w-auto">
                Talk to Strategy
              </button>
            </motion.div>
          </div>

          {/* Hero Visual: Interactive Dashboard Mockup */}
          <motion.div 
            style={{ opacity, scale }}
            className="relative perspective-1000 max-w-6xl mx-auto px-4"
          >
            <GlassCard className="p-1 sm:p-2 bg-gradient-to-br from-white/10 to-transparent border-white/20 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]">
              <div className="relative rounded-xl sm:rounded-2xl md:rounded-[2rem] overflow-hidden bg-background-dark/90 aspect-[16/9]">
                <div className="absolute inset-0 p-4 sm:p-6 md:p-8 lg:p-12 flex flex-col gap-4 sm:gap-6 md:gap-8 lg:gap-12">
                   <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                      <div className="space-y-1">
                         <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-white">Consolidated Liquidity</h3>
                         <p className="text-slate-500 font-bold text-xs sm:text-sm uppercase tracking-widest">Global Aggregate • Live</p>
                      </div>
                      <div className="flex gap-2 sm:gap-4 w-full sm:w-auto">
                         <div className="flex-1 sm:flex-none p-3 sm:p-4 liquid-glass rounded-xl sm:rounded-2xl text-center border-white/10">
                            <p className="text-[9px] sm:text-[10px] font-black text-slate-500 mb-1">CASH ON HAND</p>
                            <p className="text-lg sm:text-xl md:text-2xl font-black text-primary"><NumberTicker value={1284200} prefix="$" /></p>
                         </div>
                         <div className="flex-1 sm:flex-none p-3 sm:p-4 liquid-glass rounded-xl sm:rounded-2xl text-center border-white/10">
                            <p className="text-[9px] sm:text-[10px] font-black text-slate-500 mb-1">BURN RATE</p>
                            <p className="text-lg sm:text-xl md:text-2xl font-black text-accent"><NumberTicker value={42500} prefix="$" /></p>
                         </div>
                      </div>
                   </div>

                   <div className="flex-1 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData}>
                          <defs>
                            <linearGradient id="primaryGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#00D9A3" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#00D9A3" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                          <XAxis dataKey="name" hide />
                          <YAxis hide />
                          <Area 
                            type="monotone" 
                            dataKey="revenue" 
                            stroke="#00D9A3" 
                            strokeWidth={4} 
                            fill="url(#primaryGradient)" 
                            animationDuration={3000}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                   </div>
                </div>
              </div>
            </GlassCard>
            
            {/* Floating Decorative Cards */}
            <motion.div 
              animate={{ y: [0, -20, 0] }} 
              transition={{ duration: 6, repeat: Infinity }}
              className="absolute -top-12 -left-12 p-8 liquid-glass rounded-3xl border border-white/20 shadow-2xl hidden xl:block"
            >
               <span className="material-symbols-outlined text-accent text-4xl mb-4">analytics</span>
               <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-1">Growth Forecast</p>
               <p className="text-3xl font-black text-white">+142%</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Plaid Connectivity Section */}
      <section className="py-20 sm:py-32 md:py-40 px-4 sm:px-6 lg:px-12 bg-white dark:bg-slate-900/30 border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 sm:gap-16 lg:gap-24">
          <div className="flex-1 space-y-6 sm:space-y-8 md:space-y-10 text-center lg:text-left">
             <div className="size-12 sm:size-14 md:size-16 rounded-2xl sm:rounded-3xl bg-primary/10 flex items-center justify-center text-primary mb-4 sm:mb-6 mx-auto lg:mx-0">
                <span className="material-symbols-outlined text-3xl sm:text-4xl">hub</span>
             </div>
             <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter leading-tight text-slate-900 dark:text-white">
               Seamlessly Connected <br className="hidden sm:block"/> with <span className="text-primary">Plaid.</span>
             </h2>
             <p className="text-base sm:text-lg md:text-xl text-slate-500 font-medium leading-relaxed max-w-xl mx-auto lg:mx-0">
               Connect to 12,000+ banks instantly. Algoritmo streamlines data ingestion so you can focus on capital allocation, not data entry.
             </p>
             <ul className="space-y-6">
               {[
                 { icon: 'lock', text: 'AES-256 Military Grade Encryption' },
                 { icon: 'speed', text: 'Real-time Synchronous Webhooks' },
                 { icon: 'verified', text: 'Verified SVB, Chase, & Amex Channels' }
               ].map((item, i) => (
                 <li key={i} className="flex items-center gap-4 text-slate-700 dark:text-slate-300 font-bold">
                    <span className="material-symbols-outlined text-primary">{item.icon}</span>
                    {item.text}
                 </li>
               ))}
             </ul>
             <button 
                onClick={() => setIsPlaidConnected(true)}
                className={`px-8 sm:px-10 py-4 sm:py-5 rounded-xl sm:rounded-2xl font-black text-base sm:text-lg transition-all flex items-center justify-center gap-3 shadow-2xl mx-auto lg:mx-0 ${isPlaidConnected ? 'bg-emerald-500 text-white' : 'bg-primary text-slate-950 hover:scale-105'}`}
             >
                {isPlaidConnected ? 'Vaults Connected' : 'Sync Bank Data'}
                <span className="material-symbols-outlined">{isPlaidConnected ? 'check_circle' : 'add_link'}</span>
             </button>
          </div>
          <div className="flex-1 relative">
             <div className="aspect-square liquid-glass rounded-[4rem] flex items-center justify-center border border-white/10 group overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5"></div>
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                  className="size-full flex items-center justify-center"
                >
                   {[...Array(8)].map((_, i) => (
                     <div key={i} className="absolute size-24 liquid-glass rounded-2xl flex items-center justify-center border border-white/20" style={{ transform: `rotate(${i * 45}deg) translateY(180px) rotate(-${i * 45}deg)` }}>
                        <span className="material-symbols-outlined text-slate-500">account_balance</span>
                     </div>
                   ))}
                </motion.div>
                <div className="size-40 bg-white dark:bg-slate-900 rounded-3xl flex items-center justify-center shadow-2xl z-10 border border-white/20">
                   <span className="material-symbols-outlined text-6xl text-primary animate-pulse">finance_chip</span>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Federal Financing: High-Stakes Capital */}
      <section className="py-20 sm:py-32 md:py-40 px-4 sm:px-6 lg:px-12 bg-background-dark relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 sm:mb-16 md:mb-24 gap-6 sm:gap-8">
             <div className="max-w-2xl space-y-4 sm:space-y-6">
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black tracking-tighter text-white">Federal Financing.</h2>
                <p className="text-base sm:text-lg md:text-xl text-slate-400 font-medium">Automated access to the largest capital pools in the world. SBA, SAM.gov, and Federal Grants—streamlined.</p>
             </div>
             <button className="px-8 sm:px-10 py-3 sm:py-4 liquid-glass border border-white/10 text-white font-black rounded-xl sm:rounded-2xl hover:bg-white/5 transition-all w-full md:w-auto">View All Programs</button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              { 
                icon: 'gavel', 
                title: 'SBA Matching', 
                desc: 'Instant qualification for 7(a) and 504 loans using your real-time Plaid flow.',
                benefit: '$5M Cap',
                accent: 'primary',
                bgAccent: 'bg-primary/10',
                textAccent: 'text-primary'
              },
              { 
                icon: 'description', 
                title: 'SAM.gov Contracts', 
                desc: 'AI-driven contract discovery. We find federal opportunities that match your expertise.',
                benefit: '$500B+ Pool',
                accent: 'accent',
                bgAccent: 'bg-accent/10',
                textAccent: 'text-accent'
              },
              { 
                icon: 'volunteer_activism', 
                title: 'Federal Grants', 
                desc: 'Non-dilutive capital discovery and application tracking for high-growth R&D.',
                benefit: '0% Interest',
                accent: 'primary',
                bgAccent: 'bg-primary/10',
                textAccent: 'text-primary'
              }
            ].map((item, i) => (
              <GlassCard key={i} className="p-6 sm:p-8 md:p-10 flex flex-col justify-between group bg-white/5 border-white/10 hover:border-primary/50 transition-all duration-700">
                <div className="space-y-6 sm:space-y-8">
                   <div className={`size-12 sm:size-14 md:size-16 rounded-xl sm:rounded-2xl ${item.bgAccent} flex items-center justify-center ${item.textAccent} group-hover:scale-110 transition-all`}>
                      <span className="material-symbols-outlined text-3xl sm:text-4xl">{item.icon}</span>
                   </div>
                   <div className="space-y-3 sm:space-y-4">
                      <h3 className="text-2xl sm:text-3xl font-black text-white">{item.title}</h3>
                      <p className="text-sm sm:text-base text-slate-400 font-medium leading-relaxed">{item.desc}</p>
                   </div>
                </div>
                <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-white/5 flex justify-between items-center">
                   <p className="text-[10px] sm:text-xs font-black text-slate-500 uppercase tracking-widest">Impact</p>
                   <p className="text-lg sm:text-xl font-black text-white">{item.benefit}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Bento Layout: Financial Mastery */}
      <section className="py-40 px-6 lg:px-12 bg-white dark:bg-[#0A0F1E]">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-24 space-y-6">
             <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-slate-900 dark:text-white">Everything your business needs.</h2>
             <p className="text-xl text-slate-500 font-medium">Bento-box intelligence. Modular, fast, and remarkably powerful.</p>
          </div>

          <div className="bento-grid">
            {/* Credit Repair - Main Featured */}
            <GlassCard className="col-span-12 md:col-span-8 row-span-2 p-12 overflow-hidden flex flex-col justify-between group border-white/10 relative">
               <div className="max-w-md space-y-8 relative z-10">
                  <div className="size-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                    <span className="material-symbols-outlined text-4xl">credit_score</span>
                  </div>
                  <h3 className="text-5xl font-black leading-tight">Elite Credit Building <br/> & Repair.</h3>
                  <p className="text-lg text-slate-500 font-medium">Automated disputes and personalized strategy to unlock higher limits and lower rates. Average score increase of 120 points.</p>
                  <button className="flex items-center gap-2 text-primary font-black hover:translate-x-2 transition-all">Start Building <span className="material-symbols-outlined">arrow_forward</span></button>
               </div>
               <div className="absolute bottom-0 right-0 w-[50%] h-[120%] -rotate-6 translate-y-20 translate-x-20 overflow-hidden rounded-tl-[4rem] border-l-4 border-t-4 border-primary/20 shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&q=80&w=1200" 
                    alt="Credit building"
                    loading="lazy"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" 
                  />
               </div>
            </GlassCard>

            {/* Financial Strategy */}
            <GlassCard className="col-span-12 md:col-span-4 p-10 space-y-8 border-white/10 group bg-slate-100 dark:bg-white/5">
               <div className="size-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all">
                  <span className="material-symbols-outlined text-3xl">psychology</span>
               </div>
               <h4 className="text-2xl font-black">Strategic Advisory</h4>
               <p className="text-slate-500 font-medium text-sm leading-relaxed">AI-generated growth roadmaps updated every 24 hours based on your burn and revenue cycles.</p>
            </GlassCard>

            {/* Tax Management */}
            <GlassCard className="col-span-12 md:col-span-4 p-10 space-y-8 border-white/10 group">
               <div className="size-14 rounded-2xl bg-orange-500/10 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all">
                  <span className="material-symbols-outlined text-3xl">receipt_long</span>
               </div>
               <h4 className="text-2xl font-black">Tax Shield</h4>
               <p className="text-slate-500 font-medium text-sm leading-relaxed">Predictive tax organization that reduces liability by an average of 22% through smart categorization.</p>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* PayClose Section */}
      <section id="payclose" className="py-60 px-6 lg:px-12 bg-[#050810] relative overflow-hidden">
        {/* Abstract background glow */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-[1400px] mx-auto relative z-10">
          <div className="text-center mb-32 space-y-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-3 liquid-glass px-6 py-2 rounded-full border border-primary/20"
            >
              <span className="text-[11px] font-black uppercase tracking-[0.3em] text-primary">Introducing PayClose™</span>
            </motion.div>
            <h2 className="text-6xl md:text-[84px] font-extrabold tracking-tighter text-white leading-[0.9]">
              The Innovation in Credit Card <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Management.</span>
            </h2>
            <p className="text-xl md:text-2xl text-slate-400 font-medium max-w-3xl mx-auto">
              Sync payments with closing dates. Improve your score while saving on interest, fully automated.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              { 
                icon: 'sync', 
                title: 'Smart Sync Technology', 
                desc: 'We notify you when to pay before the closing date so your reported balance is lower.',
                benefit: 'Score +40-100 points'
              },
              { 
                icon: 'do_not_disturb', 
                title: 'Protective Alerts', 
                desc: 'We alert you to the period when you should NOT use the card to avoid affecting your statement.',
                benefit: '0% reported utilization'
              },
              { 
                icon: 'trending_up', 
                title: 'Credit Score Optimizer', 
                desc: 'Reduce your credit utilization at the key moment. Avoid high balance reports.',
                benefit: 'Utilization <10%'
              },
              { 
                icon: 'savings', 
                title: 'Interest Saver', 
                desc: 'By paying at the optimal time, you reduce the balance that generates interest and avoid late fees.',
                benefit: 'Save 15-30%'
              },
              { 
                icon: 'account_balance_wallet', 
                title: 'Multi-Card Strategy', 
                desc: 'Suggestions to strategically distribute payments across multiple cards.',
                benefit: 'Optimized portfolio'
              },
              { 
                icon: 'shield', 
                title: 'Financial Security', 
                desc: 'Reduce financial stress with clarity about your payments and key dates. No surprises.',
                benefit: '100% transparency'
              }
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <GlassCard className="p-10 h-full flex flex-col justify-between group hover:border-primary/40 transition-all duration-700 bg-white/[0.02] border-white/5">
                   <div className="space-y-8">
                      <div className="size-16 rounded-[1.5rem] bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center text-primary group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                        <span className="material-symbols-outlined text-4xl">{card.icon}</span>
                      </div>
                      <div className="space-y-4">
                        <h4 className="text-2xl font-black text-white">{card.title}</h4>
                        <p className="text-slate-400 font-medium leading-relaxed">{card.desc}</p>
                      </div>
                   </div>
                   <div className="mt-12 pt-8 border-t border-white/5 flex items-center justify-between">
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Estimated Impact</span>
                      <span className="text-lg font-black text-primary">{card.benefit}</span>
                   </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Task Manager Section */}
      <section id="task-manager" className="py-60 px-6 lg:px-12 bg-background-light dark:bg-background-dark overflow-hidden">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
             <div className="space-y-12">
                <div className="space-y-6">
                  <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[1.1] text-slate-900 dark:text-white">
                    Organize Your Financial <br/> <span className="text-accent">Tasks.</span>
                  </h2>
                  <p className="text-xl text-slate-500 font-medium leading-relaxed">
                    Manage all your financial commitments in one place. Automatic tasks, smart reminders, and complete tracking.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-10">
                   {[
                     { icon: 'notifications_active', title: 'Smart Reminders', desc: 'Notifications via SMS, email, or app based on your key dates.' },
                     { icon: 'view_kanban', title: 'Visual Task Board', desc: 'Visualize all your tasks: payments, invoices, and deadlines.' },
                     { icon: 'priority_high', title: 'AI Priority Sorting', desc: 'Our AI sorts your tasks by urgency and impact.' },
                     { icon: 'event', title: 'Calendar Sync', desc: 'Native integration with Google, Outlook, and Apple Calendar.' }
                   ].map((feat, i) => (
                     <div key={i} className="space-y-4 group">
                        <div className="size-12 rounded-2xl bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-900 dark:text-white group-hover:bg-accent group-hover:text-white transition-all">
                           <span className="material-symbols-outlined">{feat.icon}</span>
                        </div>
                        <h4 className="text-lg font-black">{feat.title}</h4>
                        <p className="text-sm text-slate-500 font-medium leading-relaxed">{feat.desc}</p>
                     </div>
                   ))}
                </div>
             </div>

             <div className="relative">
                <div className="absolute inset-0 bg-accent/10 blur-[100px] rounded-full"></div>
                <GlassCard className="p-10 border-white/20 bg-white dark:bg-slate-900/50 relative z-10 shadow-3xl">
                   <div className="space-y-8">
                      <div className="flex justify-between items-center">
                         <h5 className="text-xl font-black">Upcoming Commitments</h5>
                         <span className="material-symbols-outlined text-accent animate-bounce">keyboard_double_arrow_down</span>
                      </div>
                      <div className="space-y-4">
                         {[
                           { task: 'Pay Amex Business', date: 'In 2 days', priority: 'Urgent', color: 'red-500', bgColor: 'bg-red-500' },
                           { task: 'Q3 Tax Filing', date: 'Next week', priority: 'High', color: 'orange-500', bgColor: 'bg-orange-500' },
                           { task: 'Review SBA Settlement', date: 'Dec 15', priority: 'Medium', color: 'primary', bgColor: 'bg-primary' },
                           { task: 'Sync with Accounting', date: 'Tomorrow', priority: 'High', color: 'accent', bgColor: 'bg-accent' }
                         ].map((t, i) => (
                           <motion.div 
                             key={i} 
                             initial={{ opacity: 0, x: 20 }}
                             whileInView={{ opacity: 1, x: 0 }}
                             transition={{ delay: i * 0.1 }}
                             className="flex items-center justify-between p-5 rounded-2xl bg-slate-50 dark:bg-white/5 border border-transparent hover:border-accent/20 transition-all cursor-default"
                           >
                              <div className="flex items-center gap-4">
                                 <div className={`size-3 rounded-full ${t.bgColor}`}></div>
                                 <div>
                                    <p className="text-sm font-black">{t.task}</p>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t.date}</p>
                                 </div>
                              </div>
                              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{t.priority}</span>
                           </motion.div>
                         ))}
                      </div>
                      <button className="w-full py-4 bg-accent/10 text-accent font-black rounded-2xl hover:bg-accent hover:text-white transition-all">
                        View Full Calendar
                      </button>
                   </div>
                </GlassCard>
             </div>
          </div>
        </div>
      </section>

      {/* Receipt Intelligence Demo */}
      <section className="py-40 px-6 lg:px-12 bg-slate-900 overflow-hidden relative border-y border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-32">
           <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="flex-1 relative"
           >
              {/* Phone Mockup with Scanning Effect */}
              <div className="relative w-80 h-[640px] mx-auto liquid-glass rounded-[4rem] p-3 border-white/30 shadow-[0_100px_100px_-50px_rgba(0,0,0,0.8)] overflow-hidden">
                 <div className="w-full h-full bg-slate-950 rounded-[3.5rem] relative overflow-hidden flex flex-col items-center justify-center">
                    <img 
                      src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800" 
                      alt="Receipt scanning"
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale" 
                    />
                    <motion.div 
                      animate={{ top: ['-10%', '110%'] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                      className="absolute left-0 w-full h-2 bg-primary/80 shadow-[0_0_40px_rgba(0,217,163,1)] z-20"
                    />
                    <div className="z-10 text-center space-y-4 px-8">
                       <span className="material-symbols-outlined text-6xl text-primary animate-pulse">qr_code_scanner</span>
                       <h5 className="text-white font-black text-2xl">Extracting Metadata...</h5>
                       <p className="text-slate-500 text-sm font-bold uppercase tracking-widest">Neural OCR Active</p>
                    </div>
                 </div>
              </div>
           </motion.div>

           <div className="flex-1 space-y-12">
              <div className="space-y-6">
                 <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white">Capture Reality. <br/> <span className="text-primary">Instant Data.</span></h2>
                 <p className="text-xl text-slate-400 font-medium max-w-lg">Our Neural OCR converts any physical receipt into structured financial data in under 2 seconds. Zero manual entry, 100% precision.</p>
              </div>

              <GlassCard className="p-10 border-white/10 bg-white/5 backdrop-blur-3xl space-y-6">
                 <div className="flex justify-between items-center border-b border-white/10 pb-6">
                    <span className="text-xs font-black text-primary uppercase tracking-widest">Neural Output</span>
                    <span className="material-symbols-outlined text-primary">verified</span>
                 </div>
                 <div className="space-y-4">
                    {[
                      { label: 'Merchant', val: 'Starbucks Coffee #2847', icon: 'store' },
                      { label: 'Total Amount', val: '$12.45', icon: 'payments', highlight: true },
                      { label: 'Tax Total', val: '$1.12', icon: 'calculate' },
                      { label: 'Category', val: 'Operations / Meals', icon: 'category' },
                      { label: 'Payment', val: 'Visa **** 4532', icon: 'credit_card' }
                    ].map((item, i) => (
                      <motion.div 
                        key={i}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex justify-between items-center p-4 rounded-2xl hover:bg-white/5 transition-all group"
                      >
                         <div className="flex items-center gap-4">
                            <span className="material-symbols-outlined text-slate-500 group-hover:text-primary transition-colors">{item.icon}</span>
                            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{item.label}</p>
                         </div>
                         <p className={`text-sm font-black ${item.highlight ? 'text-primary' : 'text-white'}`}>{item.val}</p>
                      </motion.div>
                    ))}
                 </div>
              </GlassCard>
           </div>
        </div>
      </section>

      {/* Real-time Cash Flow Analysis Section */}
      <section id="analysis" className="py-40 px-6 lg:px-12 bg-slate-900/40 liquid-glass border-y border-white/10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
             <GlassCard className="p-6 liquid-glass border-white/30 rotate-2 shadow-2xl overflow-hidden">
                <div className="flex items-center justify-between mb-8">
                   <h4 className="font-black">Monthly Burn Analysis</h4>
                   <span className="text-xs font-bold text-red-400">HIGH EFFICIENCY</span>
                </div>
                <div className="space-y-6">
                  {[
                    { label: 'Payroll', val: 65, color: '#00ffa3' },
                    { label: 'Cloud Services', val: 40, color: '#00cc82' },
                    { label: 'Marketing', val: 85, color: '#00ffa3' }
                  ].map((item, i) => (
                    <div key={i} className="space-y-2">
                       <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-400">
                          <span>{item.label}</span>
                          <span>{item.val}%</span>
                       </div>
                       <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: `${item.val}%` }}
                            transition={{ duration: 1, delay: i * 0.2 }}
                            className="h-full bg-primary"
                          />
                       </div>
                    </div>
                  ))}
                </div>
             </GlassCard>
             <div className="absolute -bottom-10 -right-10 p-8 liquid-glass rounded-3xl border border-white/20 animate-float shadow-2xl">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Next Month Prediction</p>
                <div className="flex items-end gap-2">
                  <h4 className="text-3xl font-black text-white">$242,500</h4>
                  <span className="text-xs font-bold text-emerald-500 mb-1">↑ 14%</span>
                </div>
             </div>
          </div>

          <div className="space-y-8">
            <h2 className="text-5xl font-black leading-tight tracking-tight">Real-time <span className="text-primary">Cash Flow</span> Intelligence.</h2>
            <p className="text-lg text-slate-500 font-medium leading-relaxed">
              Don't wait for month-end reports. Algoritmo processes every single cent in real-time, giving you a 3D view of where your money is flowing and where it's stuck.
            </p>
            <div className="grid grid-cols-2 gap-8">
               <div className="space-y-2">
                  <span className="material-symbols-outlined text-primary">speed</span>
                  <h4 className="font-black">Instant Audits</h4>
                  <p className="text-sm text-slate-500">Every transaction is automatically categorized and audited by AI.</p>
               </div>
               <div className="space-y-2">
                  <span className="material-symbols-outlined text-primary">show_chart</span>
                  <h4 className="font-black">Runway Prediction</h4>
                  <p className="text-sm text-slate-500">Know exactly how many months you have left at the current burn rate.</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-60 px-6 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-primary/5 rounded-full blur-[140px] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto space-y-12">
           <h2 className="text-6xl md:text-8xl font-black tracking-tighter text-slate-900 dark:text-white leading-tight">Ready to evolve?</h2>
           <p className="text-xl md:text-2xl text-slate-500 font-medium max-w-2xl mx-auto">Join 12,000+ industry leaders using Algoritmo to redefine their financial trajectory.</p>
           <div className="flex flex-wrap justify-center gap-8">
              <button 
                onClick={() => window.open('https://algoritmo.merktop.com/', '_blank', 'noopener,noreferrer')}
                className="btn-premium px-12 py-6 bg-primary text-slate-950 rounded-2xl font-black text-xl shadow-2xl shadow-primary/30"
              >
                Start Your Journey
              </button>
              <div className="relative group">
                <button className="btn-premium px-12 py-6 liquid-glass border border-white/10 rounded-2xl font-bold text-xl hover:bg-white/5 transition-all overflow-hidden">
                  <span className="relative z-10 flex items-center gap-3">
                    <motion.span
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                      className="material-symbols-outlined"
                    >
                      account_balance
                    </motion.span>
                    <span>Financial Analytics</span>
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="material-symbols-outlined"
                    >
                      trending_up
                    </motion.span>
                  </span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20"
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                </button>
              </div>
           </div>
        </div>
      </section>

      {/* Footer Premium */}
      <footer className="py-32 px-6 lg:px-12 border-t border-white/5 bg-slate-100 dark:bg-background-dark/50 liquid-glass relative z-10">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-16 opacity-70">
           <div className="flex flex-col items-center md:items-start gap-4">
              <div className="flex items-center gap-4">
                 <img 
                   src="https://algoritmo.merktop.com/logo.png" 
                   alt="Algoritmo Logo" 
                   className="w-12 h-12 rounded-lg"
                   onError={(e) => {
                     const target = e.target as HTMLImageElement;
                     target.style.display = 'none';
                     const svg = target.nextElementSibling as HTMLElement;
                     if (svg) svg.style.display = 'block';
                   }}
                 />
                 <svg 
                   className="w-12 h-12 rounded-lg hidden" 
                   viewBox="0 0 100 100" 
                   fill="none" 
                   xmlns="http://www.w3.org/2000/svg"
                 >
                   <rect width="100" height="100" rx="20" fill="#0A1931"/>
                   <path d="M20 70 L35 30 L50 50 L65 30 L80 70" stroke="#00D9A3" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                   <circle cx="85" cy="50" r="5" fill="#FFC107"/>
                 </svg>
                 <span className="text-3xl font-black tracking-tighter">Algoritmo</span>
              </div>
              <p className="text-xs font-medium text-slate-500">
                Powered by <a href="https://merktop.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-bold">Merktop</a>
              </p>
           </div>
           <div className="flex flex-wrap justify-center gap-8 md:gap-12 text-sm font-black uppercase tracking-widest">
              <a href="https://algoritmo.merktop.com/about" className="hover:text-primary transition-colors">About</a>
              <a href="https://algoritmo.merktop.com/features" className="hover:text-primary transition-colors">Features</a>
              <a href="https://algoritmo.merktop.com/pricing" className="hover:text-primary transition-colors">Pricing</a>
              <a href="https://algoritmo.merktop.com/contact" className="hover:text-primary transition-colors">Contact</a>
              <a href="https://algoritmo.merktop.com/privacy" className="hover:text-primary transition-colors">Privacy</a>
              <a href="https://algoritmo.merktop.com/terms" className="hover:text-primary transition-colors">Terms</a>
           </div>
           <div className="flex flex-col items-center md:items-end gap-2">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 text-center md:text-right">© 2024 Algoritmo Inc.</p>
              <p className="text-[10px] font-medium text-slate-500 text-center md:text-right">Securely Built for Global Scale</p>
           </div>
        </div>
      </footer>
    </div>
  );
};
