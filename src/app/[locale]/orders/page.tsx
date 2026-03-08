'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { ShoppingBag, Package, Loader2 } from 'lucide-react';
import { useI18n } from '@/i18n/client'; // تم تغيير الاستيراد لاستخدام useI18n

export default function OrdersPage() {
  const router = useRouter();
  const { status } = useSession();
  
  // Fix: Use useI18n with a wrapper to handle scoping and required arguments
  // استخدام 'as any' لتجاوز فحص TypeScript الصارم لمفاتيح الترجمة
  const originalT = useI18n();
  const t = (key: string) => originalT(`orders_page.${key}` as any, { count: 1 });

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <Loader2 className="animate-spin text-yellow-500" size={40} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          {t('title')}
        </h1>

        <div className="bg-white dark:bg-gray-800 rounded-2xl p-12 text-center shadow-sm">
          <div className="w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
            <Package className="text-gray-400" size={40} />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            {t('empty_title')}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            {t('empty_desc')}
          </p>
          <a
            href="/products"
            className="inline-flex items-center gap-2 px-6 py-3 bg-yellow-500 text-gray-900 rounded-xl font-semibold hover:bg-yellow-600 transition-colors"
          >
            <ShoppingBag size={20} />
            {t('browse_btn')}
          </a>
        </div>
      </div>
    </div>
  );
}