import Link from 'next/link';
import { ReactNode } from 'react';

interface NavbarProps {
  logo?: ReactNode;
  logoText?: string;
  links?: Array<{ href: string; label: string; variant?: 'link' | 'button' }>;
  className?: string;
}

export function Navbar({
  logo,
  logoText = 'سازنده لندینگ پیج',
  links = [],
  className = '',
}: NavbarProps) {
  const defaultLinks = [
    { href: '/list', label: 'لیست صفحات', variant: 'link' as const },
    { href: '/landing-generator/new', label: 'ساخت صفحه جدید', variant: 'button' as const },
  ];

  const navLinks = links.length > 0 ? links : defaultLinks;

  return (
    <nav className={`container mx-auto px-4 py-6 ${className}`}>
      <div className='flex items-center justify-between'>
        {logo || <div className='text-2xl font-bold text-white'>{logoText}</div>}
        <div className='flex gap-4'>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                link.variant === 'button'
                  ? 'px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors font-medium'
                  : 'px-4 py-2 text-white hover:text-purple-300 transition-colors'
              }
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
