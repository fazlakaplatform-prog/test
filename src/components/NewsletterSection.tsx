'use client';

import { useState } from 'react';
import { Mail, Send, Sparkles, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function NewsletterSection() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // هنا يمكنك إضافة منطق إرسال البيانات للـ API
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section className="py-24 bg-slate-100 dark:bg-zinc-950 relative overflow-hidden">
        
        {/* عناصر زخرفية في الخلفية */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-pulse-slow"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-400/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 animate-pulse-slow delay-1000"></div>

        <div className="container mx-auto px-4 relative z-10">
            <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-yellow-500 via-amber-500 to-orange-600 rounded-[3rem] p-10 md:p-16 shadow-2xl dark:shadow-yellow-900/30 relative overflow-hidden border border-yellow-400/50"
            >
                {/* أنماط زخرفية داخل البطاقة */}
                <div className="absolute top-0 right-0 w-full h-full opacity-10">
                    <div className="absolute top-10 right-10 w-32 h-32 border-4 border-white rounded-full"></div>
                    <div className="absolute bottom-10 left-10 w-48 h-48 border-4 border-white rounded-full"></div>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
                    
                    {/* النصوص */}
                    <div className="text-center lg:text-right">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-black/10 backdrop-blur-sm rounded-full border border-black/10 text-black text-sm font-bold mb-6">
                            <Sparkles size={16} />
                            النشرة البريدية
                        </div>
                        <h2 className="text-3xl md:text-5xl font-black text-black mb-4 leading-tight">
                            كن أول من يعرف<br/>
                            <span className="text-white drop-shadow-lg">أحدث العروض</span>
                        </h2>
                        <p className="text-black/70 text-lg max-w-md mx-auto lg:mx-0">
                            اشترك الآن في قائمتنا البريدية واحصل على  تحديثات حصرية.
                        </p>
                    </div>

                    {/* الفورم */}
                    <div className="bg-white/20 backdrop-blur-xl p-8 rounded-3xl border border-white/30 shadow-lg">
                        {!isSubmitted ? (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="relative">
                                    <Mail className="absolute top-1/2 right-4 transform -translate-y-1/2 text-slate-400" size={20} />
                                    <input 
                                        type="email" 
                                        placeholder="أدخل بريدك الإلكتروني" 
                                        className="w-full px-14 py-5 rounded-2xl text-slate-800 font-medium bg-white focus:outline-none focus:ring-4 focus:ring-yellow-300 shadow-inner placeholder:text-slate-400 text-right" 
                                        required
                                    />
                                </div>
                                <button 
                                    type="submit" 
                                    className="w-full px-10 py-5 bg-black text-white rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-xl flex items-center justify-center gap-2 transform hover:scale-[1.02] active:scale-95"
                                >
                                    اشتراك الآن
                                    <Send size={20} className="rotate-180" />
                                </button>
                            </form>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-8 text-green-900 text-center">
                                <CheckCircle size={48} className="mb-4 text-green-600" />
                                <h3 className="text-xl font-bold mb-2">تم الاشتراك بنجاح!</h3>
                                <p className="text-green-700">شكراً لك، سنقوم بإرسال التحديثات قريباً.</p>
                            </div>
                        )}
                        <p className="text-center text-black/60 text-xs mt-4">
                            نحن نحترم خصوصيتك. لن نرسل رسائل غير مرغوب فيها.
                        </p>
                    </div>

                </div>
            </motion.div>
        </div>
    </section>
  );
}