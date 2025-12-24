
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  onNavigate: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Platform', href: '#features' },
    { label: 'Financing', href: '#federal-financing' },
    { label: 'Services', href: '#completos' },
    { label: 'Strategy', href: '#analysis' },
  ];

  return (
    <nav className="fixed top-4 sm:top-10 left-0 right-0 z-[1000] w-[95%] mx-auto liquid-glass rounded-xl sm:rounded-[2rem] border border-white/10 px-4 sm:px-8 py-3 sm:py-5 animate-reveal shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)]">
      <div className="flex items-center justify-between">
        <div 
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-3 sm:gap-4 cursor-pointer group"
        >
          <div className="group-hover:scale-110 transition-all duration-500">
            <img 
              src="https://algoritmo.merktop.com/logo.png" 
              alt="Algoritmo Logo" 
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg"
              onError={(e) => {
                // Fallback to SVG logo if image fails to load
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                const svg = target.nextElementSibling as HTMLElement;
                if (svg) svg.style.display = 'block';
              }}
            />
            <svg 
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg hidden" 
              viewBox="0 0 100 100" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="100" height="100" rx="20" fill="#0A1931"/>
              <path d="M20 70 L35 30 L50 50 L65 30 L80 70" stroke="#00D9A3" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              <circle cx="85" cy="50" r="5" fill="#FFC107"/>
            </svg>
          </div>
          <h2 className="text-lg sm:text-xl font-black tracking-tighter text-slate-900 dark:text-white">Algoritmo</h2>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8 xl:gap-10">
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href} 
              className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-500 hover:text-primary transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          <a 
            href="#login"
            onClick={(e) => { e.preventDefault(); onNavigate('login'); }}
            className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 hover:text-primary transition-colors"
          >
            Sign In
          </a>
          <a 
            href="#register"
            onClick={(e) => { e.preventDefault(); onNavigate('register'); }}
            className="px-6 xl:px-8 py-2.5 xl:py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-black rounded-xl shadow-xl hover:scale-105 active:scale-95 transition-all text-center whitespace-nowrap"
          >
            Get Started
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined text-slate-900 dark:text-white">
            {isMobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden mt-4 pt-4 border-t border-white/10 overflow-hidden"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-black uppercase tracking-wider text-slate-500 hover:text-primary transition-colors py-2"
                >
                  {item.label}
                </a>
              ))}
              <div className="flex flex-col gap-3 pt-2">
                <a
                  href="#login"
                  onClick={(e) => { e.preventDefault(); onNavigate('login'); setIsMobileMenuOpen(false); }}
                  className="text-sm font-black uppercase tracking-wider text-slate-500 hover:text-primary transition-colors py-2"
                >
                  Sign In
                </a>
                <a
                  href="#register"
                  onClick={(e) => { e.preventDefault(); onNavigate('register'); setIsMobileMenuOpen(false); }}
                  className="px-6 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-black rounded-xl shadow-xl text-center"
                >
                  Get Started
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
