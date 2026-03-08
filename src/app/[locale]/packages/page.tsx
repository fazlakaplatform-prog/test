'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Loader2, Layers, DollarSign, Package, Percent } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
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

const PackageCardSkeleton = () => (
  <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl overflow-hidden animate-pulse">
    <div className="h-64 bg-gray-200 dark:bg-gray-700" />
    <div className="p-6 space-y-3">
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3" />
      <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
    </div>
  </div>
);

export default function PackagesPage() {
  const [packages, setPackages] = useState<any[]>([]);
  const [slides, setSlides] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const locale = useCurrentLocale();

  useEffect(() => {
    Promise.all([
        fetch('/api/packages').then(r => r.json()),
        fetch('/api/global-package-hero').then(r => r.json())
    ]).then(([pkgs, sls]) => {
        if(Array.isArray(pkgs)) setPackages(pkgs);
        if(Array.isArray(sls)) setSlides(sls);
        setLoading(false);
    });
  }, []);

  const formatPrice = (price: number) => `${Number(price).toLocaleString()} ${locale === 'ar' ? 'ج.م' : 'EGP'}`;
  const calcDiscount = (original: number, current: number) => {
    if (!original || original <= current) return 0;
    return Math.round(((original - current) / original) * 100);
  };

  return (
    <div className="bg-white dark:bg-gray-950 text-gray-900 dark:text-white min-h-screen transition-colors duration-300">
        {/* Hero Slider */}
        {slides.length > 0 && (
            <Swiper 
                autoplay={{ delay: 5000, disableOnInteraction: false }} 
                effect="fade"
                modules={[Autoplay, Pagination, EffectFade]} 
                pagination={{ clickable: true, bulletClass: 'swiper-pagination-bullet bg-white/50 dark:bg-gray-600' }} 
                className="h-[60vh] w-full"
            >
                {slides.map((s: any) => {
                     const ytUrl = getYouTubeEmbedUrl(s.mediaUrl);
                     const title = locale === 'ar' ? s.title : (s.titleEn || s.title);
                     return (
                        <SwiperSlide key={s.id} className="relative bg-gray-900">
                            {s.mediaType === 'YOUTUBE' && ytUrl ? (
                                <iframe src={ytUrl} className="w-full h-full object-cover pointer-events-none" allow="autoplay" />
                            ) : (
                                <img src={s.mediaUrl} className="w-full h-full object-cover opacity-40" alt={title} />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                            <div className="absolute inset-0 flex items-center justify-center text-center p-4">
                                <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">{title}</h1>
                            </div>
                        </SwiperSlide>
                     );
                })}
            </Swiper>
        )}

        <div className="container mx-auto px-4 py-16">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{locale === 'ar' ? 'عروض الباقات المميزة' : 'Featured Packages'}</h2>
                <p className="text-gray-500 dark:text-gray-400 mt-2">{locale === 'ar' ? 'وفر المزيد مع باقاتنا الحصرية' : 'Save more with our exclusive packages'}</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {loading ? (
                    Array.from({ length: 3 }).map((_, i) => <PackageCardSkeleton key={i} />)
                ) : (
                    packages.map((pkg) => {
                        const minPrice = pkg.variants?.length ? Math.min(...pkg.variants.map((v:any) => v.price)) : 0;
                        const minOriginal = pkg.variants?.length ? Math.min(...pkg.variants.map((v:any) => v.originalPrice)) : 0;
                        const discount = calcDiscount(minOriginal, minPrice);
                        
                        // دعم اللغة
                        const pkgName = locale === 'ar' ? pkg.name : (pkg.nameEn || pkg.name);
                        const pkgDesc = locale === 'ar' ? pkg.description : (pkg.descriptionEn || pkg.description);
                        
                        return (
                            <Link key={pkg.id} href={`/packages/${pkg.id}`} className="group bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-2xl hover:border-yellow-500 dark:hover:border-yellow-500 transition-all duration-300 flex flex-col">
                                <div className="relative h-64 overflow-hidden">
                                    {pkg.images?.[0] ? (
                                        <img src={pkg.images[0]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={pkgName} />
                                    ) : (
                                        <div className="w-full h-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center"><Package size={40} className="text-gray-300" /></div>
                                    )}
                                    
                                    {discount > 0 && (
                                        <div className="absolute top-4 start-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg flex items-center gap-1">
                                            <Percent size={12} /> {locale === 'ar' ? `خصم ${discount}%` : `${discount}% OFF`}
                                        </div>
                                    )}
                                </div>
                                
                                <div className="p-6 flex-grow flex flex-col justify-between">
                                    <div>
                                        <h2 className="text-xl font-bold mb-3 text-gray-900 dark:text-white group-hover:text-yellow-500 transition-colors">{pkgName}</h2>
                                        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-4">{pkgDesc}</p>
                                    </div>
                                    
                                    <div className="flex items-end justify-between mt-auto pt-4 border-t border-gray-100 dark:border-gray-800">
                                        <div>
                                            <span className="text-xs text-gray-400">{locale === 'ar' ? 'يبدأ من' : 'Starts from'}</span>
                                            <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{formatPrice(minPrice)}</div>
                                        </div>
                                        {minOriginal > minPrice && (
                                            <span className="text-sm text-gray-400 line-through">{formatPrice(minOriginal)}</span>
                                        )}
                                    </div>
                                </div>
                            </Link>
                        );
                    })
                )}
            </div>
        </div>
    </div>
  );
}