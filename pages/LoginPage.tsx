
import React from 'react';
import { GlassCard } from '../components/GlassCard';

interface LoginPageProps {
  onNavigate: (page: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onNavigate }) => {
  const isRegister = window.location.hash === '#register';

  return (
    <div className="mesh-gradient-bg min-h-screen flex flex-col lg:flex-row overflow-hidden selection:bg-primary/30">
      {/* Left Decoration */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-8 xl:p-12 relative overflow-hidden border-r border-white/10">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] animate-blob"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-blue-400/10 rounded-full blur-[80px] animate-blob animation-delay-2000"></div>
        </div>
        
        <div 
          onClick={() => onNavigate('landing')}
          className="relative z-10 flex items-center gap-3 cursor-pointer group"
        >
          <div className="size-8 text-primary group-hover:scale-110 transition-transform">
             <span className="material-symbols-outlined !text-[32px]">finance_chip</span>
          </div>
          <span className="text-xl font-bold tracking-tight">Algoritmo</span>
        </div>

        <div className="relative z-10 max-w-md mx-auto space-y-8 text-center lg:text-left">
          <GlassCard className="p-8 transform rotate-2 animate-float">
             <div className="flex items-center gap-4 mb-4">
                <span className="material-symbols-outlined text-primary">verified_user</span>
                <span className="text-xs font-black uppercase tracking-widest text-primary">Bank Level Security</span>
             </div>
             <h3 className="text-4xl font-black text-text-dark dark:text-white leading-tight">
               {isRegister ? 'Start your financial journey today.' : 'Master your business finances.'}
             </h3>
          </GlassCard>
          <p className="text-lg text-gray-500 font-medium">Join thousands of small businesses simplifying their cash flow with Algoritmo.</p>
        </div>

        <div className="relative z-10 text-xs font-bold text-primary flex items-center gap-2">
          <span className="material-symbols-outlined text-sm">lock</span>
          256-bit AES encryption
        </div>
      </div>

      {/* Right Form */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-4 sm:p-6 md:p-12 relative min-h-screen lg:min-h-0">
        <div className="w-full max-w-[440px] space-y-6 sm:space-y-8">
          <div className="space-y-2 text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">{isRegister ? 'Create account' : 'Welcome back'}</h2>
            <p className="text-sm sm:text-base text-gray-500 font-medium">Please enter your details to continue.</p>
          </div>

          <div className="liquid-glass p-1 sm:p-1.5 rounded-2xl sm:rounded-3xl flex border border-white/20">
             <button 
              onClick={() => onNavigate('login')}
              className={`flex-1 py-2.5 sm:py-3 text-xs sm:text-sm font-black rounded-xl sm:rounded-2xl transition-all ${!isRegister ? 'bg-white dark:bg-white/10 shadow-xl' : 'text-gray-400'}`}
             >
               Log In
             </button>
             <button 
              onClick={() => onNavigate('register')}
              className={`flex-1 py-2.5 sm:py-3 text-xs sm:text-sm font-black rounded-xl sm:rounded-2xl transition-all ${isRegister ? 'bg-white dark:bg-white/10 shadow-xl' : 'text-gray-400'}`}
             >
               Sign Up
             </button>
          </div>

          <form className="space-y-4 sm:space-y-6" onSubmit={(e) => { e.preventDefault(); onNavigate('dashboard'); }}>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Email Address</label>
              <input 
                required
                type="email" 
                placeholder="name@company.com" 
                className="w-full h-12 sm:h-14 rounded-xl sm:rounded-2xl border-white/20 liquid-glass px-4 sm:px-5 text-sm sm:text-base focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
              />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400">Password</label>
                <a href="#forgot" className="text-xs font-bold text-primary hover:underline">Forgot?</a>
              </div>
              <div className="relative">
                <input 
                  required
                  type="password" 
                  placeholder="••••••••" 
                  className="w-full h-12 sm:h-14 rounded-xl sm:rounded-2xl border-white/20 liquid-glass px-4 sm:px-5 text-sm sm:text-base focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                />
                <button type="button" className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-gray-400">
                  <span className="material-symbols-outlined text-lg sm:text-xl">visibility_off</span>
                </button>
              </div>
            </div>

            <button 
              type="submit"
              className="w-full h-12 sm:h-14 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black rounded-xl sm:rounded-2xl shadow-2xl hover:scale-[1.02] active:scale-95 transition-all text-sm sm:text-base"
            >
              {isRegister ? 'Create Account' : 'Access Dashboard'}
            </button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200 dark:border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-xs font-bold uppercase tracking-widest text-gray-400">
              <span className="px-2 glass">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <button className="h-11 sm:h-12 liquid-glass border border-white/20 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 font-bold hover:bg-white/10 transition-all text-sm">
              <img src="https://www.google.com/favicon.ico" className="w-4 h-4" alt="Google" loading="lazy" />
              <span className="hidden sm:inline">Google</span>
              <span className="sm:hidden">G</span>
            </button>
            <button className="h-11 sm:h-12 liquid-glass border border-white/20 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 font-bold hover:bg-white/10 transition-all text-sm">
              <span className="material-symbols-outlined text-[18px] sm:text-[20px]">phone_iphone</span>
              <span className="hidden sm:inline">Apple</span>
              <span className="sm:hidden">A</span>
            </button>
          </div>

          <p className="text-center text-[10px] text-gray-400">
            By continuing, you agree to our <a href="#privacy" onClick={(e) => { e.preventDefault(); onNavigate('privacy'); }} className="underline">Privacy Policy</a> and <a href="#terms" onClick={(e) => { e.preventDefault(); onNavigate('terms'); }} className="underline">Terms</a>.
          </p>
        </div>
      </div>
    </div>
  );
};
