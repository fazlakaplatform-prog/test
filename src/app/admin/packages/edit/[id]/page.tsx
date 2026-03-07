'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Upload, X, Save, Loader2, Trash2, Plus, Film } from 'lucide-react';
import toast from 'react-hot-toast';

interface ProductVariant {
  id: string;
  name: string;
  price: number;
  product: { name: string };
}

interface Category {
  id: string;
  name: string;
}

export default function EditPackagePage() {
  const router = useRouter();
  const params = useParams();
  const packageId = params.id as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  
  const [categories, setCategories] = useState<Category[]>([]);
  const [allVariants, setAllVariants] = useState<ProductVariant[]>([]);
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    categoryId: '',
    featured: false,
  });

  const [images, setImages] = useState<string[]>([]);
  const [variants, setVariants] = useState<any[]>([]);
  const [slides, setSlides] = useState<any[]>([]);

  // 1. جلب البيانات عند التحميل
  useEffect(() => {
    const fetchData = async () => {
      try {
        // جلب الفئات والمتغيرات
        const [catRes, prodRes] = await Promise.all([
          fetch('/api/categories'),
          fetch('/api/products')
        ]);
        
        const catData = await catRes.json();
        const prodData = await prodRes.json();

        setCategories(catData);
        
        // تجهيز قائمة المتغيرات للقوائم المنسدلة
        const variantList: any[] = [];
        prodData.forEach((p: any) => {
          p.variants?.forEach((v: any) => {
            variantList.push({ ...v, product: { name: p.name } });
          });
        });
        setAllVariants(variantList);

        // جلب بيانات الباقة الحالية
        const pkgRes = await fetch(`/api/packages/${packageId}`);
        const pkg = await pkgRes.json();

        if (!pkgRes.ok) throw new Error(pkg.error || 'فشل تحميل الباقة');

        // تعبئة النموذج
        setFormData({
          name: pkg.name || '',
          description: pkg.description || '',
          categoryId: pkg.categoryId || '',
          featured: pkg.featured || false,
        });
        
        setImages(pkg.images || []);
        setSlides(pkg.heroSlides || []);

        // تعبئة المتغيرات وتحويل الأرقام لنصوص للحقول
        setVariants(
          pkg.variants?.map((v: any) => ({
            id: v.id,
            name: v.name || '',
            size: v.size || '',
            color: v.color || '',
            woodType: v.woodType || '',
            image: v.image || '',
            price: v.price?.toString() || '0',
            originalPrice: v.originalPrice?.toString() || '0',
            stock: v.stock?.toString() || '0',
            items: v.items?.map((i: any) => ({
              productVariantId: i.productVariantId,
              quantity: i.quantity?.toString() || '1',
            })) || [],
          })) || []
        );

      } catch (error: any) {
        toast.error(error.message || 'حدث خطأ');
        router.push('/admin/packages');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [packageId, router]);

  // دوال الرفع
  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'cover' | 'variant' | 'slide', index?: number) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const data = await res.json();
      
      if (data.url) {
        if (type === 'cover') {
          setImages(prev => [...prev, data.url]);
        } else if (type === 'slide') {
          setSlides(prev => [...prev, { mediaUrl: data.url, mediaType: 'IMAGE', title: '' }]);
        } else if (index !== undefined) {
          const newVars = [...variants];
          newVars[index].image = data.url;
          setVariants(newVars);
        }
        toast.success('تم الرفع');
      }
    } catch (error) {
      toast.error('فشل الرفع');
    } finally {
      setUploading(false);
    }
  };

  // إدارة المتغيرات
  const addVariant = () => {
    setVariants([
      ...variants,
      { name: '', size: '', color: '', woodType: '', image: '', price: '', originalPrice: '', stock: '', items: [] },
    ]);
  };

  const updateVariant = (index: number, field: string, value: any) => {
    const updated = [...variants];
    updated[index][field] = value;
    setVariants(updated);
  };

  const addItemToVariant = (varIndex: number) => {
    const updated = [...variants];
    updated[varIndex].items.push({ productVariantId: '', quantity: '1' });
    setVariants(updated);
  };

  const updateItemInVariant = (varIndex: number, itemIndex: number, field: string, value: any) => {
    const updated = [...variants];
    updated[varIndex].items[itemIndex][field] = value;
    setVariants(updated);
  };

  // تم إصلاح الخطأ هنا بإضافة النوع any للمعامل _
  const removeItemFromVariant = (varIndex: number, itemIndex: number) => {
    const updated = [...variants];
    updated[varIndex].items = updated[varIndex].items.filter((_: any, i: number) => i !== itemIndex);
    setVariants(updated);
  };

  // إدارة السلايدر
  const removeSlide = (index: number) => {
    setSlides(slides.filter((_: any, i: number) => i !== index));
  };
  
  const updateSlide = (index: number, field: string, value: string) => {
    const newSlides = [...slides];
    newSlides[index][field] = value;
    setSlides(newSlides);
  };

  // الحفظ
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (images.length === 0) return toast.error('الصور مطلوبة');

    setSaving(true);
    try {
      const payload = {
        ...formData,
        images,
        variants,
        heroSlides: slides
      };

      const res = await fetch(`/api/packages/${packageId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'حدث خطأ');

      toast.success('تم تحديث الباقة بنجاح');
      router.push('/admin/packages');
    } catch (error: any) {
      toast.error(error.message || 'حدث خطأ');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <Loader2 className="animate-spin text-yellow-500" size={40} />
      </div>
    );
  }

  return (
    <div className="p-6 md:p-10 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          تعديل الباقة: {formData.name}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* === معلومات أساسية === */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow border dark:border-gray-700 space-y-4">
            <h2 className="text-xl font-bold dark:text-white border-b pb-2 dark:border-gray-700">معلومات الباقة</h2>
            
            <input
              type="text"
              placeholder="اسم الباقة"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border dark:bg-gray-900 dark:border-gray-700 dark:text-white focus:ring-2 focus:ring-yellow-500 outline-none"
              required
            />

            <div>
              <label className="block text-sm font-medium mb-1 dark:text-gray-300">الفئة</label>
              <select
                value={formData.categoryId}
                onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border dark:bg-gray-900 dark:border-gray-700 dark:text-white"
              >
                <option value="">بدون فئة</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <textarea
              placeholder="الوصف..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border dark:bg-gray-900 dark:border-gray-700 dark:text-white resize-none"
              rows={3}
            />

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="featured"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                className="w-5 h-5 rounded text-yellow-500 focus:ring-yellow-500"
              />
              <label htmlFor="featured" className="dark:text-gray-300">باقة مميزة</label>
            </div>

            {/* الصور */}
            <div>
              <label className="block text-sm font-medium mb-2 dark:text-gray-300">الصور</label>
              <div className="flex gap-2 flex-wrap mb-2">
                {images.map((img, i) => (
                  <div key={i} className="relative group">
                    <img src={img} alt="Package Image" className="w-20 h-20 object-cover rounded" />
                    <button
                      type="button"
                      onClick={() => setImages(images.filter((_, x) => x !== i))}
                      className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
              <label className="flex items-center justify-center h-24 border-2 border-dashed rounded-xl cursor-pointer hover:border-yellow-500 transition dark:border-gray-700">
                {uploading ? <Loader2 className="animate-spin text-yellow-500" /> : <Upload className="text-gray-400" />}
                <input type="file" accept="image/*" multiple onChange={(e) => handleUpload(e, 'cover')} className="hidden" disabled={uploading} />
              </label>
            </div>
          </div>

          {/* === متغيرات الباقة (الخيارات) === */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow border dark:border-gray-700 space-y-4">
            <div className="flex justify-between items-center border-b pb-2 dark:border-gray-700">
              <h2 className="text-xl font-bold dark:text-white">خيارات الباقة (المتغيرات)</h2>
              <button type="button" onClick={addVariant} className="flex items-center gap-2 px-4 py-2 bg-yellow-500 text-black rounded-lg text-sm font-bold hover:bg-yellow-600">
                <Plus size={16} /> إضافة خيار
              </button>
            </div>

            <div className="space-y-6">
              {variants.map((variant, vIndex) => (
                <div key={vIndex} className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl border dark:border-gray-700 relative">
                  {variants.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setVariants(variants.filter((_, i) => i !== vIndex))}
                      className="absolute top-2 left-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 p-1 rounded"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}

                  <div className="grid md:grid-cols-6 gap-3 mb-3">
                    <input
                      type="text"
                      placeholder="اسم الخيار (مثال: كبير)"
                      value={variant.name}
                      onChange={(e) => updateVariant(vIndex, 'name', e.target.value)}
                      className="col-span-6 md:col-span-2 px-3 py-2 rounded-lg border dark:bg-gray-800 dark:border-gray-700 dark:text-white text-sm"
                      required
                    />
                    <input
                      type="text"
                      placeholder="المقاس"
                      value={variant.size}
                      onChange={(e) => updateVariant(vIndex, 'size', e.target.value)}
                      className="px-3 py-2 rounded-lg border dark:bg-gray-800 dark:border-gray-700 dark:text-white text-sm"
                    />
                    <input
                      type="text"
                      placeholder="اللون"
                      value={variant.color}
                      onChange={(e) => updateVariant(vIndex, 'color', e.target.value)}
                      className="px-3 py-2 rounded-lg border dark:bg-gray-800 dark:border-gray-700 dark:text-white text-sm"
                    />
                    <input
                      type="text"
                      placeholder="الخامة"
                      value={variant.woodType}
                      onChange={(e) => updateVariant(vIndex, 'woodType', e.target.value)}
                      className="px-3 py-2 rounded-lg border dark:bg-gray-800 dark:border-gray-700 dark:text-white text-sm"
                    />
                  </div>

                  <div className="grid md:grid-cols-5 gap-3 mb-4">
                    <input
                      type="number"
                      placeholder="السعر الأصلي"
                      value={variant.originalPrice}
                      onChange={(e) => updateVariant(vIndex, 'originalPrice', e.target.value)}
                      className="px-3 py-2 rounded-lg border dark:bg-gray-800 dark:border-gray-700 dark:text-white text-sm"
                      required
                    />
                    <input
                      type="number"
                      placeholder="السعر بعد الخصم"
                      value={variant.price}
                      onChange={(e) => updateVariant(vIndex, 'price', e.target.value)}
                      className="px-3 py-2 rounded-lg border dark:bg-gray-800 dark:border-gray-700 dark:text-white text-sm"
                      required
                    />
                    <input
                      type="number"
                      placeholder="المخزون"
                      value={variant.stock}
                      onChange={(e) => updateVariant(vIndex, 'stock', e.target.value)}
                      className="px-3 py-2 rounded-lg border dark:bg-gray-800 dark:border-gray-700 dark:text-white text-sm"
                    />
                    <label className="relative h-10 border rounded-lg overflow-hidden cursor-pointer hover:border-yellow-500 transition flex items-center justify-center dark:border-gray-700">
                      {variant.image ? (
                        <img src={variant.image} alt="Variant" className="h-full w-full object-cover absolute inset-0" />
                      ) : (
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <Upload size={12} /> صورة المتغير
                        </span>
                      )}
                      <input type="file" className="hidden" accept="image/*" onChange={(e) => handleUpload(e, 'variant', vIndex)} />
                    </label>
                  </div>

                  {/* المنتجات المضمنة */}
                  <div className="border-t dark:border-gray-700 pt-4">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-semibold text-sm dark:text-gray-300">المنتجات المضمنة في هذا الخيار</h4>
                      <button type="button" onClick={() => addItemToVariant(vIndex)} className="text-xs text-yellow-600 hover:underline font-bold">
                        + إضافة منتج
                      </button>
                    </div>

                    <div className="space-y-2">
                      {variant.items.length === 0 && (
                        <p className="text-xs text-gray-400 text-center py-2">لم يتم إضافة منتجات</p>
                      )}
                      {variant.items.map((item: any, iIndex: number) => (
                        <div key={iIndex} className="flex gap-2 items-center bg-white dark:bg-gray-800 p-2 rounded-lg">
                          <select
                            value={item.productVariantId}
                            onChange={(e) => updateItemInVariant(vIndex, iIndex, 'productVariantId', e.target.value)}
                            className="flex-1 px-2 py-1 rounded border dark:bg-gray-900 dark:border-gray-700 dark:text-white text-sm"
                          >
                            <option value="">اختر متغير منتج</option>
                            {allVariants.map((v) => (
                              <option key={v.id} value={v.id}>
                                {v.product.name} - {v.name}
                              </option>
                            ))}
                          </select>
                          <input
                            type="number"
                            placeholder="الكمية"
                            value={item.quantity}
                            onChange={(e) => updateItemInVariant(vIndex, iIndex, 'quantity', e.target.value)}
                            className="w-20 px-2 py-1 rounded border dark:bg-gray-900 dark:border-gray-700 dark:text-white text-sm"
                          />
                          <button type="button" onClick={() => removeItemFromVariant(vIndex, iIndex)} className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 p-1 rounded">
                            <X size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* === السلايدر === */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow border dark:border-gray-700 space-y-4">
             <div className="flex justify-between items-center border-b pb-2 dark:border-gray-700">
                <h2 className="text-xl font-bold dark:text-white flex items-center gap-2"><Film size={20}/> سلايدر الباقة (اختياري)</h2>
                <button type="button" onClick={() => setSlides([...slides, { mediaUrl: '', mediaType: 'IMAGE' }])} className="text-sm px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded">+ إضافة شريحة</button>
             </div>
             
             {slides.map((s, i) => (
                <div key={i} className="flex gap-2 items-center">
                    <select value={s.mediaType} onChange={e => updateSlide(i, 'mediaType', e.target.value)} className="p-2 rounded border dark:bg-gray-900 dark:border-gray-700 text-xs">
                        <option value="IMAGE">صورة</option>
                        <option value="YOUTUBE">يوتيوب</option>
                    </select>
                    <input 
                        type="text" placeholder="الرابط" value={s.mediaUrl} 
                        onChange={e => updateSlide(i, 'mediaUrl', e.target.value)} 
                        className="flex-1 p-2 rounded border dark:bg-gray-900 dark:border-gray-700 text-xs" 
                    />
                    <button type="button" onClick={() => removeSlide(i)} className="text-red-500 p-2"><Trash2 size={14}/></button>
                </div>
             ))}
          </div>

          {/* === زر الحفظ === */}
          <button
            type="submit"
            disabled={saving}
            className="w-full py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black rounded-xl font-bold hover:from-yellow-600 hover:to-yellow-700 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {saving ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                جاري الحفظ...
              </>
            ) : (
              <>
                <Save size={20} />
                حفظ التغييرات
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}