import Link from 'next/link';
import { ReactNode } from 'react';

interface HeaderBarProps {
  title: string;
  backLink?: { href: string; label: string };
  actions?: ReactNode;
  className?: string;
}

export function HeaderBar({ title, backLink, actions, className = '' }: HeaderBarProps) {
  return (
    <div
      className={`bg-white/10 backdrop-blur-sm border-b border-white/20 px-6 py-4 flex items-center justify-between relative z-50 ${className}`}
    >
      <div className='flex items-center gap-4'>
        {backLink && (
          <Link
            href={backLink.href}
            className='px-4 py-2 text-white hover:text-purple-300 transition-colors font-medium'
          >
            {backLink.label}
          </Link>
        )}
        <h1 className='text-xl font-bold text-white'>{title}</h1>
      </div>
      {actions && <div className='flex items-center gap-4'>{actions}</div>}
    </div>
  );
}
