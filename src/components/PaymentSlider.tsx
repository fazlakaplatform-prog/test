'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

export default function PaymentSlider({ items }: { items: { src: string; alt: string }[] }) {
  return (
    <>
      <style jsx global>{`
        .payment-marquee .swiper-wrapper {
          transition-timing-function: linear !important;
        }
      `}</style>

      {/* 
         تعديل الخلفية:
         bg-transparent -> للوضع العادي (شفاف)
         dark:bg-white -> للوضع الداكن (أبيض)
         border-b border-slate-100 dark:border-slate-200 -> حدود فاصلة تناسب كل وضع
      */}
      <section className="py-10 bg-transparent dark:bg-white overflow-hidden border-b border-slate-100 dark:border-slate-200">
        <Swiper
          slidesPerView="auto"
          spaceBetween={60}
          loop={true}
          speed={4000}
          allowTouchMove={false}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          modules={[Autoplay]}
          className="payment-marquee"
        >
          {[...items, ...items].map((p, idx) => (
            <SwiperSlide key={idx} className="!w-auto flex items-center justify-center">
              <div className="h-12 w-auto opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-110 relative" style={{ width: '100px' }}>
                <img 
                  src={p.src} 
                  alt={p.alt} 
                  className="max-h-full max-w-[100px] w-auto object-contain mx-auto"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    </>
  );
}