// app/panel/page.tsx
import Link from 'next/link';
import { Button, Badge, GlassCard } from '@/components/primitives';

const landings = [
  { id: '1', name: 'Black Friday', created: '2024-11-01', status: 'Published' },
  { id: '2', name: 'New Year', created: '2025-01-10', status: 'Draft' },
];

export default function LandingListPage() {
  return (
    <div className='font-yekan'>
      <div className='flex justify-between items-center mb-8'>
        <h2 className='text-3xl font-bold text-white'>لیست صفحات لندینگ</h2>
        <Button href='/landing-generator/new' variant='primary'>
          + ساخت لندینگ جدید
        </Button>
      </div>

      <div className='overflow-x-auto'>
        <GlassCard className='overflow-hidden'>
          <table className='min-w-full'>
            <thead className='bg-white/10'>
              <tr>
                <th className='px-6 py-4 text-right text-white font-semibold'>عنوان</th>
                <th className='px-6 py-4 text-right text-white font-semibold'>ساخته شده در</th>
                <th className='px-6 py-4 text-right text-white font-semibold'>وضعیت</th>
                <th className='px-6 py-4 text-right text-white font-semibold'>اکشن ها</th>
              </tr>
            </thead>
            <tbody>
              {landings.map((landing, index) => (
                <tr
                  key={landing.id}
                  className={`border-t border-white/10 ${
                    index % 2 === 0 ? 'bg-white/5' : 'bg-white/10'
                  } hover:bg-white/15 transition-colors`}
                >
                  <td className='px-6 py-4 text-white'>{landing.name}</td>
                  <td className='px-6 py-4 text-gray-300'>{landing.created}</td>
                  <td className='px-6 py-4'>
                    <Badge variant={landing.status === 'Published' ? 'success' : 'warning'}>
                      {landing.status === 'Published' ? 'منتشر شده' : 'پیش‌نویس'}
                    </Badge>
                  </td>
                  <td className='px-6 py-4'>
                    <Link
                      href={`/panel/${landing.id}`}
                      className='text-purple-300 hover:text-purple-200 font-medium transition-colors'
                    >
                      ویرایش
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </GlassCard>
      </div>
    </div>
  );
}
