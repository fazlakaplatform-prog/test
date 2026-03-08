'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useI18n, useCurrentLocale } from '@/i18n/client';
import { 
  HelpCircle, Truck, ShieldCheck, CreditCard, 
  Settings, ChevronDown, MessageCircle, Phone, 
  Clock, MapPin
} from 'lucide-react';

// تعريف أيقونات للفئات
const categoryIcons = {
  shipping: Truck,
  warranty: ShieldCheck,
  payment: CreditCard,
  orders: Settings,
};

// تعريف ألوان للفئات
const categoryColors = {
  shipping: 'blue',
  warranty: 'green',
  payment: 'purple',
  orders: 'orange',
};

// مكون العنصر التفاعلي للسؤال
const AccordionItem = ({ question, answer, isOpen, onClick }: { question: string; answer: string; isOpen: boolean; onClick: () => void }) => {
  return (
    <div className="border-b border-gray-200 dark:border-slate-700 last:border-0">
      <button
        onClick={onClick}
        className="w-full py-5 flex items-center justify-between text-start gap-4 group"
      >
        <div className="flex items-start gap-3">
           <HelpCircle className={`w-5 h-5 mt-1 transition-colors flex-shrink-0 ${isOpen ? 'text-yellow-500' : 'text-gray-400 group-hover:text-yellow-500'}`} />
           <h3 className="font-semibold text-lg text-gray-800 dark:text-white transition-colors">{question}</h3>
        </div>
        <ChevronDown 
          className={`w-5 h-5 text-gray-500 transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180 text-yellow-500' : ''}`} 
        />
      </button>
      <div 
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 pb-5 ps-8 opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{answer}</p>
      </div>
    </div>
  );
};

