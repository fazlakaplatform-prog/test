'use client';

import Link from 'next/link';
import { useI18n, useCurrentLocale } from '@/i18n/client';
import { 
  RefreshCw, PackageCheck, AlertOctagon, 
  Ban, Clock, CreditCard, ArrowLeft, 
  CheckCircle, XCircle, PhoneCall, FileText 
} from 'lucide-react';

export default function ReturnsPage() {
  // Fix: Wrapper to provide the required 'count' property for the translation function
  // استخدام 'as any' لتجاوز فحص TypeScript الصارم لمفاتيح الترجمة
  const originalT = useI18n();
  const t = (key: string) => originalT(key as any, { count: 1 });

  const locale = useCurrentLocale();

  const getHref = (path: string) => {
    return locale === 'ar' ? path : `/${locale}${path}`;
  };

  // بيانات الخطوات للـ map
  const steps = [
    { key: '0', icon: PhoneCall, color: 'yellow' },
    { key: '1', icon: FileText, color: 'yellow' },
    { key: '2', icon: PackageCheck, color: 'yellow' },
    { key: '3', icon: CreditCard, color: 'green' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-red-950 py-24 overflow-hidden">
        {/* تم تغيير left-0 إلى start-0 */}
        <div className="absolute top-0 start-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent"></div>
        
        {/* Decorative Blobs */}
        <div className="absolute top-1/2 start-0 w-96 h-96 bg-red-500/5 rounded-full blur-3xl -translate-y-1/2"></div>
        <div className="absolute bottom-0 end-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white/5 border border-red-500/20 rounded-full">
            <RefreshCw className="w-4 h-4 text-red-400" />
            <span className="text-red-100 text-sm font-medium">{t('returns_page.hero_badge')}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t('returns_page.hero_title')}
          </h1>
          <p className="text-slate-300 max-w-xl mx-auto">
            {t('returns_page.hero_subtitle')}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          
          <div className="grid lg:grid-cols-3 gap-8">
            
            {/* Sidebar Summary */}
            <div className="lg:col-span-1 order-2 lg:order-1 space-y-6">
              
              {/* Timeframe Card */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-slate-700">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center text-red-600">
                    <Clock className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-gray-800 dark:text-white">{t('returns_page.sidebar.timeframe_title')}</h3>
                </div>
                <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <div className="flex justify-between items-center border-b border-gray-100 dark:border-slate-700 pb-2">
                    <span>{t('returns_page.sidebar.replacement_label')}</span>
                    <span className="font-bold text-green-600">{t('returns_page.sidebar.replacement_time')}</span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span>{t('returns_page.sidebar.refund_label')}</span>
                    <span className="font-bold text-blue-600">{t('returns_page.sidebar.refund_time')}</span>
                  </div>
                </div>
              </div>

              {/* How to Request */}
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 text-white">
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <PhoneCall className="w-5 h-5 text-yellow-500" />
                  {t('returns_page.sidebar.how_title')}
                </h3>
                <p className="text-slate-300 text-sm mb-4">
                  {t('returns_page.sidebar.how_text')}
                </p>
                <Link href={getHref('/contact')} className="flex items-center justify-center gap-2 w-full bg-yellow-500 text-slate-900 py-2.5 rounded-xl font-semibold text-sm hover:bg-yellow-400 transition-colors">
                  {t('returns_page.sidebar.how_btn')}
                </Link>
              </div>

              {/* Warning Note */}
              {/* تم تغيير border-l إلى border-s و rounded-r إلى rounded-e */}
              <div className="bg-yellow-50 dark:bg-yellow-900/10 border-s-4 border-yellow-500 p-4 rounded-e-xl">
                 <div className="flex gap-3">
                    <AlertOctagon className="w-5 h-5 text-yellow-600 flex-shrink-0" />
                    <p className="text-sm text-yellow-700 dark:text-yellow-200">
                      {t('returns_page.sidebar.warning_text')}
                    </p>
                 </div>
              </div>
            </div>

            {/* Content Details */}
            <div className="lg:col-span-2 order-1 lg:order-2 space-y-8">
              
              {/* Conditions for Return */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-slate-700">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                   <CheckCircle className="w-6 h-6 text-green-500" />
                   {t('returns_page.conditions_title')}
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mb-6">{t('returns_page.conditions_desc')}</p>
                
                <div className="grid md:grid-cols-2 gap-4">
                  {[0, 1, 2, 3, 4, 5].map((idx) => (
                    <div key={idx} className="flex items-start gap-3 bg-green-50 dark:bg-green-900/10 p-3 rounded-xl">
                       <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                       <span className="text-sm text-gray-700 dark:text-gray-200">{t(`returns_page.conditions_list.${idx}`)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Non-Returnable Items */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-slate-700">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                   <Ban className="w-6 h-6 text-red-500" />
                   {t('returns_page.non_returnable_title')}
                </h2>
                
                <div className="bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 rounded-xl p-6">
                  <ul className="space-y-3 text-gray-700 dark:text-gray-200">
                    {[0, 1, 2, 3].map((idx) => (
                      <li key={idx} className="flex items-start gap-3">
                         <XCircle className="w-4 h-4 text-red-500 mt-1 flex-shrink-0" />
                         <span className="text-sm">{t(`returns_page.non_returnable_list.${idx}`)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Refund Process */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-slate-700">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  {t('returns_page.process_title')}
                </h2>
                
                {/* Timeline Container */}
                {/* تم تغيير right-6 إلى start-6 */}
                <div className="space-y-6 relative before:absolute before:top-0 before:start-6 before:w-px before:h-full before:bg-gray-200 dark:before:bg-slate-700">
                  
                  {steps.map((step, idx) => (
                    // تم تغيير pr-12 إلى ps-12 و right-0 إلى start-0
                    <div key={idx} className="relative flex gap-4 items-start ps-12">
                       <div className={`absolute start-0 w-12 h-12 ${step.color === 'green' ? 'bg-green-500 text-white' : 'bg-yellow-500 text-slate-900'} rounded-full flex items-center justify-center font-bold z-10`}>
                         {step.icon ? <step.icon className="w-5 h-5" /> : idx + 1}
                       </div>
                       <div className="pt-2">
                          <h3 className="font-bold text-gray-800 dark:text-white mb-1">{t(`returns_page.process_steps.${step.key}.title`)}</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{t(`returns_page.process_steps.${step.key}.desc`)}</p>
                       </div>
                    </div>
                  ))}

                </div>
              </div>

              {/* Fees Note */}
              <div className="bg-blue-50 dark:bg-blue-900/10 rounded-xl p-6 border border-blue-200 dark:border-blue-900/30">
                <h3 className="font-bold text-blue-800 dark:text-blue-200 mb-2">{t('returns_page.fees_title')}</h3>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  {t('returns_page.fees_text')}
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}