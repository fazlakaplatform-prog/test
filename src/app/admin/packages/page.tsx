'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, Edit, Trash2, Package, Loader2, Settings2, Layers } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminPackagesPage() {
  const [packages, setPackages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const res = await fetch('/api/packages');
      const data = await res.json();
      if (Array.isArray(data)) setPackages(data);
    } catch (error) {
      toast.error('حدث خطأ في جلب البيانات');
    } finally {
      setLoading(false);
    }
  };

  const deletePackage = async (id: string) => {
    if (!confirm('هل أنت متأكد من حذف هذه الباقة؟')) return;

    try {
      const res = await fetch(`/api/packages/${id}`, { method: 'DELETE' });
      if (res.ok) {
        toast.success('تم الحذف بنجاح');
        fetchPackages();
      } else {
        throw new Error('فشل الحذف');
      }
    } catch {
      toast.error('حدث خطأ');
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
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">إدارة الباقات</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">
              إجمالي {packages.length} باقة
            </p>
          </div>
          <Link
            href="/admin/packages/new"
            className="flex items-center gap-2 px-6 py-3 bg-yellow-500 text-black rounded-xl font-bold hover:bg-yellow-400 transition-all shadow-lg shadow-yellow-500/20"
          >
            <Plus size={20} /> إضافة باقة جديدة
          </Link>
        </div>

        {/* Global Hero Slider Management (Card) */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-6 text-white shadow-xl overflow-hidden relative">
          <div className="absolute top-0 left-0 w-1/3 h-full bg-yellow-500/10 blur-3xl transform -skew-x-12"></div>
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-yellow-500/20 rounded-xl">
                <Layers size={28} className="text-yellow-400" />
              </div>
              <div>
                <h2 className="text-xl font-bold">الهيرو سلايدر الرئيسي للباقات</h2>
                <p className="text-gray-400 text-sm mt-1">يظهر في أعلى صفحة "العروض والباقات".</p>
              </div>
            </div>
            <Link
              href="/admin/packages/hero"
              className="px-5 py-2.5 bg-white text-black font-semibold rounded-lg hover:bg-gray-100 transition flex items-center gap-2 text-sm"
            >
              <Settings2 size={16} /> إدارة السلايدر
            </Link>
          </div>
        </div>

        {/* Packages Table */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden border dark:border-gray-700">
          {packages.length === 0 ? (
            <div className="text-center py-20">
              <Package size={48} className="mx-auto text-gray-300 mb-4" />
              <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-300">لا توجد باقات</h3>
              <p className="text-gray-400 text-sm mb-6">ابدأ بإنشاء باقتك الأولى</p>
              <Link href="/admin/packages/new" className="px-4 py-2 bg-yellow-500 text-black rounded-lg text-sm font-bold">
                إضافة باقة
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 dark:bg-gray-900/50">
                  <tr>
                    <th className="text-right py-4 px-6 font-semibold text-gray-600 dark:text-gray-300">الباقة</th>
                    <th className="text-center py-4 px-6 font-semibold text-gray-600 dark:text-gray-300">التغيرات</th>
                    <th className="text-center py-4 px-6 font-semibold text-gray-600 dark:text-gray-300">السعر من</th>
                    <th className="text-center py-4 px-6 font-semibold text-gray-600 dark:text-gray-300">إجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y dark:divide-gray-700">
                  {packages.map((pkg) => {
                    const minPrice = pkg.variants?.length > 0
                      ? Math.min(...pkg.variants.map((v: any) => v.price))
                      : 0;

                    return (
                      <tr key={pkg.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors duration-200">
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-gray-700 overflow-hidden flex-shrink-0 border dark:border-gray-600 shadow-sm">
                              {pkg.images?.[0] ? (
                                <img src={pkg.images[0]} className="w-full h-full object-cover" alt={pkg.name} />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-300">
                                  <Package size={20} />
                                </div>
                              )}
                            </div>
                            <div>
                              <span className="font-semibold text-gray-900 dark:text-white block">{pkg.name}</span>
                              {pkg.category?.name && (
                                <span className="text-xs text-gray-400">{pkg.category.name}</span>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="text-center py-4 px-6 text-gray-500 dark:text-gray-400 text-xs">
                          {pkg.variants?.length || 0} خيار
                        </td>
                        <td className="text-center py-4 px-6 text-gray-900 dark:text-white font-bold">
                          {minPrice.toLocaleString()} ج.م
                        </td>
                        <td className="text-center py-4 px-6">
                          <div className="flex items-center justify-center gap-1">
                            <Link
                              href={`/admin/packages/edit/${pkg.id}`}
                              className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                              title="تعديل"
                            >
                              <Edit size={18} />
                            </Link>
                            <button
                              onClick={() => deletePackage(pkg.id)}
                              className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                              title="حذف"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}