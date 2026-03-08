'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import { Loader2 } from 'lucide-react';
import { useCurrentLocale } from '@/i18n/client';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const getYouTubeEmbedUrl = (url: string) => {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}?autoplay=1&mute=1&loop=1&playlist=${match[2]}` : null;
};

export default function MainCategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [heroSlides, setHeroSlides] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const locale = useCurrentLocale();

  useEffect(() => {
    Promise.all([
      fetch('/api/categories').then(r => r.json()),
      fetch('/api/global-hero').then(r => r.json())
    ])
    .then(([catsRes, slidesRes]) => {
      let catsData = [];
      if (Array.isArray(catsRes)) catsData = catsRes;
      else if (catsRes?.categories) catsData = catsRes.categories;
      setCategories(catsData);

      let slidesData = [];
      if (Array.isArray(slidesRes)) slidesData = slidesRes;
      else if (slidesRes?.slides) slidesData = slidesRes.slides;
      setHeroSlides(slidesData);
    })
    .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="h-screen bg-gray-100 dark:bg-black flex items-center justify-center">
      <Loader2 className="animate-spin text-yellow-500" size={50} />
    </div>
  );

  return (
    <div className="bg-gray-50 dark:bg-black text-gray-900 dark:text-white min-h-screen">
      
      {/* Hero Slider */}
      {heroSlides.length > 0 && (
        <Swiper spaceBetween={0} effect={'fade'} pagination={{ clickable: true }} autoplay={{ delay: 4000 }} modules={[Autoplay, Pagination, EffectFade]} className="h-[60vh] md:h-[70vh] w-full">
          {heroSlides.map((slide: any) => {
            const ytUrl = getYouTubeEmbedUrl(slide.mediaUrl);
            const title = locale === 'ar' ? slide.title : (slide.titleEn || slide.title);
            const subtitle = locale === 'ar' ? slide.subtitle : (slide.subtitleEn || slide.subtitle);
            
            return (
              <SwiperSlide key={slide.id} className="relative">
                {slide.mediaType === 'YOUTUBE' && ytUrl ? (
                  <iframe src={ytUrl} className="w-full h-full object-cover pointer-events-none" allow="autoplay; encrypted-media" frameBorder="0" />
                ) : slide.mediaType === 'VIDEO' ? (
                  <video autoPlay loop muted playsInline src={slide.mediaUrl} className="w-full h-full object-cover" />
                ) : (
                  <img src={slide.mediaUrl} className="w-full h-full object-cover" alt={title} />
                )}
                <div className="absolute inset-0 bg-black/30 dark:bg-black/50 flex items-center justify-center">
                  <div className="text-center px-4">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-2 drop-shadow-lg">{title}</h1>
                    <p className="text-lg text-gray-100 dark:text-gray-200 drop-shadow-md">{subtitle}</p>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      )}

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{locale === 'ar' ? 'تصفح الفئات' : 'Browse Categories'}</h2>
            <p className="text-gray-500 dark:text-gray-400">{locale === 'ar' ? 'اختر الفئة التي تناسب ذوقك' : 'Choose the category that suits your taste'}</p>
        </div>

        {categories.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {categories.map((cat: any) => {
               const catName = locale === 'ar' ? cat.name : (cat.nameEn || cat.name);
               return (
                  // تم التعديل هنا: استخدام cat.id مباشرة
                  <Link href={`/categories/${cat.id}`} key={cat.id} className="block group">
                    <div className="relative aspect-square rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 bg-white dark:bg-gray-900 shadow-sm transition-all duration-500 hover:shadow-xl hover:border-yellow-400 hover:-translate-y-2">
                      
                      <img 
                        src={cat.image || 'https://via.placeholder.com/300'} 
                        alt={catName} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 pointer-events-none" 
                      />
                      
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent group-hover:from-black/70 transition-all pointer-events-none" />
                      
                      <div className="absolute bottom-0 left-0 right-0 p-4 pointer-events-none">
                        <h3 className="text-lg font-bold text-white">{catName}</h3>
                        <p className="text-xs text-gray-200 group-hover:text-yellow-400 transition">{cat._count?.products || 0} {locale === 'ar' ? 'منتج' : 'Products'}</p>
                      </div>
                    </div>
                  </Link>
               );
            })}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-500">
            <p>{locale === 'ar' ? 'لا توجد فئات متاحة حالياً.' : 'No categories available.'}</p>
          </div>
        )}
      </section>
    </div>
  );
}