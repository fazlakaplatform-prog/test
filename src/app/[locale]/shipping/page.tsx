'use client';

import Link from 'next/link';
import { useI18n, useCurrentLocale } from '@/i18n/client';
import { 
  Truck, MapPin, Clock, Package, CheckCircle, 
  AlertTriangle, CreditCard, Phone 
} from 'lucide-react';

export default function ShippingPage() {
  // Fix: Wrapper to provide the required 'count' property for the translation function
  // استخدام 'as any' لتجاوز فحص TypeScript الصارم لمفاتيح الترجمة
  const originalT = useI18n();
  const t = (key: string) => originalT(key as any, { count: 1 });

  const locale = useCurrentLocale();

  // دالة مساعدة للروابط
  const getHref = (path: string) => {
    return locale === 'ar' ? path : `/${locale}${path}`;
  };

  // بيانات الخطوات للـ map
  const steps = [
    { key: 's1', icon: CheckCircle },
    { key: 's2', icon: Package },
    { key: 's3', icon: Truck },
    { key: 's4', icon: MapPin },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-yellow-950 py-24 overflow-hidden">
        {/* تم تغيير left-0 إلى start-0 */}
        <div className="absolute top-0 start-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent"></div>
        
        {/* Decorative Elements */}
        <div className="absolute top-1/2 end-0 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl -translate-y-1/2"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white/5 border border-yellow-500/20 rounded-full">
            <Truck className="w-4 h-4 text-yellow-400" />
            <span className="text-yellow-100 text-sm font-medium">{t('shipping_page.hero_badge')}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t('shipping_page.hero_title').split(' ').slice(0, -1).join(' ')} <span className="text-yellow-400">{t('shipping_page.hero_title').split(' ').pop()}</span>
          </h1>
          <p className="text-slate-300 max-w-xl mx-auto">
            {t('shipping_page.hero_subtitle')}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          
          <div className="grid lg:grid-cols-3 gap-8">
            
            {/* Sidebar Info */}
            <div className="lg:col-span-1 order-2 lg:order-1 space-y-6">
              
              {/* Quick Info Card */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-slate-700">
                <h3 className="font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-yellow-500" />
                  {t('shipping_page.sidebar.delivery_title')}
                </h3>
                <div className="space-y-3 text-sm text-gray-600 dark:text-gray-300">
                  <div className="flex justify-between">
                    <span>{t('shipping_page.sidebar.cairo')}</span>
                    <span className="font-semibold text-green-600">{t('shipping_page.sidebar.cairo_time')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{t('shipping_page.sidebar.governorates')}</span>
                    <span className="font-semibold text-blue-600">{t('shipping_page.sidebar.governorates_time')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{t('shipping_page.sidebar.special')}</span>
                    <span className="font-semibold text-orange-600">{t('shipping_page.sidebar.special_time')}</span>
                  </div>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="bg-gradient-to-br from-yellow-400 to-amber-500 rounded-2xl p-6 text-slate-900">
                 <h3 className="font-bold mb-4 flex items-center gap-2">
                   <CreditCard className="w-5 h-5" />
                   {t('shipping_page.sidebar.payment_title')}
                 </h3>
                 <ul className="space-y-2 text-sm">
                   <li className="flex items-center gap-2">
                     <CheckCircle className="w-4 h-4" />
                     {t('shipping_page.sidebar.cod')}
                   </li>
                   <li className="flex items-center gap-2">
                     <CheckCircle className="w-4 h-4" />
                     {t('shipping_page.sidebar.transfer')}
                   </li>
                   <li className="flex items-center gap-2">
                     <CheckCircle className="w-4 h-4" />
                     {t('shipping_page.sidebar.installment')}
                   </li>
                 </ul>
              </div>

              {/* Need Help */}
              <div className="bg-slate-100 dark:bg-slate-900 p-6 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700">
                 <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                   {t('shipping_page.sidebar.help_question')}
                 </p>
                 <Link href={getHref('/contact')} className="flex items-center justify-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-2.5 rounded-xl font-semibold text-sm hover:opacity-90 transition">
                    <Phone className="w-4 h-4" />
                    {t('shipping_page.sidebar.help_btn')}
                 </Link>
              </div>
            </div>

            {/* Content Details */}
            <div className="lg:col-span-2 order-1 lg:order-2 space-y-8">
              
              {/* Section 1: Shipping Steps */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-slate-700">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  {t('shipping_page.steps_title')}
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {steps.map((step, idx) => (
                    <div key={idx} className="flex gap-4 group">
                      <div className="w-12 h-12 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl flex items-center justify-center text-yellow-600 flex-shrink-0 group-hover:bg-yellow-500 group-hover:text-white transition-colors">
                        <step.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-800 dark:text-white mb-1">{t(`shipping_page.steps.${step.key}_title`)}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{t(`shipping_page.steps.${step.key}_desc`)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 2: Zones & Pricing */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-slate-700">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  {t('shipping_page.zones_title')}
                </h2>
                <div className="overflow-x-auto">
                  {/* تم تغيير text-right إلى text-start */}
                  <table className="w-full text-start">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-slate-700">
                        <th className="py-3 px-4 font-bold text-gray-700 dark:text-gray-300">{t('shipping_page.table.zone')}</th>
                        <th className="py-3 px-4 font-bold text-gray-700 dark:text-gray-300">{t('shipping_page.table.time')}</th>
                        <th className="py-3 px-4 font-bold text-gray-700 dark:text-gray-300">{t('shipping_page.table.cost')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                      <tr className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                        <td className="py-4 px-4 text-gray-800 dark:text-white font-medium">{t('shipping_page.table.row1_zone')}</td>
                        <td className="py-4 px-4 text-gray-600 dark:text-gray-300">{t('shipping_page.table.row1_time')}</td>
                        <td className="py-4 px-4">
                          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">{t('shipping_page.table.row1_cost')}</span>
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                        <td className="py-4 px-4 text-gray-800 dark:text-white font-medium">{t('shipping_page.table.row2_zone')}</td>
                        <td className="py-4 px-4 text-gray-600 dark:text-gray-300">{t('shipping_page.table.row2_time')}</td>
                        <td className="py-4 px-4 text-gray-600 dark:text-gray-300">{t('shipping_page.table.row2_cost')}</td>
                      </tr>
                      <tr className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                        <td className="py-4 px-4 text-gray-800 dark:text-white font-medium">{t('shipping_page.table.row3_zone')}</td>
                        <td className="py-4 px-4 text-gray-600 dark:text-gray-300">{t('shipping_page.table.row3_time')}</td>
                        <td className="py-4 px-4 text-gray-600 dark:text-gray-300">{t('shipping_page.table.row3_cost')}</td>
                      </tr>
                      <tr className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                        <td className="py-4 px-4 text-gray-800 dark:text-white font-medium">{t('shipping_page.table.row4_zone')}</td>
                        <td className="py-4 px-4 text-gray-600 dark:text-gray-300">{t('shipping_page.table.row4_time')}</td>
                        <td className="py-4 px-4 text-gray-600 dark:text-gray-300">{t('shipping_page.table.row4_cost')}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-gray-400 mt-4">{t('shipping_page.table.note')}</p>
              </div>

              {/* Section 3: Important Notes */}
              <div className="bg-yellow-50 dark:bg-yellow-900/10 rounded-2xl p-8 border border-yellow-200 dark:border-yellow-900/30">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl text-yellow-600">
                    <AlertTriangle className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-yellow-800 dark:text-yellow-200 mb-3">{t('shipping_page.notes_title')}</h3>
                    <ul className="space-y-2 text-sm text-yellow-700 dark:text-yellow-300 list-disc ps-4">
                      {/* الحل: المرور على الفهارس بدلاً من محاولة عمل map للترجمة مباشرة */}
                      {[0, 1, 2, 3].map((idx) => (
                        <li key={idx}>{t(`shipping_page.notes_list.${idx}`)}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}