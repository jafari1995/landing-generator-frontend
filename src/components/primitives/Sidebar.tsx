'use client';

import { useState, ReactNode } from 'react';
import Link from 'next/link';

interface SidebarLink {
  href: string;
  label: string;
  icon?: string;
}

interface SidebarProps {
  title?: string;
  links?: SidebarLink[];
  children?: ReactNode;
}

export function Sidebar({ title = 'لندیگ ساز', links, children }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(true);

  const defaultLinks: SidebarLink[] = [
    { href: '/list', label: 'لیست صفحات', icon: '📋' },
    { href: '/landing-generator/new', label: 'ساخت جدید', icon: '➕' },
    { href: '/', label: 'صفحه اصلی', icon: '🏠' },
  ];

  const sidebarLinks = links || defaultLinks;

  return (
    <>
      <aside
        className={`${
          isOpen ? 'w-64' : 'w-0'
        } transition-all duration-300 bg-white/10 backdrop-blur-sm border-l border-white/20 shadow-xl overflow-hidden`}
      >
        <div className='p-6 flex justify-between items-center border-b border-white/10'>
          <h1 className='text-xl font-bold text-white'>{title}</h1>
          <button
            className='p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors'
            onClick={() => setIsOpen(false)}
          >
            <svg
              xmlns='http://www.w3.org/2000/svg'
              className='w-5 h-5'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth='2'
                d='M6 18L18 6M6 6l12 12'
              />
            </svg>
          </button>
        </div>

        <nav className='p-4 space-y-2'>
          {sidebarLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className='block px-4 py-3 rounded-lg text-white hover:bg-white/10 transition-colors font-medium'
            >
              {link.icon && <span>{link.icon} </span>}
              {link.label}
            </Link>
          ))}
          {children}
        </nav>
      </aside>

      {!isOpen && (
        <button
          className='fixed top-6 right-6 z-50 p-3 rounded-lg bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border border-white/20 transition-all shadow-lg'
          onClick={() => setIsOpen(true)}
        >
          <svg
            xmlns='http://www.w3.org/2000/svg'
            className='w-6 h-6'
            fill='none'
            viewBox='0 0 24 24'
            stroke='currentColor'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='2'
              d='M4 6h16M4 12h16M4 18h16'
            />
          </svg>
        </button>
      )}
    </>
  );
}
