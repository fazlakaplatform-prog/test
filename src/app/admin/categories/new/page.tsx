'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Loader2, Upload, Save, Image as ImageIcon, Plus, Trash2, Film } from 'lucide-react';
import toast from 'react-hot-toast';

export default function NewCategoryPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  
  // حالة النموذج الأساسي
  const [form, setForm] = useState({
    name: '',
    description: '',
    image: '',
  });

  // حالة شرائح السلايدر
  const [slides, setSlides] = useState<any[]>([]);

  // --- دوال الرفع ---
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'cover' | 'slide', index?: number) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);
    
    setUploading(true);
    toast.loading('جاري الرفع...');
    
    try {
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();
      toast.dismiss();

      if (data.url) {
        if (type === 'cover') {
          setForm({ ...form, image: data.url });
        } else if (index !== undefined) {
          const newSlides = [...slides];
          newSlides[index].mediaUrl = data.url;
          setSlides(newSlides);
        }
        toast.success('تم الرفع بنجاح');
      } else {
        throw new Error('فشل الرفع');
      }
    } catch (error) {
      toast.error('حدث خطأ أثناء الرفع');
    } finally {
      setUploading(false);
    }
  };

  // --- دوال السلايدر ---
  const addSlide = () => {
    setSlides([...slides, { mediaUrl: '', mediaType: 'IMAGE', title: '', subtitle: '' }]);
  };

  const removeSlide = (index: number) => {
    setSlides(slides.filter((_, i) => i !== index));
  };

  const handleSlideChange = (index: number, field: string, value: string) => {
    const updated = [...slides];
    updated[index][field] = value;
    setSlides(updated);
  };

  // --- دالة الحفظ النهائي ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!form.name.trim()) {
      toast.error('اسم الفئة مطلوب');
      return;
    }

    setSaving(true);
    try {
      const res = await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          ...form, 
          heroSlides: slides 
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'حدث خطأ');
      }

      toast.success('تمت إضافة الفئة بنجاح');
      router.push('/admin/categories');
      router.refresh();
    } catch (error: any) {
      toast.error(error.message || 'فشل الحفظ');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto bg-gray-50 dark:bg-gray-900 min-h-screen">
      {/* زر العودة */}
      <Link 
        href="/admin/categories" 
        className="inline-flex items-center gap-2 text-gray-500 hover:text-yellow-600 mb-6 text-sm transition-colors group"
      >
        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> 
        العودة للقائمة
      </Link>

      {/* النموذج */}
      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* === قسم المعلومات الأساسية === */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6 border dark:border-gray-700">
          <h2 className="text-lg font-bold mb-4 dark:text-white border-b pb-2 border-gray-100 dark:border-gray-700 flex items-center gap-2">
            <ImageIcon className="text-yellow-500" size={20} />
            معلومات أساسية
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1 dark:text-gray-300">
                  اسم الفئة <span className="text-red-500">*</span>
                </label>
                <input 
                  type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                  className="w-full px-4 py-2.5 rounded-lg border dark:bg-gray-900 dark:border-gray-700 focus:ring-2 focus:ring-yellow-500 outline-none"
                  placeholder="مثال: غرف نوم فاخرة"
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
                   onChange={(e) => handleImageUpload(e, 'cover')} 
                   className="absolute inset-0 opacity-0 cursor-pointer"
                 />
               </div>
               <p className="text-xs text-gray-500 text-center">انقر لرفع صورة الغلاف</p>
            </div>
          </div>
        </div>

        {/* === قسم السلايدر (Hero Slider) === */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6 border dark:border-gray-700">
          <div className="flex justify-between items-center mb-4 border-b pb-2 border-gray-100 dark:border-gray-700">
            <h2 className="text-lg font-bold dark:text-white flex items-center gap-2">
              <Film className="text-yellow-500" size={20} />
              سلايدر الفئة (اختياري)
            </h2>
            <button type="button" onClick={addSlide} className="flex items-center gap-1 px-3 py-1.5 bg-yellow-100 text-yellow-800 rounded-lg text-xs font-bold hover:bg-yellow-200 transition">
              <Plus size={14} /> إضافة شريحة
            </button>
          </div>

          <div className="space-y-4">
            {slides.length === 0 && (
              <div className="text-center py-8 text-gray-400 border-2 border-dashed rounded-xl">
                لم يتم إضافة شرائح بعد. اضغط "إضافة شريحة" لبدء التخصيص.
              </div>
            )}

            {slides.map((slide, index) => (
              <div key={index} className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl border dark:border-gray-700 relative group hover:border-yellow-500/50 transition-colors">
                {/* زر الحذف */}
                <button 
                  type="button" 
                  onClick={() => removeSlide(index)} 
                  className="absolute top-2 left-2 p-1.5 text-red-500 opacity-0 group-hover:opacity-100 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-full transition-all z-10"
                >
                  <Trash2 size={16} />
                </button>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                  {/* نوع الوسائط */}
                  <div className="md:col-span-2">
                    <label className="block text-xs font-medium mb-1 dark:text-gray-400">النوع</label>
                    <select 
                      value={slide.mediaType} 
                      onChange={e => handleSlideChange(index, 'mediaType', e.target.value)}
                      className="w-full p-2 rounded-lg border dark:bg-gray-800 dark:border-gray-700 text-sm"
                    >
                      <option value="IMAGE">صورة</option>
                      <option value="VIDEO">فيديو (MP4)</option>
                      <option value="YOUTUBE">يوتيوب</option>
                    </select>
                  </div>

                  {/* الوسائط */}
                  <div className="md:col-span-6">
                    <label className="block text-xs font-medium mb-1 dark:text-gray-400">الوسائط</label>
                    <div className="flex gap-2">
                      <input 
                        type="text" placeholder="الصق الرابط هنا..." value={slide.mediaUrl}
                        onChange={e => handleSlideChange(index, 'mediaUrl', e.target.value)}
                        className="flex-1 p-2 rounded-lg border dark:bg-gray-800 dark:border-gray-700 text-sm"
                      />
                      {slide.mediaType === 'IMAGE' && (
                        <label className="px-3 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg cursor-pointer hover:bg-gray-300 dark:hover:bg-gray-600 transition text-xs font-medium flex items-center gap-1 shrink-0">
                          <Upload size={14} /> رفع
                          <input type="file" className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, 'slide', index)} />
                        </label>
                      )}
                    </div>
                  </div>

                  {/* النصوص */}
                  <div className="md:col-span-4 grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-medium mb-1 dark:text-gray-400">العنوان</label>
                      <input 
                        type="text" value={slide.title || ''} placeholder="عنوان الشريحة"
                        onChange={e => handleSlideChange(index, 'title', e.target.value)}
                        className="w-full p-2 rounded-lg border dark:bg-gray-800 dark:border-gray-700 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1 dark:text-gray-400">الوصف</label>
                      <input 
                        type="text" value={slide.subtitle || ''} placeholder="وصف قصير"
                        onChange={e => handleSlideChange(index, 'subtitle', e.target.value)}
                        className="w-full p-2 rounded-lg border dark:bg-gray-800 dark:border-gray-700 text-sm"
                      />
                    </div>
                  </div>
                </div>
                
                {/* معاينة صغيرة */}
                {slide.mediaUrl && slide.mediaType === 'IMAGE' && (
                  <div className="mt-2 w-20 h-12 rounded bg-gray-200 dark:bg-gray-700 overflow-hidden">
                    <img src={slide.mediaUrl} className="w-full h-full object-cover" alt="Preview" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* زر الحفظ */}
        <div className="flex justify-end gap-3">
          <Link href="/admin/categories" className="px-6 py-2.5 border dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-sm transition">
            إلغاء
          </Link>
          <button 
            type="submit" 
            disabled={saving || uploading} 
            className="px-8 py-2.5 bg-yellow-500 text-black font-bold rounded-lg hover:bg-yellow-400 text-sm flex items-center gap-2 shadow-lg transition disabled:opacity-50"
          >
            {saving ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />}
            حفظ الفئة
          </button>
        </div>
      </form>
    </div>
  );
}