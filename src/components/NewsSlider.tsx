// components/NewsSlider.tsx
'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import Link from 'next/link';
import 'swiper/css';

export default function NewsSlider({ items }: { items: { title: string; link: string }[] }) {
  return (
    <>
      <style jsx global>{`
        .news-marquee .swiper-wrapper {
          transition-timing-function: linear !important;
        }
      `}</style>

      {/* تمت إزالة z-50 و relative من هنا */}
      <div className="bg-yellow-500 py-3 shadow-md font-bold overflow-hidden">
        <Swiper
          slidesPerView="auto"
          spaceBetween={50}
          loop={true}
          speed={5000}
          allowTouchMove={false}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          modules={[Autoplay]}
          className="news-marquee"
        >
          {[...items, ...items].map((item, idx) => (
            <SwiperSlide key={idx} className="!w-auto flex items-center">
              <Link 
                href={item.link} 
                className="text-black text-sm whitespace-nowrap hover:underline mx-4"
              >
                {item.title}
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
}