'use client';

import Link from 'next/link';
import { useI18n, useCurrentLocale } from '@/i18n/client';
import { 
  FileText, Scale, Gavel, ShieldCheck, Landmark, 
  AlertTriangle, RefreshCw, Truck, ArrowLeft, Lock 
} from 'lucide-react';

export default function TermsPage() {
  // Fix: Wrapper to provide the required 'count' property for the translation function
  // استخدام 'as any' لتجاوز فحص TypeScript الصارم لمفاتيح الترجمة
  const originalT = useI18n();
  const t = (key: string) => originalT(key as any, { count: 1 });

  const locale = useCurrentLocale();

  const getHref = (path: string) => {
    return locale === 'ar' ? path : `/${locale}${path}`;
  };

  // بيانات المقالات للتنقل الداخلي
  const articles = [
    { key: 'a1', color: 'yellow', icon: Scale },
    { key: 'a2', color: 'blue', icon: Gavel },
    { key: 'a3', color: 'green', icon: FileText },
    { key: 'a4', color: 'purple', icon: Lock },
    { key: 'a5', color: 'red', icon: RefreshCw },
    { key: 'a6', color: 'orange', icon: AlertTriangle },
    { key: 'a7', color: 'slate', icon: Landmark },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 py-24 overflow-hidden">
        {/* تم تغيير left-0 إلى start-0 */}
        <div className="absolute top-0 start-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent"></div>
        
        {/* Decorative Blobs */}
        <div className="absolute top-1/2 start-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl -translate-y-1/2"></div>
        <div className="absolute bottom-0 end-0 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white/5 border border-indigo-500/20 rounded-full">
            <Scale className="w-4 h-4 text-indigo-400" />
            <span className="text-indigo-100 text-sm font-medium">{t('terms_page.hero_badge')}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t('terms_page.hero_title')}
          </h1>
          <p className="text-slate-300 max-w-xl mx-auto">
            {t('terms_page.hero_subtitle')}
          </p>
          <p className="text-xs text-slate-500 mt-4">{t('terms_page.last_update')}</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          
          <div className="grid lg:grid-cols-3 gap-8">
            
            {/* Sidebar Navigation */}
            <div className="lg:col-span-1 order-2 lg:order-1 space-y-6">
              
              {/* Quick Links */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-slate-700 sticky top-24">
                <h3 className="font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-yellow-500" />
                  {t('terms_page.sidebar.title')}
                </h3>
                <div className="flex flex-col gap-3">
                  <Link href={getHref('/shipping')} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-500 transition-colors group">
                     <ArrowLeft className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity rtl:rotate-0 ltr:rotate-180" />
                     {t('footer.shipping')}
                  </Link>
                  <Link href={getHref('/returns')} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-500 transition-colors group">
                     <ArrowLeft className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity rtl:rotate-0 ltr:rotate-180" />
                     {t('footer.returns')}
                  </Link>
                   <Link href={getHref('/privacy')} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-500 transition-colors group">
                     <ArrowLeft className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity rtl:rotate-0 ltr:rotate-180" />
                     {t('footer.privacy')}
                  </Link>
                </div>
              </div>

              {/* Warning Card */}
              <div className="bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-900/30 rounded-2xl p-6">
                 <div className="flex gap-3">
                    <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0" />
                    <div>
                       <h4 className="font-bold text-yellow-800 dark:text-yellow-200 mb-1">{t('terms_page.sidebar.warning_title')}</h4>
                       <p className="text-xs text-yellow-700 dark:text-yellow-300">
                         {t('terms_page.sidebar.warning_text')}
                       </p>
                    </div>
                 </div>
              </div>
            </div>

            {/* Content Sections */}
            <div className="lg:col-span-2 order-1 lg:order-2 space-y-6">
              
              {/* Intro Section */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-slate-700">
                 <p className="text-gray-600 dark:text-gray-300 leading-relaxed" dangerouslySetInnerHTML={{ __html: t('terms_page.intro') }} />
              </div>

              {/* Articles Map */}
              {articles.map((article, index) => (
                 <div key={index} className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-slate-700">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                       <div className={`w-8 h-8 bg-${article.color}-100 dark:bg-${article.color}-900/30 rounded-lg flex items-center justify-center text-${article.color}-600 text-sm font-bold`}>
                         {index + 1}
                       </div>
                       {t(`terms_page.articles.${article.key}_title`)}
                    </h2>
                    <div className="space-y-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                       
                       {/* Specific logic for each article content structure */}
                       {article.key === 'a1' && (
                          <ul className="space-y-3 ps-4">
                             {[0, 1, 2, 3].map(i => (
                                <li key={i} className="list-disc" dangerouslySetInnerHTML={{ __html: t(`terms_page.articles.a1_list.${i}`) }} />
                             ))}
                          </ul>
                       )}

                       {article.key === 'a2' && (
                          <>
                             <p>{t('terms_page.articles.a2_intro')}</p>
                             <ul className="list-disc ps-6 space-y-2 mt-2">
                                {[0, 1, 2, 3].map(i => (
                                   <li key={i}>{t(`terms_page.articles.a2_list.${i}`)}</li>
                                ))}
                             </ul>
                          </>
                       )}

                       {(article.key === 'a3' || article.key === 'a4') && (
                          <>
                             <p>{t(`terms_page.articles.${article.key}_p1`)}</p>
                             <p>{t(`terms_page.articles.${article.key}_p2`)}</p>
                          </>
                       )}

                       {article.key === 'a5' && (
                          <>
                             <p>
                                {t('terms_page.articles.a5_p1').split('سياسة الاسترجاع')[0]}
                                <Link href={getHref('/returns')} className="text-yellow-600 hover:underline">{t('footer.returns')}</Link>
                                {t('terms_page.articles.a5_p1').split('سياسة الاسترجاع')[1]}
                             </p>
                             <p>{t('terms_page.articles.a5_p2')}</p>
                          </>
                       )}

                       {(article.key === 'a6' || article.key === 'a7') && (
                          <p>{t(`terms_page.articles.${article.key}_p1`)}</p>
                       )}
                       
                    </div>
                 </div>
              ))}

              {/* Acceptance Footer */}
              <div className="bg-gradient-to-r from-yellow-500 to-amber-500 rounded-2xl p-6 text-center text-slate-900">
                <p className="text-sm font-medium">
                    {t('terms_page.footer_note')}
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}