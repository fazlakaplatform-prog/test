'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, Edit, Trash2, Loader2, Settings2, Image as ImageIcon, Layers } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminCategoriesList() {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/categories');
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'حدث خطأ في تحميل البيانات');
      }

      if (Array.isArray(data)) {
        setCategories(data);
      } else {
        setCategories([]);
        console.error("البيانات المستلمة ليست مصفوفة:", data);
      }

    } catch (error: any) {
      toast.error(error.message || 'حدث خطأ');
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  const deleteCategory = async (id: string) => {
    if (!confirm('هل أنت متأكد؟ سيتم حذف الفئة وجميع المنتجات والسلايدرات المرتبطة بها.')) return;
    try {
      const res = await fetch(`/api/categories/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      
      setCategories(prev => prev.filter(c => c.id !== id));
      toast.success('تم الحذف بنجاح');
    } catch (e: any) {
      toast.error(e.message || 'خطأ في الحذف');
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <Loader2 className="animate-spin text-yellow-500" size={50} />
    </div>
  );

  return (
    <div className="p-6 md:p-10 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* === Header Section === */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">إدارة الفئات</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">
              تنظيم هيكل المتجر، السلايدرات، والمنتجات
            </p>
          </div>
          <Link
            href="/admin/categories/new"
            className="flex items-center gap-2 px-6 py-3 bg-yellow-500 text-black rounded-xl font-bold hover:bg-yellow-400 transition-all shadow-lg shadow-yellow-500/20"
          >
            <Plus size={20} /> إضافة فئة جديدة
          </Link>
        </div>

        {/* === Global Hero Slider Management (Card) === */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-6 text-white shadow-xl overflow-hidden relative">
          <div className="absolute top-0 left-0 w-1/3 h-full bg-yellow-500/10 blur-3xl transform -skew-x-12"></div>
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-yellow-500/20 rounded-xl">
                <Layers size={28} className="text-yellow-400" />
              </div>
              <div>
                <h2 className="text-xl font-bold">الهيرو سلايدر الرئيسي</h2>
                <p className="text-gray-400 text-sm mt-1">
                  تحكم في السلايدر الذي يظهر في أعلى صفحة "تصفح الفئات" الرئيسية
                </p>
              </div>
            </div>
            <Link
              href="/admin/categories/hero"
              className="px-5 py-2.5 bg-white text-black font-semibold rounded-lg hover:bg-gray-100 transition flex items-center gap-2 text-sm"
            >
              <Settings2 size={16} /> إدارة السلايدر
            </Link>
          </div>
        </div>

        {/* === Categories Table === */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden border dark:border-gray-700">
          <div className="p-4 border-b dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 flex justify-between items-center">
             <h3 className="font-bold text-gray-700 dark:text-white">قائمة الفئات ({categories.length})</h3>
          </div>
          
          {categories.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <ImageIcon className="text-gray-300 dark:text-gray-500" size={32} />
              </div>
              <h3 className="text-lg font-semibold text-gray-700 dark:text-white mb-1">لا توجد فئات</h3>
              <p className="text-gray-400 text-sm mb-6">ابدأ بإنشاء فئات لتنظيم منتجاتك</p>
              <Link href="/admin/categories/new" className="px-4 py-2 bg-yellow-500 text-black rounded-lg text-sm font-bold">
                إضافة أول فئة
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 dark:bg-gray-900/50">
                  <tr>
                    <th className="text-right py-4 px-6 font-semibold text-gray-600 dark:text-gray-300">الفئة</th>
                    <th className="text-center py-4 px-6 font-semibold text-gray-600 dark:text-gray-300">المنتجات</th>
                    <th className="text-center py-4 px-6 font-semibold text-gray-600 dark:text-gray-300">السلايدر الخاص</th>
                    <th className="text-center py-4 px-6 font-semibold text-gray-600 dark:text-gray-300">إجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y dark:divide-gray-700">
                  {categories.map((cat: any) => (
                    <tr key={cat.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors duration-200">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-gray-700 overflow-hidden flex-shrink-0 border dark:border-gray-600 shadow-sm">
                            {cat.image ? (
                              <img src={cat.image} className="w-full h-full object-cover" alt={cat.name} />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-gray-300">
                                <ImageIcon size={20} />
                              </div>
                            )}
                          </div>
                          <div>
                            <span className="font-semibold text-gray-900 dark:text-white block">{cat.name}</span>
                            <span className="text-xs text-gray-400 font-mono">{cat.slug}</span>
                          </div>
                        </div>
                      </td>
                      <td className="text-center py-4 px-6">
                        <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full text-xs font-medium">
                          {cat._count?.products || 0} منتج
                        </span>
                      </td>
                      <td className="text-center py-4 px-6">
                        {cat.heroSlides?.length > 0 ? (
                          <span className="px-3 py-1 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-full text-xs font-medium flex items-center justify-center gap-1">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                            {cat.heroSlides.length} شريحة نشطة
                          </span>
                        ) : (
                          <span className="text-gray-400 text-xs">غير مفعّل</span>
                        )}
                      </td>
                      <td className="text-center py-4 px-6">
                        <div className="flex items-center justify-center gap-1">
                          <Link
                            href={`/admin/categories/${cat.id}`}
                            className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                            title="تعديل الفئة والسلايدر"
                          >
                            <Edit size={18} />
                          </Link>
                          <button
                            onClick={() => deleteCategory(cat.id)}
                            className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                            title="حذف الفئة"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}