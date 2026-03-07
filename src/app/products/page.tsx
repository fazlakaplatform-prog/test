'use client';

import { useEffect, useState } from 'react';
import ProductCard from '@/components/ProductCard';
import { Search, Loader2, SlidersHorizontal } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

// دالة تحويل يوتيوب
const getYouTubeEmbedUrl = (url: string) => {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11)
    ? `https://www.youtube.com/embed/${match[2]}?autoplay=1&mute=1&loop=1&playlist=${match[2]}`
    : null;
};

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [heroSlides, setHeroSlides] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryId, setCategoryId] = useState('');

  useEffect(() => {
    Promise.all([
      fetch('/api/categories').then(r => r.json()),
      fetch('/api/global-product-hero').then(r => r.json())
    ]).then(([catsRes, slidesRes]) => {
      // معالجة الفئات
      if (Array.isArray(catsRes)) setCategories(catsRes);
      else if (catsRes?.categories) setCategories(catsRes.categories);

      // معالجة السلايدر
      if (Array.isArray(slidesRes)) setHeroSlides(slidesRes);
      else if (slidesRes?.slides) setHeroSlides(slidesRes.slides);
    });
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (categoryId) params.append('categoryId', categoryId);

    fetch(`/api/products?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        // معالجة المنتجات
        if (Array.isArray(data)) setProducts(data);
        else if (data?.products) setProducts(data.products);
        else setProducts([]);
      })
      .finally(() => setLoading(false));
  }, [search, categoryId]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black text-gray-900 dark:text-white transition-colors duration-300">
      {/* Hero Slider */}
      {heroSlides.length > 0 && (
        <Swiper
          spaceBetween={0} effect={'fade'} pagination={{ clickable: true }}
          autoplay={{ delay: 4000 }} modules={[Autoplay, Pagination, EffectFade]}
          className="h-[60vh] md:h-[70vh] w-full"
        >
          {heroSlides.map((slide: any) => {
            const ytUrl = getYouTubeEmbedUrl(slide.mediaUrl);
            return (
              <SwiperSlide key={slide.id} className="relative">
                {slide.mediaType === 'YOUTUBE' && ytUrl ? (
                  <iframe src={ytUrl} className="w-full h-full object-cover pointer-events-none" allow="autoplay; encrypted-media" frameBorder="0" />
                ) : (
                  <img src={slide.mediaUrl} className="w-full h-full object-cover" alt={slide.title} />
                )}
                <div className="absolute inset-0 bg-black/30 dark:bg-black/50 flex items-center justify-center">
                  <div className="text-center px-4">
                    <h1 className="text-4xl md:text-6xl font-bold mb-2 text-white drop-shadow-lg">{slide.title}</h1>
                    <p className="text-lg text-gray-100 drop-shadow-md">{slide.subtitle}</p>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      )}

      <div className="container mx-auto px-4 py-12">
        {/* Filters */}
        <div className="max-w-3xl mx-auto mb-12 bg-white dark:bg-gray-900 p-4 rounded-2xl shadow-sm dark:shadow-lg border border-gray-100 dark:border-gray-800 flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text" placeholder="ابحث عن منتج..." value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pr-12 pl-4 py-3 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white border border-transparent focus:border-yellow-500 focus:bg-white dark:focus:bg-gray-900 outline-none transition-all"
            />
          </div>
          <div className="relative">
            <SlidersHorizontal className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
            <select
              value={categoryId} onChange={(e) => setCategoryId(e.target.value)}
              className="appearance-none w-full md:w-48 pr-10 pl-4 py-3 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white border border-transparent focus:border-yellow-500 outline-none cursor-pointer"
            >
              <option value="">جميع الفئات</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="w-12 h-12 animate-spin text-yellow-500" /></div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 text-gray-500 dark:text-gray-400">
            <p className="text-xl">لا توجد منتجات</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        )}
      </div>
    </div>
  );
}