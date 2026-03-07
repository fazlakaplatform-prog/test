'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { useTheme } from 'next-themes';
import {
  Menu, X, Sun, Moon, User, LogOut, ShoppingBag, Home, Package,
  Phone, Info, Settings, Layers, LayoutGrid, ChevronDown
} from 'lucide-react';
import CartDrawer from './CartDrawer';

export default function Navbar() {
  const { data: session, status } = useSession();
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (session) {
      fetch('/api/cart')
        .then((res) => res.json())
        .then((data) => setCartCount(data.items?.length || 0));
    } else {
      setCartCount(0);
    }
  }, [session]);

  const navLinks = [
    { href: '/', label: 'الرئيسية', icon: Home },
    { href: '/categories', label: 'الفئات', icon: LayoutGrid },
    { href: '/products', label: 'المنتجات', icon: Package },
    { href: '/packages', label: 'الباقات', icon: Layers },
    { href: '/about', label: 'من نحن', icon: Info },
    { href: '/contact', label: 'تواصل معنا', icon: Phone },
  ];

  const isActiveLink = (href: string) => {
    if (href === '/') return pathname === href;
    return pathname.startsWith(href);
  };

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-white dark:bg-slate-950 shadow-sm border-b border-slate-100 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo Section */}
            <Link href="/" className="flex items-center gap-3 group shrink-0">
              <div className="relative w-[140px] h-12">
                <Image 
                  src="/Altayeb Logo-10.webp" 
                  alt="الطيب للأثاث" 
                  fill
                  className="object-contain group-hover:scale-105 transition-transform duration-300"
                  priority
                />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = isActiveLink(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20 dark:text-yellow-400'
                        : 'text-slate-600 dark:text-slate-300 hover:text-yellow-600 dark:hover:text-yellow-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <link.icon size={18} strokeWidth={2.5} />
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-yellow-500 rounded-full" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Actions Section */}
            <div className="flex items-center gap-3">
              {/* Theme Toggle */}
              {mounted && (
                <button 
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} 
                  className="p-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors shadow-sm"
                >
                  {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                </button>
              )}

              {/* Cart */}
              <button 
                onClick={() => setCartOpen(true)} 
                className="relative p-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors shadow-sm"
              >
                <ShoppingBag size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white dark:border-slate-950">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* User Menu */}
              {status === 'loading' ? (
                <div className="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-full animate-pulse" />
              ) : session ? (
                <div className="relative">
                  <button 
                    onClick={() => setShowUserMenu(!showUserMenu)} 
                    className="flex items-center gap-2 p-1.5 pr-3 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors shadow-sm"
                  >
                    {session.user?.image ? (
                      // استخدام وسم img عادي لتجنب مشاكل الـ optimization مع روابط جوجل
                      <img 
                        src={session.user.image} 
                        alt={session.user.name || ''} 
                        className="w-8 h-8 rounded-full object-cover ring-2 ring-yellow-500" 
                      />
                    ) : (
                      <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        {session.user?.name?.[0] || 'U'}
                      </div>
                    )}
                    <span className="hidden sm:block text-slate-700 dark:text-slate-200 text-sm font-medium">{session.user?.name?.split(' ')[0]}</span>
                    <ChevronDown size={16} className="text-slate-400" />
                  </button>

                  {showUserMenu && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setShowUserMenu(false)} />
                      <div className="absolute left-0 mt-2 w-64 bg-white dark:bg-slate-800 rounded-xl shadow-2xl py-2 z-50 border border-slate-100 dark:border-slate-700 overflow-hidden">
                        <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50">
                          <p className="text-sm font-bold text-slate-900 dark:text-white">{session.user?.name}</p>
                          <p className="text-xs text-slate-500">{session.user?.email}</p>
                        </div>
                        <div className="py-2">
                          <Link href="/profile" className="flex items-center gap-3 px-4 py-2.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:text-yellow-600" onClick={() => setShowUserMenu(false)}><User size={18} /><span>الملف الشخصي</span></Link>
                          <Link href="/orders" className="flex items-center gap-3 px-4 py-2.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:text-yellow-600" onClick={() => setShowUserMenu(false)}><Package size={18} /><span>طلباتي</span></Link>
                        </div>
                        {(session.user as any)?.role === 'ADMIN' && (
                          <div className="py-2 border-t border-slate-100 dark:border-slate-700">
                            <Link href="/admin" className="flex items-center gap-3 px-4 py-2.5 text-yellow-600 dark:text-yellow-500 font-semibold hover:bg-yellow-50 dark:hover:bg-yellow-900/20" onClick={() => setShowUserMenu(false)}><Settings size={18} /><span>لوحة التحكم</span></Link>
                          </div>
                        )}
                        <div className="pt-2 border-t border-slate-100 dark:border-slate-700">
                          <button onClick={() => { setShowUserMenu(false); signOut({ callbackUrl: '/' }); }} className="flex items-center gap-3 w-full px-4 py-2.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 font-semibold"><LogOut size={18} /><span>تسجيل الخروج</span></button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className="hidden sm:flex items-center gap-2">
                  <Link href="/login" className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:text-yellow-600 font-medium transition-colors">تسجيل الدخول</Link>
                  <Link href="/register" className="px-5 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-full hover:shadow-lg hover:shadow-yellow-500/30 transition-all font-semibold">إنشاء حساب</Link>
                </div>
              )}

              {/* Mobile Menu Button */}
              <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                {isOpen ? <X size={26} /> : <Menu size={26} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <div className="lg:hidden py-4 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950">
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => {
                  const isActive = isActiveLink(link.href);
                  return (
                    <Link 
                      key={link.href} 
                      href={link.href} 
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                        isActive 
                          ? 'bg-yellow-50 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400' 
                          : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`} 
                      onClick={() => setIsOpen(false)}
                    >
                      <link.icon size={20} />
                      <span>{link.label}</span>
                    </Link>
                  );
                })}
                {!session ? (
                  <div className="mt-4 grid grid-cols-2 gap-3 px-2">
                    <Link href="/login" className="text-center py-2.5 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-semibold" onClick={() => setIsOpen(false)}>دخول</Link>
                    <Link href="/register" className="text-center py-2.5 bg-yellow-500 text-black rounded-lg text-sm font-semibold" onClick={() => setIsOpen(false)}>جديد</Link>
                  </div>
                ) : (
                  <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-1">
                    {(session.user as any)?.role === 'ADMIN' && (
                      <Link href="/admin" className="flex items-center gap-3 px-4 py-3 text-yellow-600 dark:text-yellow-400 font-semibold" onClick={() => setIsOpen(false)}><Settings size={20}/><span>لوحة التحكم</span></Link>
                    )}
                    <button onClick={() => { setIsOpen(false); signOut(); }} className="flex items-center gap-3 px-4 py-3 text-red-500 font-semibold w-full text-right"><LogOut size={20}/><span>خروج</span></button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}