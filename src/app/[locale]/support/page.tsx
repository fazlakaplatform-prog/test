'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useI18n, useCurrentLocale } from '@/i18n/client';
import { 
  Headphones, Send, Phone, Mail, MapPin, Clock, 
  MessageCircle, HelpCircle, FileText, CheckCircle, Loader2, ArrowLeft 
} from 'lucide-react';

export default function SupportPage() {
  // Fix: Wrapper to provide the required 'count' property for the translation function
  // استخدام 'as any' لتجاوز فحص TypeScript الصارم لمفاتيح الترجمة
  const originalT = useI18n();
  const t = (key: string) => originalT(key as any, { count: 1 });

  const locale = useCurrentLocale();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // محاكاة عملية إرسال
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLoading(false);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const getHref = (path: string) => {
    return locale === 'ar' ? path : `/${locale}${path}`;
  };

  // بيانات البطاقات السريعة
  const quickAccessItems = [
    { key: 'call', icon: Phone, link: 'tel:01278600702', color: 'green' },
    { key: 'whatsapp', icon: MessageCircle, link: 'https://wa.me/201278600702', color: 'emerald' },
    { key: 'faq', icon: HelpCircle, link: '/faq', color: 'blue' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 py-24 overflow-hidden">
        {/* تم تغيير left-0 إلى start-0 */}
        <div className="absolute top-0 start-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
        
        {/* Decorative Elements */}
        <div className="absolute top-1/2 end-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -translate-y-1/2"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white/5 border border-blue-500/20 rounded-full">
            <Headphones className="w-4 h-4 text-blue-400" />
            <span className="text-blue-100 text-sm font-medium">{t('support_page.hero_badge')}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t('support_page.hero_title')}
          </h1>
          <p className="text-slate-300 max-w-xl mx-auto">
            {t('support_page.hero_subtitle')}
          </p>
        </div>
      </section>

      {/* Quick Access Cards */}
      <section className="container mx-auto px-4 -mt-12 relative z-20">
        <div className="grid md:grid-cols-3 gap-6">
          {quickAccessItems.map((item, idx) => (
            <Link 
              key={idx} 
              href={item.key === 'faq' ? getHref(item.link) : item.link} 
              target={item.link.startsWith('http') ? '_blank' : '_self'}
              className="group bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-slate-700 hover:border-yellow-500/50 transition-all duration-300 flex items-center gap-4"
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                item.color === 'green' ? 'bg-green-50 text-green-600 group-hover:bg-green-500 group-hover:text-white' :
                item.color === 'emerald' ? 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white' :
                'bg-blue-50 text-blue-600 group-hover:bg-blue-500 group-hover:text-white'
              }`}>
                <item.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white">{t(`support_page.quick_access.${item.key}.title`)}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{t(`support_page.quick_access.${item.key}.desc`)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Main Content: Form & Info */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          
          <div className="grid lg:grid-cols-5 gap-12 items-start">
            
            {/* Contact Form */}
            <div className="lg:col-span-3 bg-white dark:bg-slate-800 rounded-3xl p-8 md:p-10 shadow-xl border border-gray-100 dark:border-slate-700 relative overflow-hidden">
               {/* تم تغيير left-0 إلى start-0 */}
               <div className="absolute top-0 start-0 w-full h-1 bg-gradient-to-r from-yellow-400 to-amber-500"></div>
               
               <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">{t('support_page.form_title')}</h2>
               <p className="text-gray-500 dark:text-gray-400 mb-8">{t('support_page.form_subtitle')}</p>

               {success ? (
                 <div className="text-center py-16">
                   <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                     <CheckCircle className="w-10 h-10 text-green-600" />
                   </div>
                   <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">{t('support_page.success_title')}</h3>
                   <p className="text-gray-500">{t('support_page.success_msg')}</p>
                 </div>
               ) : (
                 <form onSubmit={handleSubmit} className="space-y-6">
                   
                   <div className="grid md:grid-cols-2 gap-6">
                     <div>
                       <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('support_page.labels.name')}</label>
                       <input 
                         type="text" 
                         required
                         className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 outline-none transition text-gray-800 dark:text-white"
                         placeholder={t('support_page.placeholders.name')}
                       />
                     </div>
                     <div>
                       <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('support_page.labels.phone')}</label>
                       <input 
                         type="tel" 
                         required
                         className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 outline-none transition text-gray-800 dark:text-white"
                         placeholder={t('support_page.placeholders.phone')}
                       />
                     </div>
                   </div>

                   <div>
                     <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('support_page.labels.email')}</label>
                     <input 
                       type="email" 
                       className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 outline-none transition text-gray-800 dark:text-white"
                       placeholder={t('support_page.placeholders.email')}
                     />
                   </div>

                   <div>
                     <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('support_page.labels.type')}</label>
                     <select className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 outline-none transition text-gray-800 dark:text-white">
                       {/* حل مشكلة الـ map مع الترجمة */}
                       {[0, 1, 2, 3, 4, 5].map((idx) => (
                         <option key={idx}>{t(`support_page.options.${idx}`)}</option>
                       ))}
                     </select>
                   </div>

                   <div>
                     <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('support_page.labels.details')}</label>
                     <textarea 
                       rows={4} 
                       required
                       className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 outline-none transition resize-none text-gray-800 dark:text-white"
                       placeholder={t('support_page.placeholders.details')}
                     ></textarea>
                   </div>

                   <button 
                     type="submit" 
                     disabled={loading}
                     className="w-full flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-bold py-3.5 rounded-xl transition-colors shadow-lg shadow-yellow-500/20 disabled:opacity-70"
                   >
                     {loading ? (
                       <>
                         <Loader2 className="w-5 h-5 animate-spin" />
                         {t('support_page.loading')}
                       </>
                     ) : (
                       <>
                         <Send className="w-5 h-5" />
                         {t('support_page.submit')}
                       </>
                     )}
                   </button>
                 </form>
               )}
            </div>

            {/* Contact Info Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 text-white relative overflow-hidden">
                 <div className="absolute top-0 end-0 w-32 h-32 bg-yellow-500/10 rounded-full blur-2xl"></div>
                 
                 <h3 className="text-xl font-bold mb-6 relative z-10">{t('support_page.contact_title')}</h3>
                 
                 <div className="space-y-5 relative z-10">
                   <div className="flex items-start gap-4">
                     <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                       <MapPin className="w-5 h-5 text-yellow-400" />
                     </div>
                     <div>
                       <h4 className="font-semibold mb-1">{t('support_page.address_label')}</h4>
                       <p className="text-sm text-slate-300 leading-relaxed">{t('footer.address')}</p>
                     </div>
                   </div>

                   <div className="flex items-start gap-4">
                     <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                       <Clock className="w-5 h-5 text-yellow-400" />
                     </div>
                     <div>
                       <h4 className="font-semibold mb-1">{t('support_page.hours_label')}</h4>
                       <p className="text-sm text-slate-300">{t('footer.working_hours')}</p>
                     </div>
                   </div>

                   <div className="flex items-start gap-4">
                     <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                       <Mail className="w-5 h-5 text-yellow-400" />
                     </div>
                     <div>
                       <h4 className="font-semibold mb-1">{t('support_page.email_label')}</h4>
                       <a href="mailto:support@altayeb-eg.com" className="text-sm text-slate-300 hover:text-yellow-400 transition">support@altayeb-eg.com</a>
                     </div>
                   </div>
                 </div>
              </div>

              {/* Phone Numbers Grid */}
              <div className="bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-900/30 rounded-2xl p-6">
                <h3 className="font-bold text-yellow-800 dark:text-yellow-200 mb-4 flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  {t('support_page.phones_title')}
                </h3>
                <div className="grid grid-cols-2 gap-3">
                   {['01278600702', '01080806081', '01144516175', '0223376459'].map((num, idx) => (
                     <a 
                       key={idx} 
                       href={`tel:${num}`} 
                       className="text-center bg-white dark:bg-slate-800 py-2 rounded-lg text-sm font-semibold text-gray-700 dark:text-white hover:bg-yellow-500 hover:text-slate-900 transition-colors shadow-sm"
                     >
                       {num}
                     </a>
                   ))}
                </div>
              </div>

              {/* Policy Links */}
              <div className="flex flex-col gap-3">
                 <Link href={getHref('/shipping')} className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-500 transition-colors group">
                    <FileText className="w-4 h-4" />
                    <span>{t('support_page.link_shipping')}</span>
                    {/* تم تغيير mr-auto إلى ms-auto و ArrowLeft إلى منطق الشرط */}
                    <ArrowLeft className="w-4 h-4 ms-auto opacity-0 group-hover:opacity-100 transition-opacity rtl:rotate-0 ltr:rotate-180" />
                 </Link>
                 <Link href={getHref('/returns')} className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-500 transition-colors group">
                    <FileText className="w-4 h-4" />
                    <span>{t('support_page.link_returns')}</span>
                    <ArrowLeft className="w-4 h-4 ms-auto opacity-0 group-hover:opacity-100 transition-opacity rtl:rotate-0 ltr:rotate-180" />
                 </Link>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}