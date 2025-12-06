import { iconMapper } from "./icons";
export const diginext = [
  {
    id: "diginext-header-desktop",
    label: "Header Desktop",
    content: `
  <header class="fixed top-0 left-0 w-full bg-white z-[1000] rtl">
    <div class="h-[64px] flex items-center">
      <div class="container mx-auto flex items-center justify-between px-4">
  
        <!-- Navigation Links -->
        <nav class="flex gap-4 text-sm font-medium items-center text-right ">
        <a href="/">
          <div class="max-h-[31.26px] max-w-[120px] w-[113px]">
            <img
              src="https://diginext.ir/images/logo/4.png"
              alt="logo"
              class="object-contain h-full w-full"
            />
          </div>
        </a>
          <a href="/portfo" class="text-gray-800  h-[hamedpx] w-[3px] hover:text-primary transition">پورتفولیو و سرمایه‌گذاری</a>
          <a href="/academy/products" class="text-primary transition ">آکادمی</a>
          <a href="/blog" class="text-gray-800 hover:text-primary transition">بلاگ</a>
          <a href="/mentors" class="text-gray-800 hover:text-primary transition">منتور‌ها</a>
          <a href="/our-team" class="text-gray-800 hover:text-primary transition">تیم ما</a>
        </nav>
  
        <!-- CTA Button -->
        <button type="button" class="h-[41px] text-white px-4 rounded-2xl flex items-center bg-primary">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path opacity="0.4" d="M21.5 12.0098C21.5 17.2565 17.2467 21.5098 12 21.5098C6.75329 21.5098 2.5 17.2565 2.5 12.0098C2.5 6.76306 6.75329 2.50977 12 2.50977C17.2467 2.50977 21.5 6.76306 21.5 12.0098Z" fill="white" stroke="white"/>
            <path d="M12 6.93994C9.93 6.93994 8.25 8.61994 8.25 10.6899C8.25 12.7199 9.84 14.3699 11.95 14.4299C11.98 14.4299 12.02 14.4299 12.04 14.4299C12.06 14.4299 12.09 14.4299 12.11 14.4299C12.12 14.4299 12.13 14.4299 12.13 14.4299C14.15 14.3599 15.74 12.7199 15.75 10.6899C15.75 8.61994 14.07 6.93994 12 6.93994Z" fill="white"/>
            <path d="M18.7807 19.3602C17.0007 21.0002 14.6207 22.0102 12.0007 22.0102C9.3807 22.0102 7.0007 21.0002 5.2207 19.3602C5.4607 18.4502 6.1107 17.6202 7.0607 16.9802C9.7907 15.1602 14.2307 15.1602 16.9407 16.9802C17.9007 17.6202 18.5407 18.4502 18.7807 19.3602Z" fill="white"/>
          </svg>
          <span class="text-sm ms-2">ورود | ثبت‌نام</span>
        </button>
      </div>
    </div>
  </header>
      `,
  },
  {
    id: "diginext-header-mobile",
    label: "Header Mobile",
    content: `
 <div class="flex items-center justify-between h-16 px-4 bg-white shadow">
  <!-- Left Icon Button -->
  <button type="button" class="text-gray-800 hover:bg-gray-100 rounded-full p-2">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" class="w-6 h-6 text-current">
      <path opacity="0.4" d="M17.54 8.81C19.17 8.81 20.5 7.48 20.5 5.85C20.5 4.22 19.17 2.89 17.54 2.89C15.91 2.89 14.58 4.22 14.58 5.85C14.58 7.48 15.91 8.81 17.54 8.81Z" fill="currentColor"/>
      <path d="M6.46 8.81C8.09 8.81 9.42 7.48 9.42 5.85C9.42 4.22 8.09 2.89 6.46 2.89C4.83 2.89 3.5 4.22 3.5 5.85C3.5 7.48 4.83 8.81 6.46 8.81Z" fill="currentColor"/>
      <path d="M17.54 21.11C19.17 21.11 20.5 19.78 20.5 18.15C20.5 16.52 19.17 15.19 17.54 15.19C15.91 15.19 14.58 16.52 14.58 18.15C14.58 19.78 15.91 21.11 17.54 21.11Z" fill="currentColor"/>
      <path opacity="0.4" d="M6.46 21.11C8.09 21.11 9.42 19.78 9.42 18.15C9.42 16.52 8.09 15.19 6.46 15.19C4.83 15.19 3.5 16.52 3.5 18.15C3.5 19.78 4.83 21.11 6.46 21.11Z" fill="currentColor"/>
    </svg>
  </button>

  <!-- Center Logo -->
  <a href="/" class="absolute left-1/2 transform -translate-x-1/2">
    <img src="https://diginext.ir/images/logo/4.png" alt="logo" class="h-8 w-auto object-contain" />
  </a>

  <!-- Right Avatar + Dropdown -->
    <button type="button" class="flex items-center space-x-2 h-10 px-2 min-w-fit">
        ${iconMapper["icon-user-default"].content}
    </button>
</div>
      `,
  },
  {
    id: "diginext-btn",
    label: "Button",
    content: `
  <button
    type="button"
    class="h-[41px] bg-primary text-white px-4 rounded-2xl flex items-center"
  >
      ${iconMapper["icon-user-default"].content}

    <span class="text-sm ms-2">دکمه</span>
  </button>
      `,
  },
  {
    id: "diginext-table",
    label: "Table ",
    content: `
   <div class="v-card-text px-0 text-body-1" style=""><div class="text-h3 text-text-heading">جدول زمان‌بندی رویداد</div><div class="overflow-x-auto" dir="rtl"><figure class="w-full overflow-auto"><table class="w-full border-separate border-spacing-x-2 border-spacing-y-1" dir="rtl"><thead><tr><th class="text-right px-2 py-1 font-bold border-b border-r w-1/4 sm:w-1/5 lg:w-1/6">مراحل</th><th class="text-right px-2 py-1 font-bold border-b border-r w-1/4 sm:w-1/5 lg:w-1/6">تاریخ</th><th class="text-right px-2 py-1 font-bold border-b border-l w-2/4 sm:w-3/5 lg:w-4/6">توضیحات</th></tr></thead><tbody><tr><td class="px-2 py-1 text-right border-b border-r">فراخوان</td><td class="px-2 py-1 text-right border-b border-r">تا ۱ خرداد</td><td class="px-2 py-1 text-right border-b border-l"> پذیرش استارتاپ‌های دارای تیم، مشتری فعال و درآمد اولیه </td></tr><tr><td class="px-2 py-1 text-right border-b border-r">برگزاری رویداد</td><td class="px-2 py-1 text-right border-b border-l">۷، ۸ و ۹ خرداد</td><td class="px-2 py-1 text-right border-b border-l">به‌صورت حضوری در تهران برگزار می‌شود</td></tr><tr><td class="px-2 py-1 text-right border-b border-r">روز اول - شناخت و ارائه چالش‌ها</td><td class="px-2 py-1 text-right border-b border-l">۷ خرداد</td><td class="px-2 py-1 text-right border-b border-l"> جلسات منتورینگ تخصصی + ارائه‌ی کوتاه (Pitch) از سوی استارتاپ‌ها درباره چالش‌های رشد و مقیاس‌پذیری + کارگاه آموزشی </td></tr><tr><td class="px-2 py-1 text-right border-b border-r">روز دوم - منتورینگ و کارگاه‌ها</td><td class="px-2 py-1 text-right border-b border-l">۸ خرداد</td><td class="px-2 py-1 text-right border-b border-l"> جلسات منتورینگ تخصصی + کارگاه‌های آموزشی در زمینه رشد، جذب سرمایه و توسعه محصول </td></tr><tr><td class="px-2 py-1 text-right border-b border-r">روز سوم - ارائه نهایی و داوری</td><td class="px-2 py-1 text-right border-b border-l">۹ خرداد</td><td class="px-2 py-1 text-right border-b border-l"> ارائه‌ی راهکارهای توسعه‌محور توسط استارتاپ‌ها + انتخاب تیم‌های برتر توسط داوران و سرمایه‌گذاران </td></tr></tbody></table></figure></div></div>
    `,
  },
];
