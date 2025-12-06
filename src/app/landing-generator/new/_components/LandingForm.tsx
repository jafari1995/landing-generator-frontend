'use client';

import { Button, GlassCard, RadioButton } from '@/components/primitives';
import { useState } from 'react';

interface LandingFormProps {
  onSubmit: (formData: unknown) => void;
  isSubmitting?: boolean;
}

export function LandingForm({ onSubmit, isSubmitting = false }: LandingFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    sourceType: 'default' as 'figma' | 'default',
    figmaLink: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className='flex flex-col items-center justify-center min-h-[calc(100vh-200px)] p-8'>
      <div className='max-w-2xl w-full'>
        <GlassCard className='p-8' hover={false}>
          <h2 className='text-2xl font-bold text-white mb-6 text-center'>اطلاعات لندینگ پیج</h2>
          <form onSubmit={handleSubmit} className='space-y-6'>
            <div>
              <label htmlFor='name' className='block text-white mb-2'>
                نام لندینگ پیج
              </label>
              <input
                id='name'
                type='text'
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className='w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500'
                placeholder='مثال: صفحه اصلی محصول'
              />
            </div>
            <div>
              <label htmlFor='description' className='block text-white mb-2'>
                توضیحات
              </label>
              <textarea
                id='description'
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className='w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none'
                placeholder='توضیحات مختصری درباره لندینگ پیج...'
                rows={4}
              />
            </div>
            <div>
              <label className='block text-white mb-3'>منبع طراحی</label>
              <div className='space-y-3'>
                <RadioButton
                  name='sourceType'
                  value='figma'
                  checked={formData.sourceType === 'figma'}
                  onChange={(value) =>
                    setFormData({ ...formData, sourceType: value as 'figma' | 'default' })
                  }
                >
                  اضافه کردن لینک فیگما
                </RadioButton>
                <RadioButton
                  name='sourceType'
                  value='default'
                  checked={formData.sourceType === 'default'}
                  onChange={(value) =>
                    setFormData({ ...formData, sourceType: value as 'figma' | 'default' })
                  }
                >
                  استفاده از تم پیش فرض
                </RadioButton>
              </div>
            </div>
            {formData.sourceType === 'figma' && (
              <div>
                <label htmlFor='figmaLink' className='block text-white mb-2'>
                  لینک فایل فیگما
                </label>
                <input
                  id='figmaLink'
                  type='url'
                  value={formData.figmaLink}
                  onChange={(e) => setFormData({ ...formData, figmaLink: e.target.value })}
                  className='w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500'
                  placeholder='https://www.figma.com/file/...'
                />
              </div>
            )}
            <div className='flex justify-end gap-4'>
              <Button
                type='submit'
                size='lg'
                className='px-8 py-3 font-bold shadow-2xl hover:shadow-purple-500/50 transition-all'
                disabled={isSubmitting}
              >
                {isSubmitting ? 'در حال تولید...' : 'ادامه به ویرایشگر'}
              </Button>
            </div>
          </form>
        </GlassCard>
      </div>
    </div>
  );
}
