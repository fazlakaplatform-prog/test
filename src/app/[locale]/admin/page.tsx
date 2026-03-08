'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { 
  Package, Users, ShoppingBag, DollarSign, Loader2, Tag, Star, 
  TrendingUp, Layers, AlertTriangle, Clock, Sparkles, ArrowLeft,
  Home, Settings, Image as ImageIcon, Layout, Wand2
} from 'lucide-react';
import Link from 'next/link';

// واجهة للبيانات
interface LowStockItem {
  id: string;
  name: string;
  stock: number;
  product: { name: string; images: string[] };
}

interface RecentProduct {
  id: string;
  name: string;
  images: string[];
  createdAt: string;
  category?: { name: string };
}

interface Stats {
  products: number;
  packages: number;
  users: number;
  categories: number;
  stockValue: number;
  featured: number;
  lowStock: LowStockItem[];
  recentProducts: RecentProduct[];
}

export default function AdminDashboard() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  // التحقق من الصلاحيات
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (session && (session.user as any)?.role !== 'ADMIN') {
      router.push('/');
    }
  }, [session, status, router]);

  // جلب البيانات
  useEffect(() => {
    if (session) {
      fetch('/api/admin/stats')
        .then((res) => res.json())
        .then((data) => {
          if (!data.error) setStats(data);
        })
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [session]);

  if (status === 'loading' || !session || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
        <div className="text-center">
          <Loader2 className="animate-spin text-yellow-500 mx-auto mb-4" size={50} />
          <p className="text-gray-500 dark:text-gray-400 animate-pulse">جاري تحميل لوحة التحكم...</p>
        </div>
      </div>
    );
  }

  // تعريف بطاقات الإحصائيات
  const statCards = [
    { title: 'المنتجات', value: stats?.products || 0, icon: Package, color: 'from-blue-600 to-blue-400', href: '/admin/products' },
    { title: 'الباقات', value: stats?.packages || 0, icon: Layers, color: 'from-indigo-600 to-purple-500', href: '/admin/packages' },
    { title: 'المستخدمين', value: stats?.users || 0, icon: Users, color: 'from-purple-600 to-pink-500', href: '/admin/users' },
    { title: 'الفئات', value: stats?.categories || 0, icon: Tag, color: 'from-green-600 to-emerald-400', href: '/admin/categories' },
  ];

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white relative overflow-hidden transition-colors duration-300">
      {/* خلفية زخرفية */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-b from-yellow-500/5 to-transparent dark:from-yellow-500/5 rounded-full blur-3xl opacity-50 dark:opacity-100"></div>
        <div className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-t from-blue-500/5 to-transparent dark:from-blue-500/5 rounded-full blur-3xl opacity-50 dark:opacity-100"></div>
      </div>

      <div className="container mx-auto px-4 py-10 relative z-10">
        {/* === الترحيب === */}
        <div className="mb-12 animate-fade-in-down">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-2">
            مرحباً، <span className="text-yellow-500">{session.user?.name?.split(' ')[0] || 'مدير'}</span> 👋
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg">إليك نظرة عامة على أداء متجرك اليوم.</p>
        </div>

        {/* === بطاقة التحكم في الصفحة الرئيسية === */}
        <Link 
          href="/admin/home"
          className="block mb-10 group"
        >
          <div className="relative bg-white dark:bg-gradient-to-r dark:from-gray-800 dark:via-gray-800/90 dark:to-yellow-900/30 border border-gray-200 dark:border-yellow-500/30 rounded-3xl p-6 md:p-8 overflow-hidden hover:border-yellow-400 dark:hover:border-yellow-500/60 transition-all duration-500 shadow-sm dark:shadow-xl dark:hover:shadow-yellow-500/20">
            {/* أنماط زخرفية */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-yellow-500/5 dark:bg-yellow-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <div className="p-4 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-2xl shadow-lg shadow-yellow-500/20 group-hover:scale-110 transition-transform duration-300">
                  <Home className="text-white dark:text-gray-900" size={32} />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-1 group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-colors">
                    إدارة الصفحة الرئيسية
                  </h2>
                  <p className="text-gray-500 dark:text-gray-400">تحكم في البانر، الأقسام، المنتجات المميزة، وتصميم واجهة المتجر</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700/50 rounded-xl text-sm text-gray-600 dark:text-gray-300">
                  <Wand2 size={16} className="text-yellow-500" />
                  <span>تخصيص كامل</span>
                </div>
                <div className="flex items-center gap-2 px-6 py-3 bg-yellow-500 hover:bg-yellow-400 text-white dark:text-gray-900 font-bold rounded-xl transition-colors group-hover:shadow-lg group-hover:shadow-yellow-500/30">
                  <span>فتح المحرر</span>
                  <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                </div>
              </div>
            </div>

            {/* أيقونات صغيرة للدلالة على الميزات */}
            <div className="relative z-10 mt-6 pt-6 border-t border-gray-200 dark:border-gray-700/50 flex flex-wrap gap-3">
              {[
                { icon: ImageIcon, label: 'البانر الرئيسي' },
                { icon: Layout, label: 'ترتيب الأقسام' },
                { icon: Star, label: 'المنتجات المميزة' },
                { icon: Settings, label: 'إعدادات العرض' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 dark:bg-gray-700/30 rounded-lg text-xs text-gray-600 dark:text-gray-400">
                  <item.icon size={14} className="text-yellow-500" />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </Link>

        {/* === بطاقات الإحصائيات الرئيسية === */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {statCards.map((stat, i) => (
            <Link
              key={i}
              href={stat.href}
              className="group relative bg-white dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-3xl p-6 overflow-hidden hover:border-yellow-500 dark:hover:border-yellow-500/50 transition-all duration-500 shadow-sm dark:shadow-lg dark:hover:shadow-yellow-500/10"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${stat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              <div className="flex justify-between items-start mb-6">
                <div className={`p-3 rounded-2xl bg-gradient-to-br ${stat.color} shadow-lg`}>
                  <stat.icon className="text-white" size={24} />
                </div>
                <TrendingUp className="text-green-500 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300" size={20} />
              </div>

              <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">{stat.title}</h3>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
            </Link>
          ))}
        </div>

        {/* === قسم الإحصائيات المالية والمميزة === */}
        <div className="grid lg:grid-cols-3 gap-6 mb-10">
          {/* بطاقة قيمة المخزون */}
          <div className="bg-white dark:bg-gradient-to-br dark:from-gray-800 dark:to-gray-900 border border-gray-200 dark:border-gray-700 rounded-3xl p-6 flex flex-col justify-between shadow-sm dark:shadow-xl">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-500 dark:text-gray-400 text-sm">إجمالي قيمة المخزون</span>
                <DollarSign className="text-yellow-500" size={20} />
              </div>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-1">
                {(stats?.stockValue || 0).toLocaleString()}
                <span className="text-lg font-normal text-gray-500 dark:text-gray-400 mr-1">ج.م</span>
              </h2>
            </div>
            <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700 flex justify-between items-center">
              <span className="text-gray-400 dark:text-gray-500 text-xs">التحديث الأخير: الآن</span>
              <Link href="/admin/products" className="text-yellow-600 dark:text-yellow-500 text-xs font-bold hover:underline">عرض المخزون</Link>
            </div>
          </div>

          {/* بطاقة المميزة (ذهبية) */}
          <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-3xl p-6 text-white dark:text-gray-900 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 dark:bg-white/20 rounded-full -mr-10 -mt-10 blur-xl"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <span className="font-bold text-white/80 dark:text-black/70">منتجات مميزة</span>
                <Star className="text-white fill-white dark:fill-gray-900 dark:text-gray-900" size={24} />
              </div>
              <h2 className="text-5xl font-extrabold mb-2">{stats?.featured || 0}</h2>
              <p className="text-white/70 dark:text-black/60 text-sm">معروضة في الصفحة الرئيسية</p>
              <Link href="/admin/products?featured=true" className="mt-4 inline-block px-4 py-2 bg-white/20 dark:bg-white/30 rounded-xl text-sm font-bold hover:bg-white/30 dark:hover:bg-white/50 transition-colors text-white dark:text-gray-900">
                إدارة المميزة
              </Link>
            </div>
          </div>

          {/* الإجراءات السريعة */}
          <div className="bg-white dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-3xl p-6 shadow-sm dark:shadow-xl">
            <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-4">إجراءات سريعة</h3>
            <div className="space-y-3">
              <Link href="/admin/home" className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50 hover:bg-yellow-50 dark:hover:bg-yellow-500/10 hover:text-yellow-700 dark:hover:text-yellow-400 transition-colors">
                <div className="p-2 bg-yellow-100 dark:bg-yellow-500/20 rounded-lg"><Home size={18} className="text-yellow-600 dark:text-yellow-400" /></div>
                <span className="font-medium text-gray-700 dark:text-gray-300">تعديل الصفحة الرئيسية</span>
                <ArrowLeft size={16} className="mr-auto opacity-50 text-gray-400" />
              </Link>
              <Link href="/admin/products/new" className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50 hover:bg-blue-50 dark:hover:bg-blue-500/10 hover:text-blue-700 dark:hover:text-blue-400 transition-colors">
                <div className="p-2 bg-blue-100 dark:bg-blue-500/20 rounded-lg"><Package size={18} className="text-blue-600 dark:text-blue-400" /></div>
                <span className="font-medium text-gray-700 dark:text-gray-300">إضافة منتج جديد</span>
                <ArrowLeft size={16} className="mr-auto opacity-50 text-gray-400" />
              </Link>
              <Link href="/admin/packages/new" className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 hover:text-indigo-700 dark:hover:text-indigo-400 transition-colors">
                <div className="p-2 bg-indigo-100 dark:bg-indigo-500/20 rounded-lg"><Layers size={18} className="text-indigo-600 dark:text-indigo-400" /></div>
                <span className="font-medium text-gray-700 dark:text-gray-300">إنشاء باقة عرض</span>
                <ArrowLeft size={16} className="mr-auto opacity-50 text-gray-400" />
              </Link>
            </div>
          </div>
        </div>

        {/* === قسم التنبيهات وآخر الأخبار === */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* تنبيهات المخزون */}
          <div className="bg-white dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-3xl p-6 shadow-sm dark:shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <AlertTriangle className="text-red-500" size={24} />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">تنبيهات المخزون</h3>
            </div>

            {stats?.lowStock && stats.lowStock.length > 0 ? (
              <div className="space-y-3">
                {stats.lowStock.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-500/5 border border-red-200 dark:border-red-500/10 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gray-200 dark:bg-gray-700 overflow-hidden">
                        {item.product.images?.[0] && <img src={item.product.images[0]} className="w-full h-full object-cover" alt="" />}
                      </div>
                      <div>
                        <p className="font-medium text-gray-800 dark:text-white text-sm">{item.product.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{item.name}</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-200 dark:bg-red-500/20 text-red-700 dark:text-red-400 animate-pulse">
                      {item.stock} قطع فقط
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 text-gray-400 dark:text-gray-500">
                <Sparkles className="mx-auto mb-2 text-green-500" size={24} />
                <p>لا توجد عناصر ذات مخزون منخفض</p>
              </div>
            )}
          </div>

          {/* آخر المنتجات */}
          <div className="bg-white dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-3xl p-6 shadow-sm dark:shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <Clock className="text-blue-500" size={24} />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">آخر المنتجات المضافة</h3>
            </div>

            <div className="space-y-3">
              {stats?.recentProducts && stats.recentProducts.length > 0 ? (
                stats.recentProducts.map((prod) => (
                  <Link href={`/admin/products/edit/${prod.id}`} key={prod.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/30 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700/60 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gray-200 dark:bg-gray-600 overflow-hidden">
                        {prod.images?.[0] && <img src={prod.images[0]} className="w-full h-full object-cover" alt="" />}
                      </div>
                      <div>
                        <p className="font-medium text-gray-800 dark:text-white text-sm">{prod.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{prod.category?.name || 'غير مصنف'}</p>
                      </div>
                    </div>
                    <span className="text-xs text-gray-400 dark:text-gray-500">
                      {new Date(prod.createdAt).toLocaleDateString('ar-EG')}
                    </span>
                  </Link>
                ))
              ) : (
                <div className="text-center py-10 text-gray-400 dark:text-gray-500">لا توجد منتجات بعد</div>
              )}
            </div>
          </div>
        </div>

      </div>

      {/* CSS للأنيميشن */}
      <style jsx global>{`
        @keyframes fade-in-down {
          0% { opacity: 0; transform: translateY(-10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-down {
          animation: fade-in-down 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
}