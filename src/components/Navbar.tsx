'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { useTheme } from 'next-themes';
import {
  Menu, X, Sun, Moon, User, LogOut, ShoppingBag, Home, Package,
  Phone, Info, Settings, Layers, LayoutGrid, ChevronDown, Globe, Store, ChevronUp
} from 'lucide-react';
import CartDrawer from './CartDrawer';
import { useI18n, useChangeLocale, useCurrentLocale } from '@/i18n/client';

export default function Navbar() {
  const { data: session, status } = useSession();
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  
  // Fix: Wrapper to handle scoping and required arguments
  // استخدام 'as any' لتجاوز أخطاء TypeScript المتعلقة بتعريف الأنواع والتعقيد
  const originalT = useI18n();
  const t = (key: string) => originalT(key as any, { count: 1 });

  const changeLocale = useChangeLocale();
  const currentLocale = useCurrentLocale();

  const [isOpen, setIsOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [isStoreMenuOpen, setIsStoreMenuOpen] = useState(false);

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

  // تم تنظيف الاستدعاءات لإزالة الوسيط الثاني واستخدام الدالة المغلقة t
  const mainLinks = [
    { href: '/', label: t('navbar.home'), icon: Home },
    { href: '/about', label: t('navbar.about'), icon: Info },
    { href: '/contact', label: t('navbar.contact'), icon: Phone },
  ];

  const storeLinks = [
    { href: '/products', label: t('navbar.products'), icon: Package },
    { href: '/categories', label: t('navbar.categories'), icon: LayoutGrid },
    { href: '/packages', label: t('navbar.packages'), icon: Layers },
  ];

  const isActiveLink = (href: string) => {
    const pathWithoutLocale = pathname.replace(`/${currentLocale}`, '') || '/';
    if (href === '/') return pathWithoutLocale === '/';
    return pathWithoutLocale.startsWith(href);
  };

  const getLocalizedHref = (href: string) => {
    if (currentLocale === 'ar') return href;
    return `/${currentLocale}${href === '/' ? '' : href}`;
  };

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-white dark:bg-slate-950 shadow-sm border-b border-slate-100 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo */}
            <Link href={getLocalizedHref('/')} className="flex items-center gap-3 group shrink-0">
              <div className="relative w-[140px] h-12">
                <Image 
                  src="/Altayeb Logo-10.webp" 
                  alt="Al-Tayeb Furniture" 
                  fill
                  className="object-contain group-hover:scale-105 transition-transform duration-300"
                  priority
                />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {mainLinks.map((link) => {
                const isActive = isActiveLink(link.href);
                return (
                  <Link
                    key={link.href}
                    href={getLocalizedHref(link.href)}
                    className={`relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20 dark:text-yellow-400'
                        : 'text-slate-600 dark:text-slate-300 hover:text-yellow-600 dark:hover:text-yellow-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <link.icon size={18} strokeWidth={2.5} />
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="absolute bottom-0 start-1/2 -translate-x-1/2 w-1 h-1 bg-yellow-500 rounded-full" />
                    )}
                  </Link>
                );
              })}

              {/* Store Dropdown */}
              <div className="relative group">
                <button 
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-yellow-600 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all"
                >
                  <Store size={18} strokeWidth={2.5} />
                  <span>{t('navbar.store')}</span>
                  <ChevronDown size={16} className="transition-transform group-hover:rotate-180" />
                </button>
                
                {/* القائمة المنسدلة */}
                <div className="absolute top-full start-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-2 group-hover:translate-y-0">
                  <div className="py-2">
                    {storeLinks.map((link) => (
                       <Link
                       key={link.href}
                       href={getLocalizedHref(link.href)}
                       className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-600 dark:text-slate-300 hover:bg-yellow-50 dark:hover:bg-slate-700 hover:text-yellow-600"
                     >
                       <link.icon size={16} />
                       <span>{link.label}</span>
                     </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Actions Section */}
            <div className="flex items-center gap-3">
              {/* Language Switcher */}
              <button 
                onClick={() => changeLocale(currentLocale === 'ar' ? 'en' : 'ar')} 
                className="p-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors shadow-sm flex items-center gap-1"
              >
                <Globe size={20} />
                <span className="text-xs font-bold">{currentLocale === 'ar' ? 'EN' : 'ع'}</span>
              </button>

              {/* Theme Toggle */}
              {mounted && (
                <button 
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} 
                  className="hidden sm:flex p-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors shadow-sm"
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
                  <span className="absolute -top-1 -end-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white dark:border-slate-950">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* User Menu */}
              {status === 'loading' ? (
                <div className="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-full animate-pulse" />
              ) : session ? (
                <div className="relative hidden sm:block">
                  <button 
                    onClick={() => setShowUserMenu(!showUserMenu)} 
                    className="flex items-center gap-2 p-1.5 pe-3 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors shadow-sm"
                  >
                    {session.user?.image ? (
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
                    <span className="text-slate-700 dark:text-slate-200 text-sm font-medium">{session.user?.name?.split(' ')[0]}</span>
                    <ChevronDown size={16} className="text-slate-400" />
                  </button>

                  {showUserMenu && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setShowUserMenu(false)} />
                      <div className={`absolute end-0 mt-2 w-64 bg-white dark:bg-slate-800 rounded-xl shadow-2xl py-2 z-50 border border-slate-100 dark:border-slate-700 overflow-hidden`}>
                        <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50">
                          <p className="text-sm font-bold text-slate-900 dark:text-white">{session.user?.name}</p>
                          <p className="text-xs text-slate-500">{session.user?.email}</p>
                        </div>
                        <div className="py-2">
                          <Link href={getLocalizedHref('/profile')} className="flex items-center gap-3 px-4 py-2.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:text-yellow-600" onClick={() => setShowUserMenu(false)}><User size={18} /><span>{t('navbar.profile')}</span></Link>
                          <Link href={getLocalizedHref('/orders')} className="flex items-center gap-3 px-4 py-2.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:text-yellow-600" onClick={() => setShowUserMenu(false)}><Package size={18} /><span>{t('navbar.orders')}</span></Link>
                        </div>
                        {(session.user as any)?.role === 'ADMIN' && (
                          <div className="py-2 border-t border-slate-100 dark:border-slate-700">
                            <Link href={getLocalizedHref('/admin')} className="flex items-center gap-3 px-4 py-2.5 text-yellow-600 dark:text-yellow-500 font-semibold hover:bg-yellow-50 dark:hover:bg-yellow-900/20" onClick={() => setShowUserMenu(false)}><Settings size={18} /><span>{t('navbar.admin')}</span></Link>
                          </div>
                        )}
                        <div className="pt-2 border-t border-slate-100 dark:border-slate-700">
                          <button onClick={() => { setShowUserMenu(false); signOut({ callbackUrl: '/' }); }} className="flex items-center gap-3 w-full px-4 py-2.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 font-semibold"><LogOut size={18} /><span>{t('navbar.logout')}</span></button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className="hidden sm:flex items-center gap-2">
                  <Link href={getLocalizedHref('/login')} className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:text-yellow-600 font-medium transition-colors">{t('navbar.login')}</Link>
                  <Link href={getLocalizedHref('/register')} className="px-5 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-full hover:shadow-lg hover:shadow-yellow-500/30 transition-all font-semibold">{t('navbar.register')}</Link>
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
            <div className="lg:hidden py-4 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950 max-h-[80vh] overflow-y-auto">
              <div className="flex flex-col gap-1">
                
                {/* روابط رئيسية */}
                {mainLinks.map((link) => {
                  const isActive = isActiveLink(link.href);
                  return (
                    <Link 
                      key={link.href} 
                      href={getLocalizedHref(link.href)} 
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

                {/* قائمة المتجر */}
                <div className="border-b border-slate-100 dark:border-slate-800">
                  <button 
                    onClick={() => setIsStoreMenuOpen(!isStoreMenuOpen)}
                    className="flex items-center justify-between w-full px-4 py-3 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg font-medium"
                  >
                    <div className="flex items-center gap-3">
                      <Store size={20} />
                      <span>{t('navbar.store')}</span>
                    </div>
                    {isStoreMenuOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </button>
                  
                  {isStoreMenuOpen && (
                    <div className="bg-slate-50 dark:bg-slate-900/50 ps-6 py-1 mb-1">
                      {storeLinks.map((link) => (
                        <Link 
                          key={link.href} 
                          href={getLocalizedHref(link.href)}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-500 dark:text-slate-400 hover:text-yellow-600"
                          onClick={() => setIsOpen(false)}
                        >
                          <link.icon size={18} />
                          <span>{link.label}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* قسم المستخدم والاعدادات */}
                <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                  {/* إعدادات المظهر واللغة */}
                  <div className="flex items-center justify-between px-4 mb-4">
                     <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
                        <Settings size={18} />
                        <span>{t('navbar.settings')}</span>
                     </div>
                     <div className="flex items-center gap-2">
                        <button 
                          onClick={() => changeLocale(currentLocale === 'ar' ? 'en' : 'ar')} 
                          className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold"
                        >
                          {currentLocale === 'ar' ? 'EN' : 'ع'}
                        </button>
                        <button 
                          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} 
                          className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                        >
                          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                        </button>
                     </div>
                  </div>

                  {!session ? (
                    <div className="grid grid-cols-2 gap-3 px-2">
                      <Link href={getLocalizedHref('/login')} className="text-center py-2.5 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-semibold" onClick={() => setIsOpen(false)}>{t('navbar.login')}</Link>
                      <Link href={getLocalizedHref('/register')} className="text-center py-2.5 bg-yellow-500 text-black rounded-lg text-sm font-semibold" onClick={() => setIsOpen(false)}>{t('navbar.register')}</Link>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-1">
                      <Link href={getLocalizedHref('/profile')} className="flex items-center gap-3 px-4 py-2.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800" onClick={() => setIsOpen(false)}><User size={18}/><span>{t('navbar.profile')}</span></Link>
                      <Link href={getLocalizedHref('/orders')} className="flex items-center gap-3 px-4 py-2.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800" onClick={() => setIsOpen(false)}><Package size={18}/><span>{t('navbar.orders')}</span></Link>
                      {(session.user as any)?.role === 'ADMIN' && (
                        <Link href={getLocalizedHref('/admin')} className="flex items-center gap-3 px-4 py-3 text-yellow-600 dark:text-yellow-400 font-semibold" onClick={() => setIsOpen(false)}><Settings size={20}/><span>{t('navbar.admin')}</span></Link>
                      )}
                      <button onClick={() => { setIsOpen(false); signOut(); }} className="flex items-center gap-3 px-4 py-3 text-red-500 font-semibold w-full text-start"><LogOut size={20}/><span>{t('navbar.logout')}</span></button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}