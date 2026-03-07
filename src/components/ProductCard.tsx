'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function ProductCard({ product }: { product: any }) {
  // التأكد من وجود المتغيرات
  const firstVariant = product.variants?.[0];
  
  // دالة تنسيق السعر
  const formatPrice = (price: number, currency: 'EGP' | 'USD') => {
    if (currency === 'EGP') return `${Number(price).toLocaleString()} ج.م`;
    return `$${Number(price).toFixed(2)}`;
  };

  return (
    <Link href={`/products/${product.id}`}>
      <div className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all h-full flex flex-col">
        <div className="relative h-64 bg-gray-100 dark:bg-gray-700">
          {product.images?.[0] ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              لا توجد صورة
            </div>
          )}
          {product.featured && (
            <span className="absolute top-3 right-3 bg-yellow-500 text-gray-900 text-xs font-bold px-2 py-1 rounded-full">
              مميز
            </span>
          )}
        </div>
        
        <div className="p-4 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-1 line-clamp-1">
              {product.name}
            </h3>
            {product.category?.name && (
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                {product.category.name}
              </p>
            )}
          </div>

          {firstVariant && (
            <div className="mt-2">
              <div className="text-lg font-bold text-yellow-600 dark:text-yellow-500">
                {formatPrice(firstVariant.price, 'EGP')}
              </div>
              {/* عرض سعر الدولار إذا كان متاحاً */}
              {firstVariant.priceUSD && (
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  ${formatPrice(firstVariant.priceUSD, 'USD')} USD
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}