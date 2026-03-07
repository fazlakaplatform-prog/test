'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { ShoppingCart, Minus, Plus, Check, Package, CheckCircle2 } from 'lucide-react';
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

export default function PackageDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const [pkg, setPkg] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  // حالات الاختيار
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedWood, setSelectedWood] = useState<string | null>(null);
  const [activeVariant, setActiveVariant] = useState<any>(null);

  // جلب البيانات
  useEffect(() => {
    const fetchPackage = async () => {
      try {
        const res = await fetch(`/api/packages/${params.id}`);
        const data = await res.json();
        setPkg(data);

        // تحديد الخيارات الأولى تلقائياً
        if (data.variants?.length > 0) {
          const firstVariant = data.variants[0];
          setSelectedSize(firstVariant.size || null);
          setSelectedColor(firstVariant.color || null); // تم إصلاح الخطأ هنا
          setSelectedWood(firstVariant.woodType || null);
          setActiveVariant(firstVariant);
        }
      } catch (error) {
        console.error('Failed to fetch package', error);
      } finally {
        setLoading(false);
      }
    };

    if (params.id) fetchPackage();
  }, [params.id]);

  // تحديث المتغير النشط عند تغيير الاختيارات
  useEffect(() => {
    if (pkg?.variants) {
      const variant = pkg.variants.find((v: any) =>
        (selectedSize ? v.size === selectedSize : true) &&
        (selectedColor ? v.color === selectedColor : true) &&
        (selectedWood ? v.woodType === selectedWood : true)
      );
      if (variant) setActiveVariant(variant);
    }
  }, [selectedSize, selectedColor, selectedWood, pkg]);

  // دالة مساعدة لاستخراج الخيارات المتاحة
  const getAvailableOptions = (key: string): string[] => {
    if (!pkg?.variants) return [];
    const options = pkg.variants.map((v: any) => v[key]).filter(Boolean);
    return [...new Set(options)] as string[];
  };

  const addToCart = async () => {
    if (!activeVariant) return toast.error('اختر الخيارات أولاً');
    
    try {
      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          packageId: pkg.id,
          packageVariantId: activeVariant.id,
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
  if (!pkg) return <div className="text-center py-20">لم يتم العثور على الباقة</div>;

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
              {pkg.images?.[0] ? (
                <img 
                  src={pkg.images[0]} 
                  alt={pkg.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400">
                  <Package size={80} strokeWidth={1} />
                </div>
              )}
            </div>
            
            {/* صور مصغرة */}
            {pkg.images?.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {pkg.images.map((img: string, i: number) => (
                  <div key={i} className="aspect-square rounded-lg overflow-hidden bg-gray-100 cursor-pointer border hover:border-yellow-500 transition-colors">
                    <img src={img} alt={`${pkg.name} - ${i+1}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* قسم المعلومات */}
          <div className="space-y-8">
            <div>
              <span className="text-yellow-600 dark:text-yellow-400 text-sm font-bold uppercase tracking-wider">باقة مميزة</span>
              <h1 className="text-3xl md:text-4xl font-bold mt-2 text-gray-900 dark:text-white">{pkg.name}</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-4 leading-relaxed">{pkg.description}</p>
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
                        onClick={() => { setSelectedSize(size); setActiveVariant(null); }} 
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
              {colors.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">اللون:</h3>
                  <div className="flex flex-wrap gap-2">
                    {colors.map((color: string) => (
                      <button 
                        key={color} 
                        onClick={() => { setSelectedColor(color); setActiveVariant(null); }} 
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

              {/* اختيار الخامة */}
              {woods.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">الخامة:</h3>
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

              {/* السعر */}
              <div className="border-t dark:border-gray-700 pt-5 mt-4">
                {activeVariant ? (
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-xs text-gray-500 dark:text-gray-400 block">السعر النهائي</span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold text-gray-900 dark:text-white">{activeVariant.price?.toLocaleString()}</span>
                        <span className="text-sm text-gray-500">ج.م</span>
                      </div>
                      {activeVariant.originalPrice > activeVariant.price && (
                        <span className="text-sm text-red-500 line-through ms-2">{activeVariant.originalPrice?.toLocaleString()} ج.م</span>
                      )}
                    </div>
                    <div className="text-end">
                      {activeVariant.stock > 0 ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-sm font-medium">
                          <Check size={14}/> متوفر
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
                    يرجى اختيار الخيارات لعرض السعر
                  </div>
                )}
              </div>

              {/* الكمية والإضافة */}
              <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                <div className="flex items-center justify-center border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 overflow-hidden">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"><Minus size={18}/></button>
                  <span className="w-14 text-center font-bold">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="p-3 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"><Plus size={18}/></button>
                </div>
                <button 
                  onClick={addToCart} 
                  disabled={!activeVariant || activeVariant.stock === 0} 
                  className="flex-1 py-4 bg-yellow-500 text-black font-bold rounded-xl hover:bg-yellow-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg"
                >
                  <ShoppingCart size={20} />
                  <span>أضف الباقة للسلة</span>
                </button>
              </div>
            </div>

            {/* قائمة المنتجات المضمنة */}
            {activeVariant && activeVariant.items?.length > 0 && (
              <div className="bg-gray-50 dark:bg-gray-900/50 p-6 rounded-2xl border dark:border-gray-800">
                <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white flex items-center gap-2">
                  <Package size={20} className="text-yellow-500" />
                  محتويات الباقة
                </h3>
                <ul className="space-y-3">
                  {activeVariant.items.map((item: any, i: number) => (
                    <li key={i} className="flex items-center gap-3 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 p-3 rounded-xl border dark:border-gray-700">
                      <CheckCircle2 size={18} className="text-green-500 flex-shrink-0" />
                      <div className="flex-grow">
                        <span className="font-medium">{item.productVariant?.product?.name}</span>
                        {item.productVariant?.name && <span className="text-xs text-gray-500 block">{item.productVariant.name}</span>}
                      </div>
                      <span className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-md font-bold">x{item.quantity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}