'use client';

import {
  PageContainer,
  Navbar,
  Button,
  Section,
  FeatureCard,
  GradientText,
  GlassCard,
} from '@/components/primitives';

export default function Home() {
  return (
    <PageContainer>
      <Navbar />

      {/* Hero Section */}
      <Section className='text-center' containerClassName='max-w-4xl mx-auto'>
        <h1 className='text-5xl md:text-7xl font-bold text-white mb-6 leading-tight'>
          ساخت لندینگ پیج حرفه‌ای
          <br />
          <GradientText>با هوش مصنوعی</GradientText>
        </h1>
        <p className='text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed'>
          بدون نیاز به کدنویسی، صفحات لندینگ زیبا و حرفه‌ای خود را با ویرایشگر بصری قدرتمند بسازید
        </p>
        <div className='flex flex-col sm:flex-row gap-4 justify-center'>
          <Button href='/landing-generator/new' size='lg' variant='primary'>
            شروع کنید
          </Button>
          <Button href='/list' size='lg' variant='secondary'>
            مشاهده نمونه‌ها
          </Button>
        </div>
      </Section>

      {/* Features Section */}
      <Section containerClassName='max-w-6xl mx-auto'>
        <h2 className='text-4xl font-bold text-center text-white mb-16'>چرا ما را انتخاب کنید؟</h2>
        <div className='grid md:grid-cols-3 gap-8'>
          <FeatureCard
            icon='🎨'
            title='ویرایشگر بصری'
            description='با استفاده از ویرایشگر کشیدن و رها کردن، صفحات خود را به راحتی طراحی کنید. بدون نیاز به دانش برنامه‌نویسی'
            gradientFrom='from-purple-500'
            gradientTo='to-pink-500'
          />
          <FeatureCard
            icon='⚡'
            title='سریع و آسان'
            description='در عرض چند دقیقه لندینگ پیج خود را بسازید. قالب‌های آماده و کامپوننت‌های پیش‌ساخته سرعت کار را افزایش می‌دهند'
            gradientFrom='from-blue-500'
            gradientTo='to-cyan-500'
          />
          <FeatureCard
            icon='📱'
            title='واکنش‌گرا (Responsive)'
            description='صفحات شما به صورت خودکار برای تمام دستگاه‌ها از موبایل تا دسکتاپ بهینه می‌شوند'
            gradientFrom='from-green-500'
            gradientTo='to-emerald-500'
          />
          <FeatureCard
            icon='🎯'
            title='کامپوننت‌های آماده'
            description='کتابخانه گسترده‌ای از کامپوننت‌ها و آیکون‌های آماده برای استفاده در طراحی شما'
            gradientFrom='from-orange-500'
            gradientTo='to-red-500'
          />
          <FeatureCard
            icon='💾'
            title='ذخیره و مدیریت'
            description='تمام صفحات خود را ذخیره کنید و در هر زمان به آن‌ها دسترسی داشته باشید'
            gradientFrom='from-indigo-500'
            gradientTo='to-purple-500'
          />
          <FeatureCard
            icon='🚀'
            title='خروجی HTML/CSS'
            description='کد HTML و CSS خالص صفحات خود را دریافت کنید و در هر جایی استفاده کنید'
            gradientFrom='from-pink-500'
            gradientTo='to-rose-500'
          />
        </div>
      </Section>

      {/* CTA Section */}
      <Section containerClassName='max-w-4xl mx-auto'>
        <GlassCard className='bg-gradient-to-r from-purple-600/20 to-pink-600/20 p-12 text-center'>
          <h2 className='text-4xl font-bold text-white mb-6'>آماده ساخت لندینگ پیج خود هستید؟</h2>
          <p className='text-xl text-gray-300 mb-8'>
            همین حالا شروع کنید و اولین لندینگ پیج خود را در کمتر از ۵ دقیقه بسازید
          </p>
          <Button href='/landing-generator/new' size='lg' variant='primary' className='text-xl'>
            ساخت صفحه جدید
          </Button>
        </GlassCard>
      </Section>

      {/* Footer */}
      <footer className='container mx-auto px-4 py-8 border-t border-white/10'>
        <div className='text-center text-gray-400'>
          <p>© این سایت متعلق به حامد است</p>
        </div>
      </footer>
    </PageContainer>
  );
}
