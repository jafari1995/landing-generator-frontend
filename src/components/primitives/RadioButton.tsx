'use client';

import { ReactNode } from 'react';

interface RadioButtonProps {
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  children: ReactNode;
  className?: string;
  name: string;
}

export function RadioButton({
  value,
  checked,
  onChange,
  children,
  className = '',
  name,
}: RadioButtonProps) {
  return (
    <label
      className={`flex items-center gap-3 cursor-pointer group ${className}`}
      onClick={() => onChange(value)}
    >
      <div className='relative flex items-center justify-center'>
        <input
          type='radio'
          name={name}
          value={value}
          checked={checked}
          onChange={() => onChange(value)}
          className='sr-only'
        />
        <div
          className={`w-5 h-5 rounded-full border-2 transition-all ${
            checked
              ? 'border-purple-500 bg-purple-500'
              : 'border-white/40 bg-transparent group-hover:border-white/60'
          }`}
        >
          {checked && (
            <div className='absolute inset-0 flex items-center justify-center'>
              <div className='w-2.5 h-2.5 rounded-full bg-white'></div>
            </div>
          )}
        </div>
      </div>
      <span className='text-white group-hover:text-purple-200 transition-colors'>{children}</span>
    </label>
  );
}
