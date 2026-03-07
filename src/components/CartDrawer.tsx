'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { X, Plus, Minus, Trash2, ShoppingBag, Loader2, Package } from 'lucide-react';
import toast from 'react-hot-toast';

export default function CartDrawer({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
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
    if (isOpen) {
      setLoading(true);
      fetchCart();
    }
  }, [isOpen]);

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

  // =========================================
  // تم إصلاح الخطأ هنا بتحديد أنواع المتغيرات
  // =========================================
  const totalEGP = cart?.items?.reduce(
    (sum: number, item: any) => sum + (item.priceEGP || 0) * item.quantity,
    0
  ) || 0;
  
  const totalUSD = cart?.items?.reduce(
    (sum: number, item: any) => sum + (item.priceUSD || 0) * item.quantity,
    0
  ) || 0;

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-50"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed top-0 left-0 h-full w-full max-w-md bg-white dark:bg-gray-900 z-50 shadow-2xl animate-fadeIn">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-800">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <ShoppingBag size={24} />
            سلة التسوق
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex flex-col h-[calc(100vh-180px)]">
          {loading ? (
            <div className="flex-1 flex items-center justify-center">
              <Loader2 className="w-8 h-8 animate-spin text-yellow-500" />
            </div>
          ) : !cart?.items?.length ? (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-500">
              <ShoppingBag size={64} className="mb-4 opacity-50" />
              <p>السلة فارغة</p>
              <Link
                href="/products"
                onClick={onClose}
                className="mt-4 text-yellow-600 hover:underline"
              >
                تصفح المنتجات
              </Link>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.items.map((item: any) => {
                 const isPackage = !!item.packageId;
                 
                 return (
                  <div
                    key={item.id}
                    className="flex gap-4 bg-gray-50 dark:bg-gray-800 rounded-xl p-4"
                  >
                    <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-gray-200 flex-shrink-0">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.name || 'Product Image'}
                          fill
                          className="object-cover"
                        />
                      ) : (
                         <div className="w-full h-full flex items-center justify-center">
                            {isPackage ? <Package size={24} className="text-gray-400"/> : <ShoppingBag size={24} className="text-gray-400"/>}
                         </div>
                      )}
                      {isPackage && (
                        <div className="absolute top-0 left-0 bg-blue-500 text-white text-[8px] px-1 rounded-br">
                          باقة
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 dark:text-white text-sm line-clamp-1">
                        {item.name}
                      </h3>
                      
                      {/* السعر */}
                      <div className="mt-1">
                        <span className="text-yellow-600 font-bold text-sm">
                          {(item.priceEGP || 0).toLocaleString()} ج.م
                        </span>
                        {item.priceUSD && (
                          <span className="text-gray-500 text-xs block">
                            (${(item.priceUSD).toFixed(2)} USD)
                          </span>
                        )}
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-7 h-7 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-600"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="font-semibold text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-7 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-600"
                        >
                          <Plus size={14} />
                        </button>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="mr-auto text-red-500 hover:text-red-600"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart?.items?.length > 0 && (
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
            <div className="flex justify-between mb-1">
              <span className="text-gray-600 dark:text-gray-400">المجموع:</span>
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                {totalEGP.toLocaleString()} ج.م
              </span>
            </div>
            {totalUSD > 0 && (
              <div className="flex justify-between mb-4 text-sm text-green-600">
                <span>يساوي:</span>
                <span>${totalUSD.toFixed(2)} USD</span>
              </div>
            )}
            <Link
              href="/checkout"
              onClick={onClose}
              className="block w-full py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-900 text-center rounded-xl font-semibold hover:from-yellow-600 hover:to-yellow-700 transition-all"
            >
              إتمام الشراء
            </Link>
          </div>
        )}
      </div>
    </>
  );
}