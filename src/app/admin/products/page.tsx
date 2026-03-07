'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, Edit, Trash2, Package, Loader2, Settings2, Layers, Image as ImageIcon } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products');
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'حدث خطأ');
      }

      if (Array.isArray(data)) {
        setProducts(data);
      } else {
        setProducts([]);
      }
    } catch (error: any) {
      toast.error(error.message || 'حدث خطأ أثناء جلب المنتجات');
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteProduct = async (id: string) => {
    if (!confirm('هل أنت متأكد من حذف هذا المنتج؟')) return;

    try {
      const response = await fetch(`/api/products/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        toast.success('تم حذف المنتج');
        fetchProducts();
      } else {
        throw new Error('فشل الحذف');
      }
    } catch (error) {
      toast.error('حدث خطأ أثناء الحذف');
    }
  };

  const getMinPrice = (product: any) => {
    if (!product.variants || product.variants.length === 0) return 0;
    const prices = product.variants.map((v: any) => v.price);
    return Math.min(...prices);
  };

  const getTotalStock = (product: any) => {
    if (!product.variants || product.variants.length === 0) return 0;
    return product.variants.reduce((sum: number, v: any) => sum + (v.stock || 0), 0);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <Loader2 className="animate-spin text-yellow-500" size={50} />
      </div>
    );
  }

  return (
    <div className="p-6 md:p-10 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* === Header Section === */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">إدارة المنتجات</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">
              إجمالي {products.length} منتج في المتجر
            </p>
          </div>
          <Link
            href="/admin/products/new"
            className="flex items-center gap-2 px-6 py-3 bg-yellow-500 text-black rounded-xl font-bold hover:bg-yellow-400 transition-all shadow-lg shadow-yellow-500/20"
          >
            <Plus size={20} /> إضافة منتج جديد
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
                <h2 className="text-xl font-bold">الهيرو سلايدر الرئيسي للمنتجات</h2>
                <p className="text-gray-400 text-sm mt-1">
                  تحكم في السلايدر الذي يظهر في أعلى صفحة "المنتجات" الرئيسية
                </p>
              </div>
            </div>
            <Link
              href="/admin/products/hero"
              className="px-5 py-2.5 bg-white text-black font-semibold rounded-lg hover:bg-gray-100 transition flex items-center gap-2 text-sm"
            >
              <Settings2 size={16} /> إدارة السلايدر
            </Link>
          </div>
        </div>

        {/* === Products Table === */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden border dark:border-gray-700">
          <div className="p-4 border-b dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
             <h3 className="font-bold text-gray-700 dark:text-white">قائمة المنتجات</h3>
          </div>

          {products.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="text-gray-300 dark:text-gray-500" size={32} />
              </div>
              <h3 className="text-lg font-semibold text-gray-700 dark:text-white mb-1">لا توجد منتجات</h3>
              <p className="text-gray-400 text-sm mb-6">ابدأ بإضافة منتجاتك الأولى</p>
              <Link href="/admin/products/new" className="px-4 py-2 bg-yellow-500 text-black rounded-lg text-sm font-bold">
                إضافة منتج
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 dark:bg-gray-900/50">
                  <tr>
                    <th className="text-right py-4 px-6 font-semibold text-gray-600 dark:text-gray-300">المنتج</th>
                    <th className="text-center py-4 px-6 font-semibold text-gray-600 dark:text-gray-300">الفئة</th>
                    <th className="text-center py-4 px-6 font-semibold text-gray-600 dark:text-gray-300">السعر (من)</th>
                    <th className="text-center py-4 px-6 font-semibold text-gray-600 dark:text-gray-300">المخزون</th>
                    <th className="text-center py-4 px-6 font-semibold text-gray-600 dark:text-gray-300">الحالة</th>
                    <th className="text-center py-4 px-6 font-semibold text-gray-600 dark:text-gray-300">إجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y dark:divide-gray-700">
                  {products.map((product: any) => (
                    <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors duration-200">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-gray-700 overflow-hidden flex-shrink-0 border dark:border-gray-600 shadow-sm">
                            {product.images?.[0] ? (
                              <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-gray-300">
                                <ImageIcon size={20} />
                              </div>
                            )}
                          </div>
                          <div>
                            <span className="font-semibold text-gray-900 dark:text-white block">{product.name}</span>
                            <div className="flex items-center gap-2 mt-1">
                               {product.featured && (
                                 <span className="text-[10px] bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full font-medium">
                                   مميز
                                 </span>
                               )}
                               {product.heroSlides?.length > 0 && (
                                 <span className="text-[10px] bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-medium">
                                   سلايدر
                                 </span>
                               )}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="text-center py-4 px-6 text-gray-500 dark:text-gray-400 text-xs">
                        {product.category?.name || '-'}
                      </td>
                      <td className="text-center py-4 px-6 text-gray-900 dark:text-white font-bold">
                        {getMinPrice(product).toLocaleString()} ج.م
                      </td>
                      <td className="text-center py-4 px-6">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            getTotalStock(product) > 10
                              ? 'bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                              : getTotalStock(product) > 0
                              ? 'bg-yellow-50 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                              : 'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                          }`}
                        >
                          {getTotalStock(product)}
                        </span>
                      </td>
                      <td className="text-center py-4 px-6">
                         <span className="text-gray-500 text-xs">{product.variants?.length || 0} متغير</span>
                      </td>
                      <td className="text-center py-4 px-6">
                        <div className="flex items-center justify-center gap-1">
                          <Link
                            href={`/admin/products/edit/${product.id}`}
                            className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                            title="تعديل"
                          >
                            <Edit size={18} />
                          </Link>
                          <button
                            onClick={() => deleteProduct(product.id)}
                            className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                            title="حذف"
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