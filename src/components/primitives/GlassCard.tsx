import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className = '', hover = true }: GlassCardProps) {
  return (
    <div
      className={`bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 ${
        hover ? 'hover:bg-white/15 transition-all' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}

