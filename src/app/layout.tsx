import type { Metadata } from 'next';
import '../styles/global.css';

export const metadata: Metadata = {
  title: 'سازنده لندینگ پیج - ساخت صفحات لندینگ با هوش مصنوعی',
  description: 'ساخت لندینگ پیج حرفه‌ای بدون نیاز به کدنویسی با ویرایشگر بصری قدرتمند',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='fa' dir='rtl'>
      <body className='bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 min-h-screen'>
        {children}
      </body>
    </html>
  );
}
