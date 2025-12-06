'use client';

import { Button } from '@/components/primitives';

interface AIStarterProps {
  onStart: () => void;
}

export function AIStarter({ onStart }: AIStarterProps) {
  return (
    <div className='flex flex-col items-center justify-center min-h-[calc(100vh-200px)] p-8 text-center'>
      <div className='max-w-3xl w-full space-y-8'>
        {/* Main CTA Section */}
        <div className='space-y-6'>
          <h1 className='text-3xl md:text-4xl font-bold text-white mb-4'>
            لندینگ پیج خود را در چند دقیقه بسازید
          </h1>
          <p className='text-sm md:text-base text-white/80 mb-8 max-w-2xl mx-auto'>
            با هوش مصنوعی، کامپوننت‌ها و صفحات لندینگ حرفه‌ای خود را به سرعت ایجاد کنید
          </p>
        </div>

        {/* Features Grid */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-10'>
          <div className='bg-white/10 rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all'>
            <div className='text-5xl mb-4'>✨</div>
            <h3 className='text-xl font-bold text-white mb-2'>کامپوننت‌های AI</h3>
            <p className='text-white/70'>با پرامپت‌های ساده، کامپوننت‌های حرفه‌ای ایجاد کنید</p>
          </div>
          <div className='bg-white/10 rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all'>
            <div className='text-5xl mb-4'>🎨</div>
            <h3 className='text-xl font-bold text-white mb-2'>Figma Integration</h3>
            <p className='text-white/70'>طراحی‌های Figma خود را به کامپوننت تبدیل کنید</p>
          </div>
          <div className='bg-white/10 rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all'>
            <div className='text-5xl mb-4'>⚡</div>
            <h3 className='text-xl font-bold text-white mb-2'>سریع و آسان</h3>
            <p className='text-white/70'>در کمتر از ۵ دقیقه لندینگ پیج خود را آماده کنید</p>
          </div>
        </div>

        {/* Main CTA Button */}
        <div className='space-y-4'>
          <Button
            onClick={onStart}
            size='lg'
            className='w-full md:w-auto px-12 py-6 text-xl font-bold shadow-2xl hover:shadow-purple-500/50 transition-all'
          >
            شروع کنید - رایگان است!
          </Button>
        </div>
      </div>
    </div>
  );
}
