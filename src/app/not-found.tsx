'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Home, Package, Sparkles } from 'lucide-react';

export default function NotFound() {
  return (
    // دعم الوضع الفاتح والداكن مع انتقال ناعم للألوان
    <div className="relative min-h-screen bg-gray-100 dark:bg-gray-950 text-gray-900 dark:text-white flex items-center justify-center overflow-hidden transition-colors duration-500">
        
        {/* خلفية شبكية (Grid) تتناسب مع الوضعين */}
        <div 
            className="absolute inset-0 z-0 opacity-30 dark:opacity-10 transition-opacity duration-500"
            style={{
                backgroundImage: `
                    linear-gradient(rgba(0, 0, 0, 0.05) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(0, 0, 0, 0.05) 1px, transparent 1px)
                `,
                backgroundSize: '40px 40px'
            }}
        />

        {/* توهج خلفي يتكيف مع الوضع (ذهبي في الدارك، رمادي خفيف في اللايت) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-200/30 dark:bg-yellow-500/10 rounded-full blur-3xl animate-pulse" />

        <div className="relative z-10 flex flex-col items-center px-4 text-center">
            
            {/* حاوية 404 والشعار */}
            <div className="relative flex items-center justify-center mb-8">
                
                {/* رقم 4 على اليسار */}
                <h1 
                    className="text-[120px] md:text-[180px] font-black text-gray-200 dark:text-gray-800 select-none transition-colors duration-500"
                    style={{ transform: 'translateX(20px)' }}
                >
                    4
                </h1>

                {/* الشعار في المنتصف */}
                <div className="relative z-10 w-40 h-40 md:w-56 md:h-56 flex items-center justify-center">
                    {/* ظل خفيف خلف الشعار لزيادة الوضوح */}
                    <div className="absolute inset-0 bg-yellow-100 dark:bg-yellow-500/20 rounded-full blur-2xl opacity-50 dark:opacity-100"></div>
                    <Image 
                        src="/Altayeb Logo-10.png" 
                        alt="الطيب للأثاث المكتبي" 
                        fill
                        className="object-contain drop-shadow-xl dark:drop-shadow-[0_0_25px_rgba(234,179,8,0.3)]"
                        priority
                    />
                </div>

                {/* رقم 4 على اليمين */}
                <h1 
                    className="text-[120px] md:text-[180px] font-black text-gray-200 dark:text-gray-800 select-none transition-colors duration-500"
                    style={{ transform: 'translateX(-20px)' }}
                >
                    4
                </h1>
            </div>

            {/* المحتوى النصي */}
            <div className="max-w-md space-y-6 mb-12">
                <div className="flex items-center justify-center gap-2 text-yellow-600 dark:text-yellow-500">
                    <Sparkles size={20} />
                    <span className="text-sm font-bold uppercase tracking-widest">صفحة غير موجودة</span>
                    <Sparkles size={20} />
                </div>
                
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white leading-tight">
                    عذراً، هذا الركن <span className="text-yellow-600 dark:text-yellow-500">غير مؤثث!</span>
                </h2>
                
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    يبدو أنك وصلت إلى مساحة فارغة. المتجر مليء بالتحف المكتبية، دعنا نأخذك إلى حيث يوجد الأناقة والجودة.
                </p>
            </div>

            {/* الأزرار */}
            <div className="flex flex-col sm:flex-row gap-4">
                <Link
                    href="/"
                    className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-yellow-500 text-black font-bold rounded-xl overflow-hidden shadow-lg dark:shadow-yellow-500/20 transition-all duration-300 hover:scale-105"
                >
                    <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></span>
                    <Home size={22} />
                    <span>العودة للرئيسية</span>
                </Link>

                <Link
                    href="/packages"
                    className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-white font-bold rounded-xl hover:border-yellow-500 hover:text-yellow-600 dark:hover:text-yellow-500 transition-all duration-300 shadow-sm"
                >
                    <Package size={22} />
                    <span>تصفح الباقات</span>
                </Link>
            </div>
        </div>
    </div>
  );
}