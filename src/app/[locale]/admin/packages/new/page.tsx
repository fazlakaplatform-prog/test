'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Upload, X, Plus, Loader2, Trash2, Save, Film } from 'lucide-react';
import toast from 'react-hot-toast';

interface Category { id: string; name: string; }
interface AllVariant { id: string; name: string; product: { name: string; }; }
interface VariantItem { productVariantId: string; quantity: string; }

interface PackageVariant {
  name: string; size: string; color: string; woodType: string; image: string;
  price: string; originalPrice: string; stock: string; items: VariantItem[];
}

export default function NewPackagePage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  
  const [categories, setCategories] = useState<Category[]>([]);
  const [allVariants, setAllVariants] = useState<AllVariant[]>([]);

  const [form, setForm] = useState({ 
    name: '', nameEn: '', 
    description: '', descriptionEn: '', 
    categoryId: '' 
  });
  
  const [images, setImages] = useState<string[]>([]);
  const [variants, setVariants] = useState<PackageVariant[]>([
    { name: '', size: '', color: '', woodType: '', image: '', price: '', originalPrice: '', stock: '', items: [] }
  ]);
  const [slides, setSlides] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/categories').then(r => r.json()).then(setCategories);
    fetch('/api/products').then(r => r.json()).then(prods => {
        const vars: AllVariant[] = [];
        prods.forEach((p: any) => p.variants?.forEach((v: any) => vars.push({ ...v, product: { name: p.name } })));
        setAllVariants(vars);
    });
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'cover' | 'variant' | 'slide', index?: number) => {
    const file = e.target.files?.[0]; if(!file) return;
    setUploading(true);
    try {
        const fd = new FormData(); fd.append('file', file);
        const res = await fetch('/api/upload', { method: 'POST', body: fd });
        const data = await res.json();
        if(data.url) {
            if(type === 'cover') setImages(prev => [...prev, data.url]);
            else if(type === 'slide') setSlides(prev => [...prev, { mediaUrl: data.url, mediaType: 'IMAGE', title: '', titleEn: '' }]);
            else if(index !== undefined) {
                const v = [...variants]; v[index].image = data.url; setVariants(v);
            }
            toast.success('تم الرفع');
        }
    } catch(e) { toast.error('خطأ'); } finally { setUploading(false); }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name) return toast.error('الاسم مطلوب');
    if (images.length === 0) return toast.error('الصور مطلوبة');
    if (variants.length === 0) return toast.error('المتغيرات مطلوبة');

    setSaving(true);
    try {
        const res = await fetch('/api/packages', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...form, images, variants, heroSlides: slides })
        });
        if(!res.ok) throw new Error();
        toast.success('تم الإضافة');
        router.push('/admin/packages');
    } catch(e) { toast.error('خطأ'); } finally { setSaving(false); }
  };

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto bg-gray-50 dark:bg-gray-900 min-h-screen">
        <form onSubmit={handleSubmit} className="space-y-8">
            {/* معلومات عامة */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow border dark:border-gray-700">
                <h2 className="text-xl font-bold mb-4 dark:text-white">معلومات الباقة (ثنائي اللغة)</h2>
                
                {/* بيانات عربية */}
                <div className="mb-6 p-4 border dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-900/50">
                    <h3 className="font-semibold text-yellow-600 mb-3 text-sm">البيانات بالعربية</h3>
                    <input type="text" placeholder="اسم الباقة (عربي) *" required className="w-full p-3 rounded-lg border dark:bg-gray-900 dark:text-white mb-3" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                    <textarea placeholder="الوصف (عربي)..." className="w-full p-3 rounded-lg border dark:bg-gray-900 dark:text-white" value={form.description} onChange={e => setForm({...form, description: e.target.value})}></textarea>
                </div>

                {/* بيانات إنجليزية */}
                <div className="mb-6 p-4 border dark:border-gray-700 rounded-lg">
                    <h3 className="font-semibold text-blue-600 mb-3 text-sm">English Data</h3>
                    <input type="text" placeholder="Package Name (EN)" className="w-full p-3 rounded-lg border dark:bg-gray-900 dark:text-white mb-3" value={form.nameEn} onChange={e => setForm({...form, nameEn: e.target.value})} />
                    <textarea placeholder="Description (EN)..." className="w-full p-3 rounded-lg border dark:bg-gray-900 dark:text-white" value={form.descriptionEn} onChange={e => setForm({...form, descriptionEn: e.target.value})}></textarea>
                </div>

                <select className="w-full p-3 rounded-lg border dark:bg-gray-900 dark:text-white mb-3" value={form.categoryId} onChange={e => setForm({...form, categoryId: e.target.value})}>
                    <option value="">بدون فئة</option>
                    {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                
                <div className="flex gap-2 flex-wrap">
                    {images.map((img, i) => (
                        <div key={i} className="relative w-20 h-20 group">
                            <img src={img} alt="Package Image" className="w-full h-full object-cover rounded-lg" />
                            <button type="button" onClick={() => setImages(images.filter((_,x) => x!==i))} className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100"><X size={12}/></button>
                        </div>
                    ))}
                    <label className="w-20 h-20 border-dashed border-2 rounded-lg flex items-center justify-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700">
                        {uploading ? <Loader2 className="animate-spin text-yellow-500" size={20}/> : <Upload size={20} className="text-gray-400" />}
                        <input type="file" className="hidden" accept="image/*" onChange={(e) => handleUpload(e, 'cover')} />
                    </label>
                </div>
            </div>

            {/* المتغيرات */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow border dark:border-gray-700">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold dark:text-white">المتغيرات (الخيارات)</h2>
                    <button type="button" onClick={() => setVariants([...variants, { name: '', size: '', color: '', woodType: '', image: '', price: '', originalPrice: '', stock: '', items: [] }])} className="text-sm px-3 py-1 bg-yellow-100 text-yellow-800 rounded">+ اضافة خيار</button>
                </div>
                <div className="space-y-4">
                    {variants.map((v, i) => (
                        <div key={i} className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border dark:border-gray-700 relative">
                            <button type="button" onClick={() => setVariants(variants.filter((_,x) => x!==i))} className="absolute top-2 left-2 text-red-500"><Trash2 size={14}/></button>
                            
                            <div className="grid grid-cols-6 gap-2 mb-3">
                                <input type="text" placeholder="الاسم" value={v.name} onChange={e => {const u=[...variants]; u[i].name=e.target.value; setVariants(u);}} className="col-span-2 p-2 rounded border dark:bg-gray-800 text-sm" />
                                <input type="text" placeholder="المقاس" value={v.size} onChange={e => {const u=[...variants]; u[i].size=e.target.value; setVariants(u);}} className="p-2 rounded border dark:bg-gray-800 text-sm" />
                                <input type="text" placeholder="اللون" value={v.color} onChange={e => {const u=[...variants]; u[i].color=e.target.value; setVariants(u);}} className="p-2 rounded border dark:bg-gray-800 text-sm" />
                                <input type="text" placeholder="الخامة" value={v.woodType} onChange={e => {const u=[...variants]; u[i].woodType=e.target.value; setVariants(u);}} className="p-2 rounded border dark:bg-gray-800 text-sm" />
                            </div>

                            <div className="grid grid-cols-4 gap-2 mb-3">
                                <input type="number" placeholder="السعر الأصلي" value={v.originalPrice} onChange={e => {const u=[...variants]; u[i].originalPrice=e.target.value; setVariants(u);}} className="p-2 rounded border dark:bg-gray-800 text-sm" />
                                <input type="number" placeholder="السعر بعد الخصم" value={v.price} onChange={e => {const u=[...variants]; u[i].price=e.target.value; setVariants(u);}} className="p-2 rounded border dark:bg-gray-800 text-sm" />
                                <input type="number" placeholder="المخزون" value={v.stock} onChange={e => {const u=[...variants]; u[i].stock=e.target.value; setVariants(u);}} className="p-2 rounded border dark:bg-gray-800 text-sm" />
                                <label className="w-full h-10 border rounded flex items-center justify-center cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 overflow-hidden">
                                    {v.image ? <img src={v.image} alt="Variant" className="h-full w-full object-cover" /> : <span className="text-xs text-gray-400 flex items-center gap-1"><Upload size={12}/> صورة</span>}
                                    <input type="file" className="hidden" accept="image/*" onChange={(e) => handleUpload(e, 'variant', i)} />
                                </label>
                            </div>

                            {/* المنتجات الداخلية */}
                            <div className="mt-2 border-t dark:border-gray-700 pt-2">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-xs font-bold">المنتجات المضمنة</span>
                                    <button type="button" onClick={() => { const u=[...variants]; u[i].items.push({productVariantId: '', quantity: '1'}); setVariants(u); }} className="text-xs text-yellow-600">+ اضافة منتج</button>
                                </div>
                                {v.items.map((item, x: number) => (
                                    <div key={x} className="flex gap-2 mb-1 items-center">
                                        <select value={item.productVariantId} onChange={e => {const u=[...variants]; u[i].items[x].productVariantId=e.target.value; setVariants(u);}} className="flex-1 p-1 rounded border text-xs dark:bg-gray-800">
                                            <option value="">اختر منتج</option>
                                            {allVariants.map((av) => <option key={av.id} value={av.id}>{av.product.name} - {av.name}</option>)}
                                        </select>
                                        <input type="number" placeholder="الكمية" value={item.quantity} onChange={e => {const u=[...variants]; u[i].items[x].quantity=e.target.value; setVariants(u);}} className="w-16 p-1 rounded border text-xs dark:bg-gray-800" />
                                        <button type="button" onClick={() => { const u=[...variants]; u[i].items = u[i].items.filter((_,y) => y!==x); setVariants(u); }} className="text-red-500"><X size={12}/></button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* السلايدر */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow border dark:border-gray-700">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold dark:text-white flex items-center gap-2"><Film size={20}/> سلايدر الباقة (اختياري)</h2>
                    <button type="button" onClick={() => setSlides([...slides, { mediaUrl: '', mediaType: 'IMAGE', title: '', titleEn: '' }])} className="text-sm px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded">+ اضافة</button>
                </div>
                {slides.map((s, i) => (
                    <div key={i} className="flex gap-2 mb-2 items-center p-2 border dark:border-gray-700 rounded-lg">
                        <select value={s.mediaType} onChange={e => { const n=[...slides]; n[i].mediaType=e.target.value as any; setSlides(n)}} className="p-2 rounded border dark:bg-gray-900 text-xs">
                            <option value="IMAGE">صورة</option>
                            <option value="YOUTUBE">يوتيوب</option>
                        </select>
                        <input type="text" placeholder="الرابط" value={s.mediaUrl} onChange={e => { const n=[...slides]; n[i].mediaUrl=e.target.value; setSlides(n)}} className="w-40 p-2 rounded border dark:bg-gray-900 text-xs" />
                        <input type="text" placeholder="عنوان (عربي)" value={s.title} onChange={e => { const n=[...slides]; n[i].title=e.target.value; setSlides(n)}} className="flex-1 p-2 rounded border dark:bg-gray-900 text-xs" />
                        <input type="text" placeholder="Title (EN)" value={s.titleEn} onChange={e => { const n=[...slides]; n[i].titleEn=e.target.value; setSlides(n)}} className="flex-1 p-2 rounded border dark:bg-gray-900 text-xs" />
                        <button type="button" onClick={() => setSlides(slides.filter((_,x) => x!==i))} className="text-red-500 p-2"><Trash2 size={14}/></button>
                    </div>
                ))}
            </div>

            <button disabled={saving} className="w-full py-3 bg-yellow-500 text-black font-bold rounded-xl flex items-center justify-center gap-2">
                {saving ? <Loader2 className="animate-spin"/> : <Save size={18} />} حفظ الباقة
            </button>
        </form>
    </div>
  );
}