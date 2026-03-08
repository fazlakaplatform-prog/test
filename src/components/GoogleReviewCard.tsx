'use client';

import { Star, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { useI18n } from '@/i18n/client';

export default function GoogleReviewCard() {
  // Fix: Wrapper to provide the required 'count' property for the translation function
  // استخدام 'as any' لتجاوز خطأ "union type too complex" في TypeScript
  const originalT = useI18n();
  const t = (key: string) => originalT(key as any, { count: 1 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      className="max-w-4xl mx-auto w-full"
    >
      <div className="relative bg-white dark:bg-zinc-900 rounded-[2rem] shadow-2xl border border-slate-100 dark:border-zinc-800 p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden group hover:border-blue-500/50 transition-all duration-500">
        
        {/* Top Gradient Bar */}
        <div className="absolute top-0 start-0 end-0 h-1.5 bg-gradient-to-r from-[#4285F4] via-[#EA4335] to-[#FBBC05] to-[#34A853]"></div>

        {/* Logos Section */}
        <div className="flex items-center gap-3 shrink-0 order-1 md:order-none">
            <div className="relative w-16 h-16 bg-slate-50 dark:bg-zinc-800 rounded-2xl shadow-sm border border-slate-100 dark:border-zinc-700 p-2 flex items-center justify-center transform group-hover:scale-105 transition-transform duration-300">
                <img 
                    src="/Altayeb Logo-10.png" 
                    alt="Al-Tayeb Logo" 
                    className="w-full h-full object-contain"
                />
            </div>

            <div className="text-slate-300 dark:text-zinc-600">
               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
            </div>

            <div className="w-12 h-12 bg-white rounded-xl shadow-sm p-2 flex items-center justify-center border border-slate-100 transform group-hover:scale-105 transition-transform duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="100%" height="100%">
                    <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/>
                    <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/>
                    <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/>
                    <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/>
                </svg>
            </div>
        </div>

        {/* Text & Rating Section */}
        <div className="flex-1 text-center md:text-start order-3 md:order-none">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-800 to-slate-600 dark:from-white dark:to-zinc-300">4.0</span>
                <div className="flex gap-1">
                    {[...Array(4)].map((_, i) => (
                        <Star key={i} className="w-6 h-6 text-yellow-400 fill-yellow-400 drop-shadow-sm" />
                    ))}
                </div>
            </div>
            <h3 className="text-lg font-bold text-slate-700 dark:text-zinc-200">{t('google_review.title')}</h3>
            <p className="text-sm text-slate-400 dark:text-zinc-500">{t('google_review.subtitle')}</p>
        </div>

        {/* Button */}
        <div className="shrink-0 order-2 md:order-none">
            <a
              href="https://share.google/D224yZNLUDLcejhmi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all duration-300 shadow-lg hover:shadow-blue-600/40 hover:-translate-y-1 border border-blue-500"
            >
              {t('google_review.button')}
              <ExternalLink size={18} className="mt-0.5" />
            </a>
        </div>
      </div>
    </motion.div>
  );
}