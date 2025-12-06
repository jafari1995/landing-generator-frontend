import { ReactNode } from 'react';

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  gradientFrom?: string;
  gradientTo?: string;
  className?: string;
}

export function FeatureCard({
  icon,
  title,
  description,
  gradientFrom = 'from-purple-500',
  gradientTo = 'to-pink-500',
  className = '',
}: FeatureCardProps) {
  return (
    <div
      className={`bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all transform hover:scale-105 ${className}`}
    >
      <div
        className={`w-16 h-16 bg-gradient-to-br ${gradientFrom} ${gradientTo} rounded-xl flex items-center justify-center mb-6 text-3xl`}
      >
        {icon}
      </div>
      <h3 className='text-2xl font-bold text-white mb-4'>{title}</h3>
      <p className='text-gray-300 leading-relaxed'>{description}</p>
    </div>
  );
}
