'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Plus, Trash2, Upload, Loader2, Save, Film } from 'lucide-react';
import toast from 'react-hot-toast';

export default function GlobalHeroManager() {
  const [slides, setSlides] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch('/api/global-hero')
      .then(res => res.json())
      .then(data => {
        setSlides(data);
        setLoading(false);
      });
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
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
        const newSlides = [...slides];
        newSlides[index].mediaUrl = data.url;
        setSlides(newSlides);
        toast.success('تم الرفع');
      }
    } catch (err) {
      toast.error('فشل الرفع');
    }
  };

  const handleChange = (index: number, field: string, value: string) => {
    const updated = [...slides];
    updated[index][field] = value;
    setSlides(updated);
  };

  const addSlide = () => {
    setSlides([...slides, { mediaUrl: '', mediaType: 'IMAGE', title: '', subtitle: '' }]);
  };

  const removeSlide = async (id: string | undefined, index: number) => {
    if (id) {
        try {
            await fetch(`/api/global-hero?id=${id}`, { method: 'DELETE' });
            toast.success('تم الحذف');
        } catch (e) { toast.error('خطأ في الحذف'); }
    }
    setSlides(slides.filter((_, i) => i !== index));
  };

  const saveAll = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/global-hero', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(slides)
      });
      if (!res.ok) throw new Error();
      toast.success('تم حفظ التغييرات بنجاح');
      // إعادة تحميل البيانات لتحديث الـ IDs الجديدة
      const data = await res.json();
      // بما أن الـ API يعيد عدد السجلات، سنقوم بعمل Refresh للصفحة لضمان التوافق أو جلب البيانات من جديد
      window.location.reload(); 
    } catch (e) {
      toast.error('حدث خطأ');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-10 flex justify-center"><Loader2 className="animate-spin text-yellow-500" size={40} /></div>;

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto bg-gray-50 dark:bg-gray-900 min-h-screen">
      <Link href="/admin/categories" className="inline-flex items-center gap-2 text-gray-500 hover:text-yellow-600 mb-6 text-sm transition-colors">
        <ArrowLeft size={16} /> العودة للفئات
      </Link>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border dark:border-gray-700">
        {/* Header */}
        <div className="p-6 border-b dark:border-gray-700 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gray-50 dark:bg-gray-900/50">
          <div>
            <h1 className="text-xl font-bold dark:text-white flex items-center gap-2">
              <Film className="text-yellow-500" /> السلايدر الرئيسي للفئات
            </h1>
            <p className="text-gray-500 text-sm mt-1">يظهر هذا السلايدر في أعلى صفحة "تصفح الفئات".</p>
          </div>
          <button onClick={addSlide} className="flex items-center gap-1 px-4 py-2 bg-yellow-100 text-yellow-800 rounded-lg text-sm font-bold hover:bg-yellow-200 transition shadow-sm">
            <Plus size={16} /> إضافة شريحة
          </button>
        </div>

        {/* Slides List */}
        <div className="p-6 space-y-4">
          {slides.length === 0 && (
            <div className="text-center py-10 text-gray-400 border-2 border-dashed rounded-xl">
              لا توجد شرائح عامة. اضغط "إضافة شريحة" للبدء.
            </div>
          )}

          {slides.map((slide, index) => (
            <div key={slide.id || index} className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl border dark:border-gray-700 relative group hover:border-yellow-500/50 transition-colors">
              
              {/* زر الحذف */}
              <button 
                type="button" 
                onClick={() => removeSlide(slide.id, index)} 
                className="absolute top-2 left-2 p-1.5 text-red-500 opacity-0 group-hover:opacity-100 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-full transition-all z-10"
              >
                <Trash2 size={16} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                {/* نوع الوسائط */}
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium mb-1 dark:text-gray-400">النوع</label>
                  <select 
                    value={slide.mediaType} 
                    onChange={e => handleChange(index, 'mediaType', e.target.value)}
                    className="w-full p-2 rounded-lg border dark:bg-gray-800 dark:border-gray-700 text-sm"
                  >
                    <option value="IMAGE">صورة</option>
                    <option value="VIDEO">فيديو (MP4)</option>
                    <option value="YOUTUBE">يوتيوب</option>
                  </select>
                </div>

                {/* الرابط والرفع */}
                <div className="md:col-span-6">
                  <label className="block text-xs font-medium mb-1 dark:text-gray-400">الرابط / الوسائط</label>
                  <div className="flex gap-2">
                    <input 
                      type="text" placeholder="https://..." value={slide.mediaUrl}
                      onChange={e => handleChange(index, 'mediaUrl', e.target.value)}
                      className="flex-1 p-2 rounded-lg border dark:bg-gray-800 dark:border-gray-700 text-sm"
                    />
                    {slide.mediaType === 'IMAGE' && (
                      <label className="px-3 py-2 bg-white dark:bg-gray-700 border dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-600 transition text-xs font-medium flex items-center gap-1 shrink-0">
                        <Upload size={14} /> رفع
                        <input type="file" className="hidden" accept="image/*" onChange={(e) => handleUpload(e, index)} />
                      </label>
                    )}
                  </div>
                </div>

                {/* النصوص */}
                <div className="md:col-span-4 grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-medium mb-1 dark:text-gray-400">العنوان</label>
                    <input 
                      type="text" value={slide.title || ''} placeholder="عنوان رئيسي"
                      onChange={e => handleChange(index, 'title', e.target.value)}
                      className="w-full p-2 rounded-lg border dark:bg-gray-800 dark:border-gray-700 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1 dark:text-gray-400">الوصف</label>
                    <input 
                      type="text" value={slide.subtitle || ''} placeholder="عنوان فرعي"
                      onChange={e => handleChange(index, 'subtitle', e.target.value)}
                      className="w-full p-2 rounded-lg border dark:bg-gray-800 dark:border-gray-700 text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t dark:border-gray-700 flex justify-end bg-gray-50 dark:bg-gray-900/50">
          <button 
            onClick={saveAll} 
            disabled={saving} 
            className="px-8 py-2.5 bg-yellow-500 text-black font-bold rounded-lg hover:bg-yellow-400 text-sm flex items-center gap-2 shadow-lg transition disabled:opacity-50"
          >
            {saving ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />}
            حفظ جميع التغييرات
          </button>
        </div>
      </div>
    </div>
  );
}