export const templates = [
  {
    label: "صفحه فرود 1",
    content: `
   <div class="">
    <!--  desktop- header  -->
    <header class="container lg:flex hidden fixed left-0 right-0 h-[64px] py-4 w-full mx-auto font-semibold px-8	 text-xs text-[rgba(66,71,80)] top-0 font-semi-bold  justify-between items-center bg-white z-[1000] rtl">
      <nav class="flex gap-4  text-right  ">
        <a href="/">
          <div class="max-h-[31.26px] max-w-[120px] w-[113px]">
            <img src="https://diginext.ir/images/logo/4.png" alt="logo" class="object-contain h-full w-full" />
          </div>
        </a>
        <a href="/portfo" class="px-4">
          پورتفولیو و سرمایه‌گذاری
        </a>
        <a href="/academy/products" class="text-primary transition ">
          آکادمی
        </a>
        <a href="/blog" class="px-4">
          بلاگ
        </a>
        <a href="/mentors" class="px-4">
          منتور‌ها
        </a>
        <a href="/our-team" class="px-4">
          تیم ما
        </a>
      </nav>

      <div>
        <button
          type="button"
          class="bg-primary hover:bg-primary-700 text-white text-sm rounded-xl max-h-[41px] min-h-[41px] px-4 flex items-center justify-space w-full"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              opacity="0.4"
              d="M21.5 12.0098C21.5 17.2565 17.2467 21.5098 12 21.5098C6.75329 21.5098 2.5 17.2565 2.5 12.0098C2.5 6.76306 6.75329 2.50977 12 2.50977C17.2467 2.50977 21.5 6.76306 21.5 12.0098Z"
              fill="white"
              stroke="white"
            />
            <path
              d="M12 6.93994C9.93 6.93994 8.25 8.61994 8.25 10.6899C8.25 12.7199 9.84 14.3699 11.95 14.4299C11.98 14.4299 12.02 14.4299 12.04 14.4299C12.06 14.4299 12.09 14.4299 12.11 14.4299C12.12 14.4299 12.13 14.4299 12.13 14.4299C14.15 14.3599 15.74 12.7199 15.75 10.6899C15.75 8.61994 14.07 6.93994 12 6.93994Z"
              fill="white"
            />
            <path
              d="M18.7807 19.3602C17.0007 21.0002 14.6207 22.0102 12.0007 22.0102C9.3807 22.0102 7.0007 21.0002 5.2207 19.3602C5.4607 18.4502 6.1107 17.6202 7.0607 16.9802C9.7907 15.1602 14.2307 15.1602 16.9407 16.9802C17.9007 17.6202 18.5407 18.4502 18.7807 19.3602Z"
              fill="white"
            />
          </svg>
          <span class="text-sm ms-2 font-normal">ورود | ثبت‌نام</span>
        </button>
      </div>
    </header>
     <!-- mobile header  -->
    <header class=" flex lg:hidden fixed left-0 right-0 h-[64px] py-4 w-full mx-auto font-semibold px-8	 text-xs text-[rgba(66,71,80)] top-0 font-semi-bold  justify-between items-center bg-white z-[1000] rtl">
      <div class="flex items-center justify-between h-16 px-4 bg-white ">
        <button type="button" class="text-gray-800 hover:bg-gray-100 rounded-full p-2">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" class="w-6 h-6 text-current">
            <path
              opacity="0.4"
              d="M17.54 8.81C19.17 8.81 20.5 7.48 20.5 5.85C20.5 4.22 19.17 2.89 17.54 2.89C15.91 2.89 14.58 4.22 14.58 5.85C14.58 7.48 15.91 8.81 17.54 8.81Z"
              fill="currentColor"
            />
            <path
              d="M6.46 8.81C8.09 8.81 9.42 7.48 9.42 5.85C9.42 4.22 8.09 2.89 6.46 2.89C4.83 2.89 3.5 4.22 3.5 5.85C3.5 7.48 4.83 8.81 6.46 8.81Z"
              fill="currentColor"
            />
            <path
              d="M17.54 21.11C19.17 21.11 20.5 19.78 20.5 18.15C20.5 16.52 19.17 15.19 17.54 15.19C15.91 15.19 14.58 16.52 14.58 18.15C14.58 19.78 15.91 21.11 17.54 21.11Z"
              fill="currentColor"
            />
            <path
              opacity="0.4"
              d="M6.46 21.11C8.09 21.11 9.42 19.78 9.42 18.15C9.42 16.52 8.09 15.19 6.46 15.19C4.83 15.19 3.5 16.52 3.5 18.15C3.5 19.78 4.83 21.11 6.46 21.11Z"
              fill="currentColor"
            />
          </svg>
        </button>

        <a href="/" class="absolute left-1/2 transform -translate-x-1/2">
          <img src="https://diginext.ir/images/logo/4.png" alt="logo" class="h-8 w-auto object-contain" />
        </a>
      </div>
    </header>
     <!-- banner  -->

    <div class=" top-[64px]  bg-[#fb9a01] fixed left-0 px-8  right-0  text-white  z-[1000] ">
      <div class="mx-auto py-6 container  flex items-center justify-between">
        <div class="v-banner-text">
          <div>
            <div class="lg:text-xl ">Growth Battle – Fintech Edition</div>
          </div>
        </div>
        <div class="flex align-center py-0 justify-space-between text-sm">
          <span class="">اشتراک‌‌‌گذاری در:</span>
          <a class="mx-2" href="https://www.instagram.com/diginext.ir/" target="_blank">
            <span>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                class="v-icon notranslate v-theme--light v-icon--size-default"
              >
                <path
                  d="M16.19 2H7.81C4.17 2 2 4.17 2 7.81V16.18C2 19.83 4.17 22 7.81 22H16.18C19.82 22 21.99 19.83 21.99 16.19V7.81C22 4.17 19.83 2 16.19 2ZM12 15.88C9.86 15.88 8.12 14.14 8.12 12C8.12 9.86 9.86 8.12 12 8.12C14.14 8.12 15.88 9.86 15.88 12C15.88 14.14 14.14 15.88 12 15.88ZM17.92 6.88C17.87 7 17.8 7.11 17.71 7.21C17.61 7.3 17.5 7.37 17.38 7.42C17.26 7.47 17.13 7.5 17 7.5C16.73 7.5 16.48 7.4 16.29 7.21C16.2 7.11 16.13 7 16.08 6.88C16.03 6.76 16 6.63 16 6.5C16 6.37 16.03 6.24 16.08 6.12C16.13 5.99 16.2 5.89 16.29 5.79C16.52 5.56 16.87 5.45 17.19 5.52C17.26 5.53 17.32 5.55 17.38 5.58C17.44 5.6 17.5 5.63 17.56 5.67C17.61 5.7 17.66 5.75 17.71 5.79C17.8 5.89 17.87 5.99 17.92 6.12C17.97 6.24 18 6.37 18 6.5C18 6.63 17.97 6.76 17.92 6.88Z"
                  fill="currentColor"
                ></path>
              </svg>
            </span>
          </a>
          <a class="mx-2" href="https://x.com/diginextir?t=ge8wQ47L1_vxW3B8TLUAoA&amp;s=35" target="_blank">
            <span>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                class="v-icon notranslate v-theme--light v-icon--size-default"
              >
                <path
                  d="M22 5.89583C21.2626 6.21667 20.4743 6.43333 19.6436 6.53333C20.4912 6.03333 21.1439 5.24167 21.449 4.3C20.6565 4.7625 19.7792 5.1 18.8426 5.27917C18.0924 4.49167 17.0244 4 15.8462 4C13.5787 4 11.7436 5.80833 11.7436 8.0375C11.7436 8.35417 11.7775 8.6625 11.8495 8.95833C8.4378 8.79167 5.41174 7.18333 3.39013 4.7375C3.03836 5.33333 2.83492 6.02917 2.83492 6.76667C2.83492 8.16667 3.55965 9.40417 4.66158 10.1292C3.98771 10.1125 3.35198 9.92917 2.80102 9.625C2.80102 9.64167 2.80102 9.65833 2.80102 9.675C2.80102 11.6333 4.21657 13.2625 6.09409 13.6333C5.75079 13.725 5.38631 13.775 5.01335 13.775C4.75058 13.775 4.49205 13.75 4.242 13.7C4.7633 15.3042 6.28057 16.4708 8.07756 16.5042C6.67472 17.5875 4.90316 18.2333 2.97902 18.2333C2.64844 18.2333 2.3221 18.2125 2 18.175C3.81394 19.3333 5.97118 20 8.28523 20C15.8377 20 19.9657 13.8458 19.9657 8.50833C19.9657 8.33333 19.9614 8.15833 19.953 7.9875C20.754 7.41667 21.449 6.70417 22 5.89583Z"
                  fill="currentColor"
                ></path>
              </svg>
            </span>
          </a>
          <a class="mx-2" href="https://www.linkedin.com/company/digikalanext/" target="_blank">
            <span>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                class="v-icon notranslate v-theme--light v-icon--size-default"
              >
                <path
                  d="M13 21H9V9H13V11C13.8526 9.91525 15.1456 9.26857 16.525 9.237C19.0056 9.25077 21.0072 11.2694 21 13.75V21H17V14.25C16.84 13.1326 15.8818 12.3036 14.753 12.306C14.2593 12.3216 13.7932 12.5378 13.4624 12.9046C13.1316 13.2715 12.9646 13.7573 13 14.25V21ZM7 21H3V9H7V21ZM5 7C3.89543 7 3 6.10457 3 5C3 3.89543 3.89543 3 5 3C6.10457 3 7 3.89543 7 5C7 5.53043 6.78929 6.03914 6.41421 6.41421C6.03914 6.78929 5.53043 7 5 7Z"
                  fill="currentColor"
                ></path>
              </svg>
            </span>
          </a>
        </div>
      </div>
    </div>

    <main class="container mx-auto mt-[180px] px-8">
       <!-- Hero -->
      <div class="lg:text-2xl font-semibold   text-center">
        رقابت فین‌تکی‌ها برای رشد، مقیاس‌پذیری و جذب سرمایه
      </div>

      <div class="bg-white w-full min-h-[400px] text-sm  mt-8  rounded-xl relative bg-cover bg-no-repeat bg-center bg-[url(https://diginext.ir/images/battle-growth/growth-battle-event-header.jpg)]">
        <div class="absolute right-0 mx-4 left-0 font-semibold top-[16px] bottom-[16px] rounded-xl w-[calc(100% - 32px)] lg:w-[33%] bg-[#e7e9eb] p-4">
          <div class="text-primary ">زمان برگزاری</div>
          <div class="text-gray-800  text-xs  mt-2">۷، ۸ و ۹ خرداد ۱۴۰۴</div>

          <div class="text-primary mt-6">مهلت ثبت‌نام</div>
          <div class="text-gray-800  text-xs  mt-2">۱ خرداد ۱۴۰۴</div>

          <div class="text-primary mt-4">نوع برگزاری</div>
          <div class="text-gray-800 text-xs  mt-2">حضوری</div>

          <div class="text-primary  mt-6">مخاطبین رویداد</div>
          <div class="text-gray-800 text-xs  mt-2">
            تیم‌های استارتاپی حوزه فین‌تک که دارای مشتری فعال و درآمد اولیه هستند و چالش‌های واقعی در زمینه رشد و
            مقیاس‌پذیری دارند.
          </div>
          <div class="mt-8">
            <button
              type="button"
              class="bg-primary text-center hover:bg-primary-700 text-white text-sm rounded-xl max-h-[41px] min-h-[41px] px-4 flex items-center justify-center w-full"
            >
              <span class="text-sm ms-2 font-normal"> ثبت‌نام</span>
            </button>
          </div>
        </div>
      </div>

      <!-- content  -->
      <div>
      <h3 class="my-8 font-bold text-2xl">معرفی رویداد</h3>
      <p class="font-light text-sm leading-7">
        رقابت برای آینده فین‌تک رویدادی رقابتی، کاربردی و استراتژیک برای استارتاپ‌های فین‌تک در مراحل اولیه رشد است که
        دارای مشتری فعال و درآمد اولیه هستند. این رویداد، بستری برای شناسایی چالش‌های رشد و مقیاس‌پذیری و همچنین جذب
        سرمایه و ایجاد همکاری‌های تجاری فراهم می‌کند. «Growth Battle» به استارتاپ‌ها این امکان را می‌دهد که با ارائه‌ی
        مسائل واقعی کسب‌وکار خود در برابر داوران و منتورهای تخصصی، راهکارهایی عملی دریافت کرده و برای جذب سرمایه و
        ورود به بازارهای جدید آماده شوند. همچنین این رویداد، فرصتی ارزشمند برای پارتنرهای فین‌تک و سرمایه‌گذاران است
        تا تیم‌های توانمند، محصولات نوآورانه و استعدادهای برتر این حوزه را شناسایی کنند.
      </p>
      </div>
    </main>
  </div>
      `,
    media: "<img src='https://file.diginext.ir/main-diginext/682f3eda5be77.png' >",
  },
  {
    label: "صفحه فرود 2",
    content: `
        <section class="bg-blue-800 text-white py-20 text-center">
          <h1 class="text-5xl font-bold mb-6">خدمات ما</h1>
          <p class="text-xl mb-8">ما بهترین خدمات دیجیتال را ارائه می‌دهیم.</p>
          <button class="mt-6 px-6 py-2 bg-white text-blue-800 rounded">مشاهده بیشتر</button>
        </section>
      `,
    media: "<img src='https://file.diginext.ir/main-diginext/682f4031844f5.png' >",
  },
  {
    label: "صفحه فرود 3",
    content: `
        <section class="bg-gray-200 text-center py-20">
          <h1 class="text-4xl font-bold mb-6">تماس با ما</h1>
          <p class="text-lg mb-6">برای اطلاعات بیشتر با ما تماس بگیرید.</p>
          <form class="max-w-md mx-auto">
            <input type="email" class="border border-gray-300 p-2 rounded w-full mb-4" placeholder="ایمیل خود را وارد کنید" />
            <button class="bg-blue-500 text-white py-2 px-4 rounded w-full">ارسال</button>
          </form>
        </section>
      `,
    media: "<img src='https://file.diginext.ir/main-diginext/682f40b17cce0.png' >",
  },
];
