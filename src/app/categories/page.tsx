'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import { Loader2 } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

// دالة مساعدة لتحويل روابط يوتيوب
const getYouTubeEmbedUrl = (url: string) => {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11)
    ? `https://www.youtube.com/embed/${match[2]}?autoplay=1&mute=1&loop=1&playlist=${match[2]}`
    : null;
};

export default function MainCategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [heroSlides, setHeroSlides] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/categories').then(r => r.json()),
      fetch('/api/global-hero').then(r => r.json())
    ])
    .then(([catsRes, slidesRes]) => {
      // === التعديل هنا: التحقق من نوع البيانات ===
      
      // 1. معالجة الفئات
      // إذا كانت الاستجابة مصفوفة استخدمها، وإذا كانت كائناً ابحث عن خاصية categories أو data
      let catsData = [];
      if (Array.isArray(catsRes)) {
        catsData = catsRes;
      } else if (catsRes?.categories && Array.isArray(catsRes.categories)) {
        catsData = catsRes.categories;
      } else if (catsRes?.data && Array.isArray(catsRes.data)) {
        catsData = catsRes.data;
      }
      setCategories(catsData);

      // 2. معالجة السلايدر
      let slidesData = [];
      if (Array.isArray(slidesRes)) {
        slidesData = slidesRes;
      } else if (slidesRes?.slides && Array.isArray(slidesRes.slides)) {
        slidesData = slidesRes.slides;
      } else if (slidesRes?.data && Array.isArray(slidesRes.data)) {
        slidesData = slidesRes.data;
      }
      setHeroSlides(slidesData);

    })
    .catch((err) => {
      console.error("Error fetching data:", err);
    })
    .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="h-screen bg-gray-100 dark:bg-black flex items-center justify-center transition-colors duration-300">
      <Loader2 className="animate-spin text-yellow-500" size={50} />
    </div>
  );

  return (
    <div className="bg-gray-50 dark:bg-black text-gray-900 dark:text-white min-h-screen transition-colors duration-300">
      
      {/* Hero Slider General */}
      {heroSlides.length > 0 && (
        <Swiper
          spaceBetween={0} 
          effect={'fade'} 
          pagination={{ clickable: true, dynamicBullets: true }}
          autoplay={{ delay: 4000 }} 
          modules={[Autoplay, Pagination, EffectFade]}
          className="h-[60vh] md:h-[70vh] w-full"
        >
          {heroSlides.map((slide: any) => {
            const ytUrl = getYouTubeEmbedUrl(slide.mediaUrl);
            
            return (
              <SwiperSlide key={slide.id} className="relative">
                {slide.mediaType === 'YOUTUBE' && ytUrl ? (
                  <iframe 
                    src={ytUrl}
                    className="w-full h-full object-cover pointer-events-none"
                    allow="autoplay; encrypted-media"
                    frameBorder="0"
                    allowFullScreen
                  />
                ) : slide.mediaType === 'VIDEO' ? (
                  <video autoPlay loop muted playsInline src={slide.mediaUrl} className="w-full h-full object-cover" />
                ) : (
                  <img src={slide.mediaUrl} className="w-full h-full object-cover" alt={slide.title} />
                )}
                
                <div className="absolute inset-0 bg-black/30 dark:bg-black/50 flex items-center justify-center">
                  <div className="text-center px-4">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-2 drop-shadow-lg">{slide.title}</h1>
                    <p className="text-lg text-gray-100 dark:text-gray-200 drop-shadow-md">{slide.subtitle}</p>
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
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">تصفح الفئات</h2>
            <p className="text-gray-500 dark:text-gray-400">اختر الفئة التي تناسب ذوقك</p>
        </div>

        {/* التحقق من وجود مصفوفة قبل الrender */}
        {categories.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {categories.map((cat: any) => (
              <Link href={`/categories/${cat.slug}`} key={cat.id} className="group">
                <div className="relative aspect-square rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 bg-white dark:bg-gray-900 shadow-sm dark:shadow-lg transition-all duration-500 hover:shadow-xl dark:hover:shadow-yellow-500/10 hover:border-yellow-400 dark:hover:border-yellow-500/50 hover:-translate-y-2">
                  <img 
                      src={cat.image || 'https://via.placeholder.com/300'} 
                      alt={cat.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent group-hover:from-black/70 transition-all" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-lg font-bold text-white">{cat.name}</h3>
                    <p className="text-xs text-gray-200 group-hover:text-yellow-400 transition">{cat._count?.products || 0} منتج</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          // رسالة في حال عدم وجود فئات
          <div className="text-center py-20 text-gray-500">
            <p>لا توجد فئات متاحة حالياً.</p>
          </div>
        )}
      </section>
    </div>
  );
}