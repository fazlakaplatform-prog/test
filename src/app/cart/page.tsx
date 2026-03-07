'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Trash2, Plus, Minus, ShoppingBag, Loader2, Package } from 'lucide-react';
import toast from 'react-hot-toast';

export default function CartPage() {
  const router = useRouter();
  const [cart, setCart] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchCart = async () => {
    try {
      const response = await fetch('/api/cart');
      const data = await response.json();
      setCart(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateQuantity = async (itemId: string, quantity: number) => {
    if (quantity < 1) return;
    try {
      await fetch(`/api/cart/items/${itemId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity }),
      });
      fetchCart();
    } catch (error) {
      toast.error('حدث خطأ');
    }
  };

  const removeItem = async (itemId: string) => {
    try {
      await fetch(`/api/cart/items/${itemId}`, { method: 'DELETE' });
      toast.success('تم الحذف من السلة');
      fetchCart();
    } catch (error) {
      toast.error('حدث خطأ');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-yellow-500" size={40} />
      </div>
    );
  }

  const items = cart?.items || [];

  // حساب المجاميع
  const totalEGP = items.reduce(
    (sum: number, item: any) => sum + (item.priceEGP || 0) * item.quantity,
    0
  );

  const totalUSD = items.reduce(
    (sum: number, item: any) => sum + (item.priceUSD || 0) * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          سلة التسوق
        </h1>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingBag size={64} className="mx-auto text-gray-400 mb-4" />
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
              السلة فارغة
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              لم تقم بإضافة أي منتجات بعد
            </p>
            <Link
              href="/products"
              className="inline-block px-6 py-3 bg-yellow-500 text-gray-900 rounded-xl font-semibold hover:bg-yellow-600 transition-colors"
            >
              تصفح المنتجات
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item: any) => {
                const isPackage = !!item.packageId;
                
                return (
                  <div
                    key={item.id}
                    className="bg-white dark:bg-gray-800 rounded-2xl p-6 flex gap-6"
                  >
                    <div className="relative w-28 h-28 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                           {isPackage ? <Package size={32} className="text-gray-400"/> : <ShoppingBag size={32} className="text-gray-400"/>}
                        </div>
                      )}
                      {isPackage && (
                         <div className="absolute top-1 left-1 bg-blue-500 text-white text-[10px] px-1.5 py-0.5 rounded">
                           باقة
                         </div>
                      )}
                    </div>
                    
                    <div className="flex-1">
                      <Link
                        href={isPackage ? `/packages/${item.packageId}` : `/products/${item.productId}`}
                        className="text-lg font-semibold text-gray-900 dark:text-white hover:text-yellow-600"
                      >
                        {item.name}
                      </Link>
                      
                      {/* تفاصيل المتغير */}
                      <p className="text-sm text-gray-500 mt-1">
                        {isPackage ? item.packageVariant?.name : item.variant?.name}
                      </p>

                      {/* السعر */}
                      <div className="mt-2">
                        <span className="text-yellow-600 font-bold">
                          {(item.priceEGP || 0).toLocaleString()} ج.م
                        </span>
                        {item.priceUSD && (
                          <span className="text-gray-500 text-sm mr-2">
                            (${(item.priceUSD || 0).toFixed(2)} USD)
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-lg">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="w-12 text-center font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-red-500 hover:text-red-600 p-2"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Summary */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 h-fit sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                ملخص الطلب
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>عدد المنتجات</span>
                  <span>{items.length}</span>
                </div>
                <hr className="border-gray-200 dark:border-gray-700" />
                
                {/* المجموع بالجنيه */}
                <div className="flex justify-between text-xl font-bold text-gray-900 dark:text-white">
                  <span>المجموع</span>
                  <span>{totalEGP.toLocaleString()} ج.م</span>
                </div>
                
                {/* المجموع بالدولار */}
                {totalUSD > 0 && (
                  <div className="flex justify-between text-green-600 font-medium">
                    <span>يساوي تقريباً</span>
                    <span>${totalUSD.toFixed(2)} USD</span>
                  </div>
                )}
              </div>

              <button
                onClick={() => router.push('/checkout')}
                className="w-full py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-900 rounded-xl font-semibold hover:from-yellow-600 hover:to-yellow-700 transition-all"
              >
                إتمام الشراء
              </button>

              <Link
                href="/products"
                className="block text-center mt-4 text-yellow-600 hover:underline"
              >
                متابعة التسوق
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}