export default function FAQPage() {
  // استخدام 'as any' لتجاوز فحص TypeScript الصارم لمفاتيح الترجمة
  const originalT = useI18n();
  const t = (key: string) => originalT(key as any, { count: 1 });

  const locale = useCurrentLocale();
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  // بناء بيانات الأسئلة من ملفات الترجمة
  const faqData = [
    {
      key: 'shipping',
      questions: ['q1', 'q2', 'q3']
    },
    {
      key: 'warranty',
      questions: ['q1', 'q2', 'q3']
    },
    {
      key: 'payment',
      questions: ['q1', 'q2']
    },
    {
      key: 'orders',
      questions: ['q1', 'q2']
    }
  ];

  const handleToggle = (index: string) => {
    setOpenIndex(prev => (prev === index ? null : index));
  };

  // دالة مساعدة للروابط
  const getHref = (path: string) => {
    return locale === 'ar' ? path : `/${locale}${path}`;
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-yellow-950 py-24 overflow-hidden">
        <div className="absolute top-0 start-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent"></div>
        
        {/* Decorative Blobs */}
        <div className="absolute top-1/2 start-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl -translate-y-1/2 animate-pulse"></div>
        <div className="absolute bottom-0 end-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white/5 border border-yellow-500/20 rounded-full">
            <HelpCircle className="w-4 h-4 text-yellow-400" />
            <span className="text-yellow-100 text-sm font-medium">{t('faq_page.hero_tag')}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t('faq_page.hero_title').split(' ').slice(0, -1).join(' ')} <span className="text-yellow-400">{t('faq_page.hero_title').split(' ').pop()}</span>
          </h1>
          <p className="text-slate-300 max-w-xl mx-auto">
            {t('faq_page.hero_subtitle')}
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          
          <div className="grid lg:grid-cols-3 gap-12">
            
            {/* Sidebar Contact Info */}
            <div className="lg:col-span-1 order-2 lg:order-1">
               <div className="sticky top-24 space-y-6">
                  
                  {/* Need more help Card */}
                  <div className="bg-gradient-to-br from-yellow-400 to-amber-500 rounded-3xl p-8 shadow-lg text-slate-900">
                     <div className="bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                        <MessageCircle className="w-6 h-6" />
                     </div>
                     <h3 className="text-2xl font-bold mb-2">{t('faq_page.help_card_title')}</h3>
                     <p className="text-slate-800/80 mb-6 text-sm">
                        {t('faq_page.help_card_desc')}
                     </p>
                     <Link href={getHref('/contact')} className="block w-full text-center bg-slate-900 text-white py-3 rounded-xl font-semibold hover:bg-slate-800 transition-colors shadow-lg">
                        {t('faq_page.help_card_btn')}
                     </Link>
                  </div>

                  {/* Quick Contact */}
                  <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-100 dark:border-slate-700">
                      <h4 className="font-bold text-gray-800 dark:text-white mb-4">{t('faq_page.contact_title')}</h4>
                      
                      <div className="space-y-4">
                         <a href="tel:01278600702" className="flex items-center gap-3 group">
                             <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                                 <Phone size={18} />
                             </div>
                             <div>
                                 <span className="text-xs text-gray-500 block">{t('faq_page.labels.call_us')}</span>
                                 <span className="font-semibold text-gray-800 dark:text-white group-hover:text-yellow-500 transition-colors">01278600702</span>
                             </div>
                         </a>

                         <div className="flex items-center gap-3">
                             <div className="w-10 h-10 bg-green-50 dark:bg-green-900/30 rounded-lg flex items-center justify-center text-green-600">
                                 <Clock size={18} />
                             </div>
                             <div>
                                 <span className="text-xs text-gray-500 block">{t('faq_page.labels.work_hours')}</span>
                                 <span className="font-semibold text-gray-800 dark:text-white text-sm">{t('footer.working_hours')}</span>
                             </div>
                         </div>

                         <div className="flex items-center gap-3">
                             <div className="w-10 h-10 bg-red-50 dark:bg-red-900/30 rounded-lg flex items-center justify-center text-red-600">
                                 <MapPin size={18} />
                             </div>
                             <div>
                                 <span className="text-xs text-gray-500 block">{t('faq_page.labels.address')}</span>
                                 <span className="font-semibold text-gray-800 dark:text-white text-sm">{t('footer.address')}</span>
                             </div>
                         </div>
                      </div>
                  </div>
               </div>
            </div>

            {/* FAQ List */}
            <div className="lg:col-span-2 order-1 lg:order-2 space-y-8">
              {faqData.map((category, catIdx) => {
                // جلب الأيقونة واللون بناءً على المفتاح
                const IconComponent = categoryIcons[category.key as keyof typeof categoryIcons];
                const color = categoryColors[category.key as keyof typeof categoryColors];

                return (
                <div key={catIdx} className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden">
                  
                  {/* Category Header */}
                  <div className="bg-gray-50 dark:bg-slate-900/50 px-6 py-4 border-b border-gray-100 dark:border-slate-700 flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      color === 'blue' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30' :
                      color === 'green' ? 'bg-green-100 text-green-600 dark:bg-green-900/30' :
                      color === 'purple' ? 'bg-purple-100 text-purple-600 dark:bg-purple-900/30' :
                      'bg-orange-100 text-orange-600 dark:bg-orange-900/30'
                    }`}>
                      <IconComponent size={20} />
                    </div>
                    <h2 className="text-xl font-bold text-gray-800 dark:text-white">{t(`faq_page.categories.${category.key}.title`)}</h2>
                  </div>

                  {/* Questions List */}
                  <div className="divide-y devide-gray-100 dark:divide-slate-700 px-6">
                    {category.questions.map((qKey, qIdx) => {
                      const index = `${catIdx}-${qIdx}`;
                      return (
                        <AccordionItem
                          key={index}
                          question={t(`faq_page.categories.${category.key}.${qKey}`)}
                          answer={t(`faq_page.categories.${category.key}.a${qIdx + 1}`)}
                          isOpen={openIndex === index}
                          onClick={() => handleToggle(index)}
                        />
                      );
                    })}
                  </div>
                </div>
              );})}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}