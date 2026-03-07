'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import { Loader2, Package, Grid3X3, Info, ArrowRight } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import PackageCard from '@/components/PackageCard';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

// دالة تحويل روابط يوتيوب
const getYouTubeEmbedUrl = (url: string) => {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11)
    ? `https://www.youtube.com/embed/${match[2]}?autoplay=1&mute=1&loop=1&playlist=${match[2]}`
    : null;
};

export default function CategoryDetailPage() {
  const params = useParams();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getData = async () => {
      try {
        const catsRes = await fetch('/api/categories');
        const cats = await catsRes.json();
        const cat = cats.find((c: any) => c.slug === params.slug);

        if (cat) {
          const [prodsRes, packsRes] = await Promise.all([
            fetch(`/api/products?categoryId=${cat.id}`),
            fetch(`/api/packages?categoryId=${cat.id}`)
          ]);
          
          const prods = await prodsRes.json();
          const packs = await packsRes.json();

          setData({ category: cat, products: prods, packages: packs });
        }
      } catch (error) {
        console.error("Failed to fetch category data", error);
      } finally {
        setLoading(false);
      }
    };
    getData();
  }, [params.slug]);

  // شاشة التحميل
  if (loading) return (
    <div className="h-screen bg-gray-100 dark:bg-black flex flex-col items-center justify-center gap-4 transition-colors duration-300">
      <Loader2 className="animate-spin text-yellow-500" size={50} />
      <span className="text-gray-500 dark:text-gray-400 text-sm">جاري تحميل الفئة...</span>
    </div>
  );

  // حالة عدم وجود الفئة
  if (!data) return (
    <div className="h-screen bg-gray-100 dark:bg-black text-gray-900 dark:text-white flex flex-col items-center justify-center transition-colors duration-300">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">404</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-6">لم يتم العثور على هذه الفئة</p>
        <a href="/categories" className="px-6 py-2 bg-yellow-500 text-black rounded-lg font-bold text-sm inline-flex items-center gap-2 hover:bg-yellow-400 transition-colors">
          <ArrowRight size={18} />
          العودة للفئات
        </a>
      </div>
    </div>
  );

  const { category, products, packages } = data;

  return (
    <div className="bg-gray-50 dark:bg-black text-gray-900 dark:text-white min-h-screen transition-colors duration-300">
      
      {/* === قسم الهيرو (Hero Section) === */}
      {category.heroSlides && category.heroSlides.length > 0 ? (
        <Swiper
          spaceBetween={0}
          effect={'fade'}
          pagination={{ clickable: true, dynamicBullets: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          modules={[Autoplay, Pagination, EffectFade]}
          className="h-[70vh] md:h-[80vh] w-full relative"
        >
          {category.heroSlides.map((slide: any) => {
            const ytUrl = getYouTubeEmbedUrl(slide.mediaUrl);
            return (
              <SwiperSlide key={slide.id} className="relative">
                {slide.mediaType === 'YOUTUBE' && ytUrl ? (
                  <iframe src={ytUrl} className="w-full h-full object-cover pointer-events-none" allow="autoplay; encrypted-media" frameBorder="0" />
                ) : slide.mediaType === 'VIDEO' ? (
                  <video autoPlay loop muted playsInline src={slide.mediaUrl} className="w-full h-full object-cover" />
                ) : (
                  <img src={slide.mediaUrl} className="w-full h-full object-cover" alt={slide.title || category.name} />
                )}
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                
                <div className="absolute bottom-16 md:bottom-24 right-0 left-0 px-6 md:px-16 text-right z-10">
                  <span className="text-yellow-400 text-xs uppercase tracking-widest font-bold mb-2 block">Collection</span>
                  <h1 className="text-4xl md:text-6xl font-bold mb-3 drop-shadow-lg text-white">{slide.title || category.name}</h1>
                  <p className="text-gray-100 text-lg max-w-xl ml-auto">{slide.subtitle || category.description}</p>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      ) : (
        // هيرو ثابت
        <div className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden">
          {category.image ? (
            <img 
              src={category.image} 
              alt={category.name} 
              className="w-full h-full object-cover opacity-80 dark:opacity-40"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-900 dark:to-black" />
          )}
          
          <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-black via-white/50 dark:via-black/30 to-transparent" />
          
          <div className="absolute bottom-16 md:bottom-24 right-0 left-0 px-6 md:px-16 text-right z-10">
            <span className="inline-block px-3 py-1 border border-yellow-500/50 text-yellow-600 dark:text-yellow-500 rounded-full text-xs font-bold mb-4 bg-white/50 dark:bg-black/30 backdrop-blur-sm">
              {category.name}
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg text-gray-900 dark:text-white">{category.name}</h1>
            {category.description && (
              <p className="text-gray-700 dark:text-gray-300 text-lg md:text-xl max-w-xl ml-auto leading-relaxed">{category.description}</p>
            )}
          </div>
        </div>
      )}

      {/* === محتوى الصفحة === */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-16 space-y-20">

        {/* قسم الباقات (Packages) */}
        {packages.length > 0 && (
          <section>
            <div className="flex items-center gap-4 mb-10 border-b border-gray-200 dark:border-gray-800 pb-4">
              <div className="p-2 bg-yellow-100 dark:bg-yellow-500/10 rounded-lg">
                <Package className="text-yellow-600 dark:text-yellow-500" size={24} />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold">باقات مميزة</h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">عروض حصرية تضم أفضل القطع بأسعار خاصة</p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {packages.map((pkg: any) => (
                <div key={pkg.id} className="transform hover:-translate-y-2 transition-all duration-300">
                  <PackageCard pkg={pkg} />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* قسم المنتجات (Products) */}
        {products.length > 0 && (
          <section>
            <div className="flex items-center gap-4 mb-10 border-b border-gray-200 dark:border-gray-800 pb-4">
              <div className="p-2 bg-blue-100 dark:bg-blue-500/10 rounded-lg">
                <Grid3X3 className="text-blue-600 dark:text-blue-500" size={24} />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold">جميع المنتجات</h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{products.length} منتج في هذه الفئة</p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.map((prod: any) => (
                <div key={prod.id} className="transform hover:-translate-y-2 transition-all duration-300">
                  <ProductCard product={prod} />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* حالة عدم وجود محتوى */}
        {products.length === 0 && packages.length === 0 && (
          <div className="text-center py-20 border border-dashed border-gray-300 dark:border-gray-700 rounded-2xl bg-white dark:bg-transparent">
            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Info size={24} className="text-gray-400 dark:text-gray-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-700 dark:text-gray-300 mb-2">لا توجد منتجات حالياً</h3>
            <p className="text-gray-500 dark:text-gray-600 text-sm">يتم العمل على إضافة منتجات جديدة لهذه الفئة قريباً.</p>
          </div>
        )}
      </div>
    </div>
  );
}