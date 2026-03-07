'use client';

import Image from 'next/image';
import Link from 'next/link';

interface PackageCardProps {
  pkg: any;
}

export default function PackageCard({ pkg }: PackageCardProps) {
  const minPrice = pkg.variants?.length > 0
    ? Math.min(...pkg.variants.map((v: any) => v.price))
    : 0;

  return (
    <Link href={`/packages/${pkg.id}`}>
      <div className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all">
        <div className="relative h-64">
          {pkg.images?.[0] ? (
            <Image
              src={pkg.images[0]}
              alt={pkg.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
              <span className="text-gray-400">No Image</span>
            </div>
          )}
          {pkg.featured && (
            <span className="absolute top-3 right-3 bg-yellow-500 text-gray-900 text-xs font-bold px-3 py-1 rounded-full">
              مميز
            </span>
          )}
        </div>
        <div className="p-5">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 truncate">
            {pkg.name}
          </h3>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xl font-bold text-yellow-600">
                {minPrice.toLocaleString()} ج.م
              </span>
            </div>
            {pkg.variants?.length > 1 && (
              <span className="text-xs text-gray-500 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                {pkg.variants.length} خيارات
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}