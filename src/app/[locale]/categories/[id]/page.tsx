'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import { Loader2, Package, Grid3X3, Info, ArrowRight } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import PackageCard from '@/components/PackageCard';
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

export default function CategoryDetailPage() {
  const params = useParams();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const locale = useCurrentLocale();

  useEffect(() => {
    const getData = async () => {
      try {
        setLoading(true);
        
        // التعديل هنا: استخدام params.id لأن المجلد اسمه [id]
        const catRes = await fetch(`/api/categories/${params.id}`);
        
        if (!catRes.ok) {
            setData(null);
            return;
        }

        const category = await catRes.json();

        // جلب المنتجات والباقات
        const [prodsRes, packsRes] = await Promise.all([
          fetch(`/api/products?categoryId=${category.id}`),
          fetch(`/api/packages?categoryId=${category.id}`)
        ]);
        
        const prods = await prodsRes.json();
        const packs = await packsRes.json();
        
        setData({ category, products: prods, packages: packs });

      } catch (error) {
        console.error("Failed to fetch category data", error);
        setData(null);
      } finally {
        setLoading(false);
      }
    };
    
    // التعديل هنا: التحقق من params.id
    if (params.id) {
        getData();
    }
  }, [params.id]);

  if (loading) return (
    <div className="h-screen bg-gray-100 dark:bg-black flex flex-col items-center justify-center gap-4">
      <Loader2 className="animate-spin text-yellow-500" size={50} />
      <span className="text-gray-500 dark:text-gray-400 text-sm">{locale === 'ar' ? 'جاري تحميل الفئة...' : 'Loading category...'}</span>
    </div>
  );

  if (!data) return (
    <div className="h-screen bg-gray-100 dark:bg-black text-gray-900 dark:text-white flex flex-col items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">404</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-6">{locale === 'ar' ? 'لم يتم العثور على هذه الفئة' : 'Category not found'}</p>
        <a href="/categories" className="px-6 py-2 bg-yellow-500 text-black rounded-lg font-bold text-sm inline-flex items-center gap-2 hover:bg-yellow-400 transition-colors">
          <ArrowRight size={18} />
          {locale === 'ar' ? 'العودة للفئات' : 'Back to Categories'}
        </a>
      </div>
    </div>
  );

  const { category, products, packages } = data;
  const catName = locale === 'ar' ? category.name : (category.nameEn || category.name);
  const catDesc = locale === 'ar' ? category.description : (category.descriptionEn || category.description);

  return (
    <div className="bg-gray-50 dark:bg-black text-gray-900 dark:text-white min-h-screen">
      
      {/* === قسم الهيرو === */}
      {category.heroSlides && category.heroSlides.length > 0 ? (
        <Swiper spaceBetween={0} effect={'fade'} pagination={{ clickable: true }} autoplay={{ delay: 5000, disableOnInteraction: false }} modules={[Autoplay, Pagination, EffectFade]} className="h-[70vh] md:h-[80vh] w-full relative">
          {category.heroSlides.map((slide: any) => {
            const ytUrl = getYouTubeEmbedUrl(slide.mediaUrl);
            const slideTitle = locale === 'ar' ? slide.title : (slide.titleEn || slide.title);
            const slideSub = locale === 'ar' ? slide.subtitle : (slide.subtitleEn || slide.subtitle);
            
            return (
              <SwiperSlide key={slide.id} className="relative">
                {slide.mediaType === 'YOUTUBE' && ytUrl ? (
                  <iframe src={ytUrl} className="w-full h-full object-cover pointer-events-none" allow="autoplay; encrypted-media" frameBorder="0" />
                ) : slide.mediaType === 'VIDEO' ? (
                  <video autoPlay loop muted playsInline src={slide.mediaUrl} className="w-full h-full object-cover" />
                ) : (
                  <img src={slide.mediaUrl} className="w-full h-full object-cover" alt={slideTitle || catName} />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                <div className="absolute bottom-16 md:bottom-24 right-0 left-0 px-6 md:px-16 text-right z-10">
                  <span className="text-yellow-400 text-xs uppercase tracking-widest font-bold mb-2 block">Collection</span>
                  <h1 className="text-4xl md:text-6xl font-bold mb-3 drop-shadow-lg text-white">{slideTitle || catName}</h1>
                  <p className="text-gray-100 text-lg max-w-xl ml-auto">{slideSub || catDesc}</p>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      ) : (
        <div className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden">
          {category.image ? (
            <img src={category.image} alt={catName} className="w-full h-full object-cover opacity-80 dark:opacity-40" />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-900 dark:to-black" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-black via-white/50 dark:via-black/30 to-transparent" />
          <div className="absolute bottom-16 md:bottom-24 right-0 left-0 px-6 md:px-16 text-right z-10">
            <span className="inline-block px-3 py-1 border border-yellow-500/50 text-yellow-600 dark:text-yellow-500 rounded-full text-xs font-bold mb-4 bg-white/50 dark:bg-black/30 backdrop-blur-sm">{catName}</span>
            <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg text-gray-900 dark:text-white">{catName}</h1>
            {catDesc && <p className="text-gray-700 dark:text-gray-300 text-lg md:text-xl max-w-xl ml-auto leading-relaxed">{catDesc}</p>}
          </div>
        </div>
      )}

      {/* === محتوى الصفحة === */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-16 space-y-20">

        {packages.length > 0 && (
          <section>
            <div className="flex items-center gap-4 mb-10 border-b border-gray-200 dark:border-gray-800 pb-4">
              <div className="p-2 bg-yellow-100 dark:bg-yellow-500/10 rounded-lg"><Package className="text-yellow-600 dark:text-yellow-500" size={24} /></div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold">{locale === 'ar' ? 'باقات مميزة' : 'Featured Packages'}</h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{locale === 'ar' ? 'عروض حصرية تضم أفضل القطع بأسعار خاصة' : 'Exclusive offers with special prices'}</p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {packages.map((pkg: any) => (<div key={pkg.id} className="transform hover:-translate-y-2 transition-all duration-300"><PackageCard pkg={pkg} /></div>))}
            </div>
          </section>
        )}

        {products.length > 0 && (
          <section>
            <div className="flex items-center gap-4 mb-10 border-b border-gray-200 dark:border-gray-800 pb-4">
              <div className="p-2 bg-blue-100 dark:bg-blue-500/10 rounded-lg"><Grid3X3 className="text-blue-600 dark:text-blue-500" size={24} /></div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold">{locale === 'ar' ? 'جميع المنتجات' : 'All Products'}</h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{products.length} {locale === 'ar' ? 'منتج في هذه الفئة' : 'products in this category'}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.map((prod: any) => (<div key={prod.id} className="transform hover:-translate-y-2 transition-all duration-300"><ProductCard product={prod} /></div>))}
            </div>
          </section>
        )}

        {products.length === 0 && packages.length === 0 && (
          <div className="text-center py-20 border border-dashed border-gray-300 dark:border-gray-700 rounded-2xl bg-white dark:bg-transparent">
            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4"><Info size={24} className="text-gray-400 dark:text-gray-500" /></div>
            <h3 className="text-xl font-bold text-gray-700 dark:text-gray-300 mb-2">{locale === 'ar' ? 'لا توجد منتجات حالياً' : 'No products yet'}</h3>
            <p className="text-gray-500 dark:text-gray-600 text-sm">{locale === 'ar' ? 'يتم العمل على إضافة منتجات جديدة لهذه الفئة قريباً.' : 'New products are being added soon.'}</p>
          </div>
        )}
      </div>
    </div>
  );
}