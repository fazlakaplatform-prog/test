'use client';

import Link from 'next/link';
import { 
  Shield, Lock, Eye, Database, Cookie, 
  UserCheck, RefreshCw, Mail, AlertTriangle, 
  ArrowLeft, ShieldCheck, ShieldOff, Ban 
} from 'lucide-react';
import { useI18n } from '@/i18n/client'; // تم تغيير الاستيراد

export default function PrivacyPage() {
  // Fix: Use useI18n with a wrapper to handle scoping and required arguments
  // استخدام 'as any' لتجاوز فحص TypeScript الصارم لمفاتيح الترجمة
  const originalT = useI18n();
  const t = (key: string) => originalT(`privacy_page.${key}` as any, { count: 1 });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-green-950 to-slate-900 py-24 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent"></div>
        
        {/* Decorative Elements */}
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-green-500/5 rounded-full blur-3xl -translate-y-1/2"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white/5 border border-green-500/20 rounded-full">
            <Lock className="w-4 h-4 text-green-400" />
            <span className="text-green-100 text-sm font-medium">{t('hero.tag')}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t('hero.title').split(' ').map((word, i) => 
              i === 1 ? <span key={i} className="text-green-400"> {word} </span> : ` ${word} `
            )}
          </h1>
          <p className="text-slate-300 max-w-xl mx-auto">
            {t('hero.subtitle')}
          </p>
          <p className="text-xs text-slate-500 mt-4">{t('hero.date')}</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          
          <div className="grid lg:grid-cols-3 gap-8">
            
            {/* Sidebar */}
            <div className="lg:col-span-1 order-2 lg:order-1 space-y-6">
              
              {/* Trust Badge */}
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 text-white shadow-lg shadow-green-500/20">
                 <ShieldCheck className="w-10 h-10 mb-4" />
                 <h3 className="font-bold text-lg mb-2">{t('sidebar.badge_title')}</h3>
                 <p className="text-sm text-green-100">
                   {t('sidebar.badge_text')}
                 </p>
              </div>

              {/* Quick Links */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-slate-700">
                <h3 className="font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                  <Database className="w-5 h-5 text-yellow-500" />
                  {t('sidebar.related_title')}
                </h3>
                <div className="flex flex-col gap-3">
                  <Link href="/terms" className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-yellow-600 transition-colors group">
                     <ArrowLeft className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                     {t('sidebar.terms_link')}
                  </Link>
                  <Link href="/support" className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-yellow-600 transition-colors group">
                     <ArrowLeft className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                     {t('sidebar.contact_link')}
                  </Link>
                </div>
              </div>

              {/* Contact for Privacy */}
              <div className="bg-slate-100 dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
                <h4 className="font-bold text-gray-800 dark:text-white mb-2">{t('sidebar.dpo_title')}</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                  {t('sidebar.dpo_text')}
                </p>
                <a href={`mailto:${t('sidebar.dpo_email')}`} className="text-green-600 hover:underline text-sm font-medium flex items-center gap-2">
                   <Mail className="w-4 h-4" />
                   {t('sidebar.dpo_email')}
                </a>
              </div>
            </div>

            {/* Content Sections */}
            <div className="lg:col-span-2 order-1 lg:order-2 space-y-6">
              
              {/* Intro */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-slate-700">
                 <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {t('intro')}
                 </p>
              </div>

              {/* Section 1: Data Collection */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-slate-700">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                   <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 text-sm font-bold">1</div>
                   {t('s1.title')}
                </h2>
                <div className="space-y-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                   <p>{t('s1.intro')}</p>
                   <ul className="list-disc pr-6 space-y-2 mt-2">
                      <li><strong>{t('s1.items.id.title')}</strong> {t('s1.items.id.desc')}</li>
                      <li><strong>{t('s1.items.address.title')}</strong> {t('s1.items.address.desc')}</li>
                      <li><strong>{t('s1.items.payment.title')}</strong> {t('s1.items.payment.desc')}</li>
                      <li><strong>{t('s1.items.browsing.title')}</strong> {t('s1.items.browsing.desc')}</li>
                   </ul>
                </div>
              </div>

              {/* Section 2: Usage */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-slate-700">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                   <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center text-purple-600 text-sm font-bold">2</div>
                   {t('s2.title')}
                </h2>
                <div className="space-y-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                   <p>{t('s2.intro')}</p>
                   <ul className="list-disc pr-6 space-y-2 mt-2">
                      {(['0', '1', '2', '3'] as const).map((index) => (
                         <li key={index}>{t(`s2.list.${index}`)}</li>
                      ))}
                   </ul>
                </div>
              </div>

              {/* Section 3: Data Protection */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-slate-700">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                   <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center text-green-600 text-sm font-bold">3</div>
                   {t('s3.title')}
                </h2>
                <div className="space-y-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                   <p>{t('s3.text')}</p>
                </div>
              </div>

              {/* Section 4: Cookies */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-slate-700">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                   <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg flex items-center justify-center text-yellow-600 text-sm font-bold">4</div>
                   {t('s4.title')}
                </h2>
                <div className="space-y-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                   <p>{t('s4.text')}</p>
                </div>
              </div>

              {/* Section 5: Third Party */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-slate-700">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                   <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center text-red-600 text-sm font-bold">5</div>
                   {t('s5.title')}
                </h2>
                <div className="space-y-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                   <p>
                     <strong>{t('s5.emphasis')}</strong>
                   </p>
                   <p>
                     {t('s5.text')}
                   </p>
                </div>
              </div>

              {/* Section 6: User Rights */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-slate-700">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                   <div className="w-8 h-8 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center text-indigo-600 text-sm font-bold">6</div>
                   {t('s6.title')}
                </h2>
                <div className="grid md:grid-cols-2 gap-4 mt-4">
                   <div className="flex items-start gap-3 bg-slate-50 dark:bg-slate-900 p-3 rounded-xl">
                      <Eye className="w-5 h-5 text-indigo-500 mt-0.5" />
                      <div>
                         <h4 className="font-bold text-gray-800 dark:text-white text-sm">{t('s6.rights.access.title')}</h4>
                         <p className="text-xs text-gray-500">{t('s6.rights.access.desc')}</p>
                      </div>
                   </div>
                   <div className="flex items-start gap-3 bg-slate-50 dark:bg-slate-900 p-3 rounded-xl">
                      <RefreshCw className="w-5 h-5 text-indigo-500 mt-0.5" />
                      <div>
                         <h4 className="font-bold text-gray-800 dark:text-white text-sm">{t('s6.rights.edit.title')}</h4>
                         <p className="text-xs text-gray-500">{t('s6.rights.edit.desc')}</p>
                      </div>
                   </div>
                   <div className="flex items-start gap-3 bg-slate-50 dark:bg-slate-900 p-3 rounded-xl">
                      <ShieldOff className="w-5 h-5 text-indigo-500 mt-0.5" />
                      <div>
                         <h4 className="font-bold text-gray-800 dark:text-white text-sm">{t('s6.rights.delete.title')}</h4>
                         <p className="text-xs text-gray-500">{t('s6.rights.delete.desc')}</p>
                      </div>
                   </div>
                   <div className="flex items-start gap-3 bg-slate-50 dark:bg-slate-900 p-3 rounded-xl">
                      <Ban className="w-5 h-5 text-indigo-500 mt-0.5" />
                      <div>
                         <h4 className="font-bold text-gray-800 dark:text-white text-sm">{t('s6.rights.object.title')}</h4>
                         <p className="text-xs text-gray-500">{t('s6.rights.object.desc')}</p>
                      </div>
                   </div>
                </div>
              </div>

              {/* Updates Notice */}
              <div className="bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-900/30 rounded-xl p-4 flex items-center gap-3">
                  <RefreshCw className="w-5 h-5 text-yellow-600 flex-shrink-0" />
                  <p className="text-sm text-yellow-700 dark:text-yellow-300">
                    {t('update_notice')}
                  </p>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}