'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Upload, X, Plus, Loader2, Trash2, Save, Film } from 'lucide-react';
import toast from 'react-hot-toast';

interface Category {
  id: string;
  name: string;
}

interface Variant {
  name: string;
  size: string;
  color: string;
  woodType: string;
  price: string;
  stock: string;
  image: string;
}

interface Slide {
  mediaUrl: string;
  mediaType: 'IMAGE' | 'YOUTUBE';
  title: string;
  titleEn: string;
}

export default function NewProductPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  
  const [form, setForm] = useState({ 
    name: '', nameEn: '', 
    description: '', descriptionEn: '', 
    categoryId: '', featured: false 
  });
  
  const [images, setImages] = useState<string[]>([]);
  const [variants, setVariants] = useState<Variant[]>([{ name: '', size: '', color: '', woodType: '', price: '', stock: '', image: '' }]);
  const [slides, setSlides] = useState<Slide[]>([]);

  useEffect(() => {
    fetch('/api/categories').then(r => r.json()).then(setCategories);
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'product' | 'variant' | 'slide', index?: number) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('file', file);
    try {
      toast.loading('رفع...');
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const data = await res.json();
      toast.dismiss();
      if (data.url) {
        if (type === 'product') setImages(prev => [...prev, data.url]);
        else if (type === 'slide') setSlides(prev => [...prev, { mediaUrl: data.url, mediaType: 'IMAGE', title: '', titleEn: '' }]);
        else if (index !== undefined) {
          const newVars = [...variants];
          newVars[index].image = data.url;
          setVariants(newVars);
        }
        toast.success('تم الرفع');
      }
    } catch { toast.error('خطأ في الرفع'); }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || images.length === 0 || variants.length === 0) return toast.error('الاسم والصور والمتغيرات مطلوبة');
    
    setSaving(true);
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          images,
          heroSlides: slides,
          variants: variants.map(v => ({
            ...v,
            price: parseFloat(v.price) || 0,
            stock: parseInt(v.stock) || 0
          }))
        })
      });
      if (!res.ok) throw new Error();
      toast.success('تم الإضافة');
      router.push('/admin/products');
    } catch { toast.error('خطأ'); }
    finally { setSaving(false); }
  };

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto bg-gray-50 dark:bg-gray-900 min-h-screen">
      <Link href="/admin/products" className="text-gray-500 hover:text-yellow-600 mb-6 flex items-center gap-2"><X size={16} /> العودة</Link>
      
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* معلومات عامة */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow border dark:border-gray-700">
          <h2 className="text-xl font-bold mb-4 dark:text-white">معلومات المنتج (ثنائي اللغة)</h2>
          
          {/* الحقول العربية */}
          <div className="mb-6 p-4 border dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-900/50">
            <h3 className="font-semibold text-yellow-600 mb-3 text-sm">البيانات بالعربية</h3>
            <div className="grid md:grid-cols-2 gap-4">
                <input type="text" placeholder="اسم المنتج (عربي) *" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="p-3 rounded-lg border dark:bg-gray-900 dark:text-white" />
                <select value={form.categoryId} onChange={e => setForm({...form, categoryId: e.target.value})} className="p-3 rounded-lg border dark:bg-gray-900 dark:text-white">
                    <option value="">بدون فئة</option>
                    {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
            </div>
            <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="الوصف (عربي)..." rows={3} className="mt-4 w-full p-3 rounded-lg border dark:bg-gray-900 dark:text-white" />
          </div>

          {/* الحقول الإنجليزية */}
          <div className="p-4 border dark:border-gray-700 rounded-lg">
            <h3 className="font-semibold text-blue-600 mb-3 text-sm">English Data</h3>
            <input type="text" placeholder="Product Name (English)" value={form.nameEn} onChange={e => setForm({...form, nameEn: e.target.value})} className="w-full p-3 rounded-lg border dark:bg-gray-900 dark:text-white mb-4" />
            <textarea value={form.descriptionEn} onChange={e => setForm({...form, descriptionEn: e.target.value})} placeholder="Description (English)..." rows={3} className="w-full p-3 rounded-lg border dark:bg-gray-900 dark:text-white" />
          </div>

          {/* صور المنتج */}
          <div className="mt-4">
            <label className="block text-sm font-medium mb-2 dark:text-gray-300">صور المنتج (معرض)</label>
            <div className="flex gap-2 flex-wrap">
              {images.map((img, i) => (
                <div key={i} className="relative w-20 h-20 group">
                  <img src={img} alt="Product Image" className="w-full h-full object-cover rounded-lg" />
                  <button type="button" onClick={() => setImages(images.filter((_, x) => x !== i))} className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100"><X size={12}/></button>
                </div>
              ))}
              <label className="w-20 h-20 border-2 border-dashed rounded-lg flex items-center justify-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700">
                <Upload size={20} className="text-gray-400" />
                <input type="file" className="hidden" accept="image/*" onChange={(e) => handleUpload(e, 'product')} />
              </label>
            </div>
          </div>
        </div>

        {/* المتغيرات (Variants) */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow border dark:border-gray-700">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold dark:text-white">المتغيرات (المقاسات - الألوان - الخامات)</h2>
            <button type="button" onClick={() => setVariants([...variants, { name: '', size: '', color: '', woodType: '', price: '', stock: '', image: '' }])} className="text-sm px-3 py-1 bg-yellow-100 text-yellow-800 rounded">+ اضافة متغير</button>
          </div>
          
          <div className="space-y-3">
            {variants.map((v, i) => (
              <div key={i} className="p-3 bg-gray-50 dark:bg-gray-900 rounded-lg grid grid-cols-2 md:grid-cols-7 gap-2 items-center relative">
                <button type="button" onClick={() => setVariants(variants.filter((_, x) => x !== i))} className="absolute top-1 left-1 text-red-400 hover:text-red-600"><Trash2 size={14}/></button>
                <input type="text" placeholder="الاسم *" value={v.name} onChange={e => { const u=[...variants]; u[i].name=e.target.value; setVariants(u);}} className="p-2 rounded border dark:bg-gray-800 text-sm col-span-2 md:col-span-1" required />
                <input type="text" placeholder="المقاس" value={v.size} onChange={e => { const u=[...variants]; u[i].size=e.target.value; setVariants(u);}} className="p-2 rounded border dark:bg-gray-800 text-sm" />
                <input type="text" placeholder="اللون" value={v.color} onChange={e => { const u=[...variants]; u[i].color=e.target.value; setVariants(u);}} className="p-2 rounded border dark:bg-gray-800 text-sm" />
                <input type="text" placeholder="الخام" value={v.woodType} onChange={e => { const u=[...variants]; u[i].woodType=e.target.value; setVariants(u);}} className="p-2 rounded border dark:bg-gray-800 text-sm" />
                <input type="number" placeholder="السعر *" value={v.price} onChange={e => { const u=[...variants]; u[i].price=e.target.value; setVariants(u);}} className="p-2 rounded border dark:bg-gray-800 text-sm" required />
                <div className="flex gap-1 items-center col-span-2 md:col-span-1">
                  <input type="number" placeholder="الكمية" value={v.stock} onChange={e => { const u=[...variants]; u[i].stock=e.target.value; setVariants(u);}} className="p-2 rounded border dark:bg-gray-800 text-sm flex-1" />
                  <label className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded flex items-center justify-center cursor-pointer overflow-hidden flex-shrink-0">
                     {v.image ? <img src={v.image} alt="Variant" className="w-full h-full object-cover" /> : <Upload size={12} className="text-gray-400" />}
                     <input type="file" className="hidden" accept="image/*" onChange={(e) => handleUpload(e, 'variant', i)} />
                  </label>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* السلايدر */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow border dark:border-gray-700">
           <div className="flex justify-between items-center mb-4">
             <h2 className="text-xl font-bold dark:text-white flex items-center gap-2"><Film size={20}/> سلايدر المنتج (اختياري)</h2>
             <button type="button" onClick={() => setSlides([...slides, { mediaUrl: '', mediaType: 'IMAGE', title: '', titleEn: '' }])} className="text-sm px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded">+ اضافة شريحة</button>
           </div>
           {slides.map((s, i) => (
             <div key={i} className="flex gap-2 mb-2 items-center p-2 border dark:border-gray-700 rounded-lg">
               <select value={s.mediaType} onChange={e => { const n=[...slides]; n[i].mediaType=e.target.value as any; setSlides(n)}} className="p-2 rounded border dark:bg-gray-900 text-xs">
                 <option value="IMAGE">صورة</option>
                 <option value="YOUTUBE">يوتيوب</option>
               </select>
               <input type="text" placeholder="الرابط" value={s.mediaUrl} onChange={e => { const n=[...slides]; n[i].mediaUrl=e.target.value; setSlides(n)}} className="w-40 p-2 rounded border dark:bg-gray-900 text-xs" />
               
               {/* نصوص ثنائية اللغة للسلايد */}
               <input type="text" placeholder="عنوان (عربي)" value={s.title} onChange={e => { const n=[...slides]; n[i].title=e.target.value; setSlides(n)}} className="flex-1 p-2 rounded border dark:bg-gray-900 text-xs" />
               <input type="text" placeholder="Title (EN)" value={s.titleEn} onChange={e => { const n=[...slides]; n[i].titleEn=e.target.value; setSlides(n)}} className="flex-1 p-2 rounded border dark:bg-gray-900 text-xs" />
               
               <button type="button" onClick={() => setSlides(slides.filter((_,x) => x!==i))} className="text-red-500 p-2"><Trash2 size={14}/></button>
             </div>
           ))}
        </div>

        <button disabled={saving} className="w-full py-3 bg-yellow-500 text-black font-bold rounded-xl flex items-center justify-center gap-2">
          {saving ? <Loader2 className="animate-spin"/> : <Save size={18} />} حفظ المنتج
        </button>
      </form>
    </div>
  );
}