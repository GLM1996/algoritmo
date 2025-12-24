
import React, { useState, useEffect, lazy, Suspense } from 'react';
import { LandingPage } from './pages/LandingPage';
import { AICommander } from './components/AICommander';

// Lazy load heavy components for better performance
const Dashboard = lazy(() => import('./pages/Dashboard').then(m => ({ default: m.Dashboard })));
const LoginPage = lazy(() => import('./pages/LoginPage').then(m => ({ default: m.LoginPage })));
const Transactions = lazy(() => import('./pages/Transactions').then(m => ({ default: m.Transactions })));
const Financing = lazy(() => import('./pages/Financing').then(m => ({ default: m.Financing })));

const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-background-light dark:bg-background-dark">
    <div className="text-center space-y-4">
      <div className="size-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
      <p className="text-sm font-bold text-slate-500">Loading...</p>
    </div>
  </div>
);

enum Page {
  Landing = 'landing',
  Login = 'login',
  Register = 'register',
  Dashboard = 'dashboard',
  Transactions = 'transactions',
  Financing = 'financing',
  Tour = 'tour',
  Vaults = 'vaults',
  Trial = 'trial'
}

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Landing);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (Object.values(Page).includes(hash as Page)) {
        setCurrentPage(hash as Page);
      } else if (!hash) {
        setCurrentPage(Page.Landing);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Handle initial load
    
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (page: Page | string) => {
    window.location.hash = page;
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const renderPage = () => {
    switch (currentPage) {
      case Page.Landing:
        return <LandingPage onNavigate={navigate} />;
      case Page.Login:
      case Page.Register:
        return (
          <Suspense fallback={<LoadingFallback />}>
            <LoginPage onNavigate={navigate} />
          </Suspense>
        );
      case Page.Dashboard:
        return (
          <Suspense fallback={<LoadingFallback />}>
            <Dashboard onNavigate={navigate} />
          </Suspense>
        );
      case Page.Transactions:
        return (
          <Suspense fallback={<LoadingFallback />}>
            <Transactions onNavigate={navigate} />
          </Suspense>
        );
      case Page.Financing:
        return (
          <Suspense fallback={<LoadingFallback />}>
            <Financing onNavigate={navigate} />
          </Suspense>
        );
      case Page.Tour:
      case Page.Vaults:
      case Page.Trial:
        return <LandingPage onNavigate={navigate} />;
      default:
        return <LandingPage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen">
      {renderPage()}
      
      {/* AI Commander Interface */}
      <AICommander />
      
      {/* Global Theme Toggle */}
      <button 
        onClick={toggleDarkMode}
        className="fixed bottom-6 right-6 z-[100] p-3 rounded-full liquid-glass shadow-xl hover:scale-110 transition-all border border-primary/20"
        aria-label="Toggle dark mode"
      >
        <span className="material-symbols-outlined text-primary">
          {isDarkMode ? 'light_mode' : 'dark_mode'}
        </span>
      </button>
    </div>
  );
};

export default App;
