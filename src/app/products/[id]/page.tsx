'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { ShoppingCart, Minus, Plus, Check, Heart } from 'lucide-react';
import toast from 'react-hot-toast';

// مكون التحميل المؤقت
const DetailsSkeleton = () => (
  <div className="container mx-auto px-4 py-12 animate-pulse">
    <div className="grid lg:grid-cols-2 gap-12">
      <div className="aspect-square bg-gray-200 dark:bg-gray-800 rounded-2xl" />
      <div className="space-y-6">
        <div className="h-8 bg-gray-200 dark:bg-gray-800 rounded w-3/4" />
        <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-full" />
        <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-1/2" />
        <div className="h-64 bg-gray-200 dark:bg-gray-800 rounded-2xl" />
      </div>
    </div>
  </div>
);

export default function ProductDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  // حالات الاختيار
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedWood, setSelectedWood] = useState<string | null>(null);
  const [activeVariant, setActiveVariant] = useState<any>(null);

  // جلب البيانات
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${params.id}`);
        const data = await res.json();
        setProduct(data);

        // تحديد الخيارات الأولى تلقائياً
        if (data.variants?.length > 0) {
          const firstVariant = data.variants[0];
          setSelectedSize(firstVariant.size || null);
          setSelectedColor(firstVariant.color || null);
          setSelectedWood(firstVariant.woodType || null);
          setActiveVariant(firstVariant);
        }
      } catch (error) {
        console.error('Failed to fetch product', error);
      } finally {
        setLoading(false);
      }
    };

    if (params.id) fetchProduct();
  }, [params.id]);

  // تحديث المتغير النشط عند تغيير الاختيارات
  useEffect(() => {
    if (product?.variants) {
      const variant = product.variants.find((v: any) =>
        (selectedSize ? v.size === selectedSize : true) &&
        (selectedColor ? v.color === selectedColor : true) &&
        (selectedWood ? v.woodType === selectedWood : true)
      );
      if (variant) setActiveVariant(variant);
    }
  }, [selectedSize, selectedColor, selectedWood, product]);

  // =========================================
  // تم إصلاح الخطأ هنا بتحديد نوع الإرجاع string[]
  // =========================================
  const getAvailableOptions = (key: string): string[] => {
    if (!product?.variants) return [];
    const options = product.variants.map((v: any) => v[key]).filter(Boolean);
    return [...new Set(options)] as string[];
  };

  const addToCart = async () => {
    if (!activeVariant) return toast.error('اختر الخيارات أولاً');
    
    try {
      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          variantId: activeVariant.id,
          quantity
        })
      });
      
      if (res.ok) {
        toast.success('تمت الإضافة للسلة');
      } else {
        toast.error('فشل في الإضافة');
      }
    } catch (error) {
      toast.error('حدث خطأ');
    }
  };

  if (loading) return <DetailsSkeleton />;
  if (!product) return <div className="text-center py-20">لم يتم العثور على المنتج</div>;

  const sizes = getAvailableOptions('size');
  const colors = getAvailableOptions('color');
  const woods = getAvailableOptions('woodType');

  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen">
      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* قسم الصور */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800 shadow-xl group">
              {activeVariant?.image ? (
                <img 
                  src={activeVariant.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : product.images?.[0] ? (
                <img 
                  src={product.images[0]} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400">
                  <ShoppingCart size={80} strokeWidth={1} />
                </div>
              )}
            </div>
            
            {/* صور المنتج المتعددة */}
             <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images?.map((img: string, i: number) => (
                  <div key={i} className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100 cursor-pointer border hover:border-yellow-500 transition-colors">
                    <img src={img} alt={`${product.name} - ${i+1}`} className="w-full h-full object-cover" />
                  </div>
                ))}
             </div>
          </div>

          {/* قسم المعلومات */}
          <div className="space-y-8">
            <div>
              <span className="text-yellow-600 dark:text-yellow-400 text-sm font-bold uppercase tracking-wider">
                {product.category?.name || 'منتج عام'}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold mt-2 text-gray-900 dark:text-white">{product.name}</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-4 leading-relaxed">{product.description}</p>
            </div>
            
            {/* منطقة الاختيار */}
            <div className="space-y-6 bg-gray-50 dark:bg-gray-900/50 p-6 rounded-2xl border dark:border-gray-800">
              
              {/* اختيار المقاس */}
              {sizes.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">المقاس:</h3>
                  <div className="flex flex-wrap gap-2">
                    {sizes.map((size: string) => (
                      <button 
                        key={size} 
                        onClick={() => { setSelectedSize(size); setSelectedColor(null); setSelectedWood(null); setActiveVariant(null); }} 
                        className={`min-w-[60px] px-4 py-2 rounded-lg border text-sm font-medium transition-all ${
                          selectedSize === size 
                            ? 'bg-yellow-500 text-black border-yellow-500 shadow-md' 
                            : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 hover:border-yellow-500'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* اختيار اللون */}
              {(selectedSize || sizes.length === 0) && colors.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">اللون:</h3>
                  <div className="flex flex-wrap gap-2">
                    {colors.map((color: string) => (
                      <button 
                        key={color} 
                        onClick={() => { setSelectedColor(color); setSelectedWood(null); setActiveVariant(null); }} 
                        className={`min-w-[60px] px-4 py-2 rounded-lg border text-sm font-medium transition-all ${
                          selectedColor === color 
                            ? 'bg-yellow-500 text-black border-yellow-500 shadow-md' 
                            : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 hover:border-yellow-500'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* اختيار نوع الخشب */}
              {(selectedColor || colors.length === 0) && woods.length > 0 && (
                 <div className="space-y-2">
                   <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">نوع الخشب:</h3>
                   <div className="flex flex-wrap gap-2">
                     {woods.map((wood: string) => (
                       <button
                         key={wood}
                         onClick={() => setSelectedWood(wood)}
                         className={`min-w-[60px] px-4 py-2 rounded-lg border text-sm font-medium transition-all ${
                           selectedWood === wood 
                           ? 'bg-yellow-500 text-black border-yellow-500 shadow-md' 
                           : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 hover:border-yellow-500'
                         }`}
                       >
                         {wood}
                       </button>
                     ))}
                   </div>
                 </div>
              )}

              {/* السعر والمخزون */}
              <div className="border-t border-gray-200 dark:border-gray-700 pt-5 mt-4">
                {activeVariant ? (
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-xs text-gray-500 dark:text-gray-400 block">السعر النهائي</span>
                      <div className="flex items-baseline gap-2">
                          <span className="text-3xl font-bold text-gray-900 dark:text-white">{activeVariant.price?.toLocaleString()}</span>
                          <span className="text-sm text-gray-500 dark:text-gray-400">ج.م</span>
                      </div>
                      {activeVariant.priceUSD && <div className="text-sm text-green-600 dark:text-green-400 font-medium">${activeVariant.priceUSD}</div>}
                    </div>
                    <div className="text-end">
                       {activeVariant.stock > 0 ? (
                         <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-sm font-medium">
                           <Check size={14}/> متوفر ({activeVariant.stock})
                         </span>
                       ) : (
                         <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-sm font-medium">
                           نفذت الكمية
                         </span>
                       )}
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-gray-500 dark:text-gray-400 py-4 text-sm animate-pulse bg-gray-100 dark:bg-gray-800 rounded-lg">
                    يرجى تحديد الخيارات أعلاه لمعرفة السعر والتوفر
                  </div>
                )}
              </div>
            </div>

            {/* الكمية والإضافة للسلة */}
            <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                {/* تحكم الكمية */}
                <div className="flex items-center justify-center border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 overflow-hidden">
                    <button 
                        onClick={() => setQuantity(Math.max(1, quantity - 1))} 
                        className="p-3 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-600 dark:text-gray-300"
                    >
                        <Minus size={18}/>
                    </button>
                    <span className="w-14 text-center font-bold text-lg">{quantity}</span>
                    <button 
                        onClick={() => setQuantity(quantity + 1)} 
                        className="p-3 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-600 dark:text-gray-300"
                    >
                        <Plus size={18}/>
                    </button>
                </div>
                
                {/* زر الإضافة */}
                <button 
                    onClick={addToCart} 
                    disabled={!activeVariant || activeVariant.stock === 0}
                    className="flex-1 py-4 bg-yellow-500 text-black font-bold rounded-xl hover:bg-yellow-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-yellow-500/20 hover:shadow-xl hover:shadow-yellow-500/30 active:scale-[0.98]"
                >
                    <ShoppingCart size={20} />
                    <span>أضف للسلة</span>
                </button>
                
                {/* زر المفضلة */}
                <button className="p-4 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500 hover:border-red-500 transition-all duration-200 text-gray-500 dark:text-gray-400">
                    <Heart size={24} />
                </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}