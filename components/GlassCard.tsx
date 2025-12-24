
import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={`liquid-glass rounded-[2rem] md:rounded-[3rem] transition-all duration-500 hover:translate-y-[-4px] hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.4)] ${className}`}
    >
      {children}
    </div>
  );
};
