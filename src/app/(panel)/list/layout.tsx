'use client';

import { PageContainer, Sidebar } from '@/components/primitives';

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <PageContainer className='text-white flex'>
      <Sidebar />
      <main className='flex-1 p-8 overflow-y-auto'>{children}</main>
    </PageContainer>
  );
}
