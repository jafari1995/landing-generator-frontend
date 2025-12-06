import { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}

export function Section({ children, className = '', containerClassName = '' }: SectionProps) {
  return (
    <section className={`container mx-auto px-4 py-20 ${className}`}>
      <div className={containerClassName}>{children}</div>
    </section>
  );
}
