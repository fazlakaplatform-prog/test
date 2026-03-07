'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { ShoppingBag, Package, Loader2 } from 'lucide-react';

export default function OrdersPage() {
  const router = useRouter();
  const { status } = useSession();

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-yellow-500" size={40} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          طلباتي
        </h1>

        <div className="bg-white dark:bg-gray-800 rounded-2xl p-12 text-center shadow-sm">
          <div className="w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
            <Package className="text-gray-400" size={40} />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            لا توجد طلبات سابقة
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            لم تقم بأي طلبات بعد. ابدأ التسوق الآن!
          </p>
          <a
            href="/products"
            className="inline-flex items-center gap-2 px-6 py-3 bg-yellow-500 text-gray-900 rounded-xl font-semibold hover:bg-yellow-600 transition-colors"
          >
            <ShoppingBag size={20} />
            تصفح المنتجات
          </a>
        </div>
      </div>
    </div>
  );
}