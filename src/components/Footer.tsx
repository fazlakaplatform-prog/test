'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube, Clock, ArrowLeft, ExternalLink } from 'lucide-react';
import { useI18n, useCurrentLocale } from '@/i18n/client';

export default function Footer() {
  // Fix: Wrapper to provide the required 'count' property for the translation function
  // استخدام 'as any' لتجاوز خطأ "union type too complex" في TypeScript
  const originalT = useI18n();
  const t = (key: string) => originalT(key as any, { count: 1 });

  const currentLocale = useCurrentLocale();
  const currentYear = new Date().getFullYear();
  
  const getLocalizedHref = (href: string) => {
    if (currentLocale === 'ar') return href;
    return `/${currentLocale}${href === '/' ? '' : href}`;
  };

  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-300 overflow-hidden">
      <div className="absolute top-0 start-0 w-full h-1 bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-500"></div>
      
      <div className="absolute top-0 end-0 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 start-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-12">
          
          {/* Column 1 */}
          <div className="lg:col-span-1 space-y-6">
            <Link href={getLocalizedHref('/')} className="inline-block group">
              <div className="relative h-20 w-52 mb-2 transition-transform duration-300 group-hover:scale-105">
                 <Image 
                    src="/Altayeb Logo-10.webp" 
                    alt="Al-Tayeb Furniture" 
                    fill
                    className="object-contain drop-shadow-[0_5px_10px_rgba(234,179,8,0.3)]"
                    sizes="200px"
                 />
              </div>
            </Link>
            {/* استخدمنا border-s و ps للحشوة والحدود */}
            <p className="text-slate-400 leading-relaxed text-sm text-justify border-s-2 border-yellow-500/30 ps-4">
              {t('footer.about_text')}
            </p>
            
            <div className="flex gap-4 pt-2">
              {[
                { icon: <Facebook size={18} />, label: 'Facebook', color: 'hover:bg-blue-600 hover:border-blue-600' },
                { icon: <Twitter size={18} />, label: 'Twitter', color: 'hover:bg-sky-500 hover:border-sky-500' },
                { icon: <Instagram size={18} />, label: 'Instagram', color: 'hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 hover:border-pink-500' },
                { icon: <Youtube size={18} />, label: 'Youtube', color: 'hover:bg-red-600 hover:border-red-600' },
              ].map((social, index) => (
                <a 
                  key={index}
                  href="#" 
                  aria-label={social.label}
                  className={`w-11 h-11 bg-slate-800/50 border border-slate-700 rounded-xl flex items-center justify-center text-slate-400 transition-all duration-300 shadow-sm hover:shadow-lg hover:-translate-y-1 hover:text-white ${social.color}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-white font-bold text-xl mb-8 relative inline-block pb-2">
              {t('footer.quick_links')}
              {/* استخدمنا start-0 بدل right-0 */}
              <span className="absolute bottom-0 start-0 w-16 h-0.5 bg-gradient-to-l from-yellow-500 to-transparent"></span>
            </h3>
            <ul className="space-y-4">
              {[
                { href: '/', labelKey: 'navbar.home' },
                { href: '/categories', labelKey: 'navbar.categories' },
                { href: '/products', labelKey: 'navbar.products' },
                { href: '/packages', labelKey: 'navbar.packages' },
                { href: '/about', labelKey: 'navbar.about' },
                { href: '/contact', labelKey: 'navbar.contact' },
              ].map((link, index) => (
                <li key={index}>
                  <Link href={getLocalizedHref(link.href)} className="group flex items-center gap-2 text-slate-400 hover:text-yellow-400 transition-all duration-300 text-sm">
                    <ArrowLeft size={14} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                    <span>{t(link.labelKey)}</span>
                    <span className="flex-1 h-px bg-slate-700/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="text-white font-bold text-xl mb-8 relative inline-block pb-2">
              {t('footer.customer_service')}
              <span className="absolute bottom-0 start-0 w-16 h-0.5 bg-gradient-to-l from-yellow-500 to-transparent"></span>
            </h3>
            <ul className="space-y-4">
              {[
                { href: '/faq', labelKey: 'footer.faq' },
                { href: '/shipping', labelKey: 'footer.shipping' },
                { href: '/returns', labelKey: 'footer.returns' },
                { href: '/support', labelKey: 'footer.support' },
              ].map((link, index) => (
                <li key={index}>
                  <Link href={getLocalizedHref(link.href)} className="group flex items-start gap-3 p-2 -m-2 rounded-lg hover:bg-slate-800/50 transition-all duration-300">
                    <div className="mt-1">
                      <span className="block w-2 h-2 bg-yellow-500/30 rounded-full group-hover:bg-yellow-500 group-hover:shadow-[0_0_10px_rgba(234,179,8,0.5)] transition-all duration-300 mt-1.5"></span>
                    </div>
                    <div>
                      <span className="block text-slate-300 group-hover:text-white transition-colors text-sm font-medium">{t(link.labelKey)}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h3 className="text-white font-bold text-xl mb-8 relative inline-block pb-2">
              {t('footer.contact_us')}
              <span className="absolute bottom-0 start-0 w-16 h-0.5 bg-gradient-to-l from-yellow-500 to-transparent"></span>
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 bg-slate-800/60 rounded-lg flex items-center justify-center flex-shrink-0 text-yellow-500 mt-1">
                  <MapPin size={16} />
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {t('footer.address')}
                  </p>
                  <a 
                    href="https://share.google/54WCJksWzVRlF5GMV" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-2 bg-slate-700/50 hover:bg-yellow-500 text-slate-300 hover:text-slate-900 transition-all duration-300 px-3 py-1.5 rounded-md text-xs font-medium w-fit group"
                  >
                    <ExternalLink size={12} className="group-hover:scale-110 transition-transform" />
                    <span>{t('footer.map_link')}</span>
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {['01278600702', '01080806081', '01144516175', '0223376459'].map((num) => (
                  <a key={num} href={`tel:${num}`} className="flex items-center gap-2 text-slate-300 hover:text-yellow-400 transition-colors text-sm font-medium group">
                    <div className="w-7 h-7 bg-slate-800/40 rounded-md flex items-center justify-center text-yellow-500 group-hover:bg-yellow-500 group-hover:text-slate-900 transition-all duration-300">
                      <Phone size={12} />
                    </div>
                    <span dir="ltr" className="text-xs md:text-sm">{num}</span>
                  </a>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-slate-800/60 rounded-lg flex items-center justify-center flex-shrink-0 text-yellow-500">
                  <Clock size={16} />
                </div>
                <p className="text-slate-300 text-sm">{t('footer.working_hours')}</p>
              </div>
              
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-slate-800 bg-slate-950/50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col items-center justify-center gap-3 text-center">
            <p className="text-slate-500 text-sm">
              © {currentYear} Al-Tayeb Furniture. {t('footer.rights')}.
            </p>
            <div className="flex items-center gap-4 text-xs text-slate-500">
              <Link href={getLocalizedHref('/terms')} className="hover:text-yellow-400 transition-colors">
                {t('footer.terms')}
              </Link>
              <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
              <Link href={getLocalizedHref('/privacy')} className="hover:text-yellow-400 transition-colors">
                {t('footer.privacy')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}