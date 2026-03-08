'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Loader2, Plus, Trash2, Upload, Save, Image as ImageIcon } from 'lucide-react';
import toast from 'react-hot-toast';

export default function EditCategoryPage() {
  const params = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  const [form, setForm] = useState({ name: '', nameEn: '', description: '', descriptionEn: '', image: '' });
  const [slides, setSlides] = useState<any[]>([]);

  useEffect(() => {
    fetch(`/api/categories/${params.id}`)
      .then(res => res.json())
      .then(data => {
        if (data.error) throw new Error('الفئة غير موجودة');
        setForm({ 
          name: data.name, 
          nameEn: data.nameEn || '',
          description: data.description || '', 
          descriptionEn: data.descriptionEn || '',
          image: data.image || '' 
        });
        setSlides(data.heroSlides || []);
        setLoading(false);
      })
      .catch(() => {
        toast.error('فشل تحميل البيانات');
        router.push('/admin/categories');
      });
  }, [params.id, router]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'cover' | 'slide', index?: number) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    try {
      toast.loading('جاري الرفع...');
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();
      toast.dismiss();

      if (data.url) {
        if (type === 'cover') {
          setForm(prev => ({ ...prev, image: data.url }));
          toast.success('تم رفع صورة الغلاف');
        } else if (index !== undefined) {
          const newSlides = [...slides];
          newSlides[index].mediaUrl = data.url;
          setSlides(newSlides);
          toast.success('تم رفع صورة الشريحة');
        }
      } else {
        throw new Error('فشل الرفع');
      }
    } catch (error) {
      toast.error('حدث خطأ أثناء رفع الصورة');
    }
  };

  const handleSlideChange = (index: number, field: string, value: string) => {
    const updated = [...slides];
    updated[index][field] = value;
    setSlides(updated);
  };

  const addSlide = () => {
    setSlides([...slides, { mediaUrl: '', mediaType: 'IMAGE', title: '', titleEn: '' }]);
  };

  const removeSlide = (index: number) => {
    setSlides(slides.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch(`/api/categories/${params.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, heroSlides: slides }),
      });
      if (!res.ok) throw new Error();
      toast.success('تم التحديث بنجاح');
      router.refresh();
    } catch (err) {
      toast.error('حدث خطأ أثناء الحفظ');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-10 flex justify-center"><Loader2 className="animate-spin text-yellow-500" size={40} /></div>;

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto bg-gray-50 dark:bg-gray-900 min-h-screen">
      <Link href="/admin/categories" className="inline-flex items-center gap-2 text-gray-500 hover:text-yellow-600 mb-6 text-sm transition-colors">
        <ArrowLeft size={16} /> العودة للقائمة
      </Link>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* قسم معلومات الفئة الأساسية */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6 border dark:border-gray-700">
          <h2 className="text-lg font-bold mb-4 dark:text-white border-b pb-2 border-gray-100 dark:border-gray-700">معلومات أساسية (ثنائي اللغة)</h2>
          
          {/* بيانات عربية */}
          <div className="mb-6 p-4 border dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-900/50">
             <h3 className="font-semibold text-yellow-600 mb-3 text-sm">البيانات بالعربية</h3>
             <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium mb-1 dark:text-gray-300">اسم الفئة *</label>
                    <input 
                    type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-lg border dark:bg-gray-900 dark:border-gray-700 focus:ring-2 focus:ring-yellow-500 outline-none"
                    required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1 dark:text-gray-300">وصف الفئة</label>
                    <textarea 
                    value={form.description} onChange={e => setForm({...form, description: e.target.value})}
                    rows={2}
                    className="w-full px-4 py-2.5 rounded-lg border dark:bg-gray-900 dark:border-gray-700 resize-none focus:ring-2 focus:ring-yellow-500 outline-none"
                    />
                </div>
             </div>
          </div>

          {/* بيانات إنجليزية */}
          <div className="mb-6 p-4 border dark:border-gray-700 rounded-lg">
             <h3 className="font-semibold text-blue-600 mb-3 text-sm">English Data</h3>
             <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium mb-1 dark:text-gray-300">Category Name (EN)</label>
                    <input 
                    type="text" value={form.nameEn} onChange={e => setForm({...form, nameEn: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-lg border dark:bg-gray-900 dark:border-gray-700 focus:ring-2 focus:ring-yellow-500 outline-none"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1 dark:text-gray-300">Description (EN)</label>
                    <textarea 
                    value={form.descriptionEn} onChange={e => setForm({...form, descriptionEn: e.target.value})}
                    rows={2}
                    className="w-full px-4 py-2.5 rounded-lg border dark:bg-gray-900 dark:border-gray-700 resize-none focus:ring-2 focus:ring-yellow-500 outline-none"
                    />
                </div>
             </div>
          </div>

          {/* رفع صورة الغلاف */}
          <div className="flex flex-col items-center justify-center">
             <div className="w-full aspect-video rounded-xl bg-gray-100 dark:bg-gray-700 mb-2 overflow-hidden relative group">
               {form.image ? (
                 <img src={form.image} className="w-full h-full object-cover" alt="Cover" />
               ) : (
                 <div className="w-full h-full flex items-center justify-center text-gray-400">
                   <Upload size={24} />
                 </div>
               )}
               <input 
                 type="file" accept="image/*" 
                 onChange={(e) => handleUpload(e, 'cover')} 
                 className="absolute inset-0 opacity-0 cursor-pointer"
               />
             </div>
             <p className="text-xs text-gray-500 text-center">انقر لرفع صورة الغلاف</p>
          </div>
        </div>

        {/* قسم السلايدر */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6 border dark:border-gray-700">
          <div className="flex justify-between items-center mb-4 border-b pb-2 border-gray-100 dark:border-gray-700">
            <h2 className="text-lg font-bold dark:text-white">سلايدر الفئة (Hero Slider)</h2>
            <button type="button" onClick={addSlide} className="flex items-center gap-1 px-3 py-1.5 bg-yellow-100 text-yellow-800 rounded-lg text-xs font-bold hover:bg-yellow-200 transition">
              <Plus size={14} /> إضافة شريحة
            </button>
          </div>

          <div className="space-y-4">
            {slides.map((slide, index) => (
              <div key={index} className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl border dark:border-gray-700 relative group hover:border-yellow-500/50 transition-colors">
                <button type="button" onClick={() => removeSlide(index)} className="absolute top-2 left-2 p-1.5 text-red-500 opacity-0 group-hover:opacity-100 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-full transition-all z-10"><Trash2 size={16}/></button>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-medium mb-1 dark:text-gray-400">النوع</label>
                    <select value={slide.mediaType} onChange={e => handleSlideChange(index, 'mediaType', e.target.value)} className="w-full p-2 rounded-lg border dark:bg-gray-800 dark:border-gray-700 text-sm">
                      <option value="IMAGE">صورة</option>
                      <option value="VIDEO">فيديو</option>
                      <option value="YOUTUBE">يوتيوب</option>
                    </select>
                  </div>
                  <div className="md:col-span-6">
                    <label className="block text-xs font-medium mb-1 dark:text-gray-400">الوسائط</label>
                    <div className="flex gap-2">
                      <input type="text" placeholder="الصق الرابط هنا..." value={slide.mediaUrl} onChange={e => handleSlideChange(index, 'mediaUrl', e.target.value)} className="flex-1 p-2 rounded-lg border dark:bg-gray-800 dark:border-gray-700 text-sm" />
                      {slide.mediaType === 'IMAGE' && (
                        <label className="px-3 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg cursor-pointer hover:bg-gray-300 dark:hover:bg-gray-600 transition text-xs font-medium flex items-center gap-1 shrink-0">
                          <Upload size={14} /> رفع
                          <input type="file" className="hidden" accept="image/*" onChange={(e) => handleUpload(e, 'slide', index)} />
                        </label>
                      )}
                    </div>
                  </div>
                  <div className="md:col-span-4 grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-medium mb-1 dark:text-gray-400">العنوان (عربي)</label>
                      <input type="text" value={slide.title || ''} placeholder="عنوان الشريحة" onChange={e => handleSlideChange(index, 'title', e.target.value)} className="w-full p-2 rounded-lg border dark:bg-gray-800 dark:border-gray-700 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1 dark:text-gray-400">Title (EN)</label>
                      <input type="text" value={slide.titleEn || ''} placeholder="Slide Title" onChange={e => handleSlideChange(index, 'titleEn', e.target.value)} className="w-full p-2 rounded-lg border dark:bg-gray-800 dark:border-gray-700 text-sm" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button disabled={saving} className="w-full py-3 bg-yellow-500 text-black font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg transition disabled:opacity-50">
          {saving ? <Loader2 className="animate-spin"/> : <Save size={18} />} حفظ التغييرات
        </button>
      </form>
    </div>
  );
}