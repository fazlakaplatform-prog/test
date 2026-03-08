'use client';

import { useState } from 'react';
import { Star, Quote, X, MessageSquareMore, BadgeCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// تعريف الواجهة للترجمات
interface Translations {
  badge: string;
  title_part1: string;
  title_part2: string;
  description: string;
  more_button: string;
  verified_text: string;
}

export default function TestimonialsSection({ 
  testimonials, 
  translations 
}: { 
  testimonials: any[];
  translations: Translations;
}) {
  const t = translations; // استخدام الترجمات مباشرة
  const [isOpen, setIsOpen] = useState(false);
  
  const mainTestimonials = testimonials.slice(0, 3);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 80 } }
  } as const;

  const RatingStars = ({ rating = 5 }: { rating?: number }) => (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <motion.div key={i} whileHover={{ scale: 1.2, rotate: 15 }}>
          <Star 
            className={`w-5 h-5 transition-colors duration-300 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-slate-200 dark:text-zinc-600'}`} 
          />
        </motion.div>
      ))}
    </div>
  );

  return (
    <>
      {/* Main Section */}
      <section className="py-24 bg-white dark:bg-zinc-950 overflow-hidden relative">
        
        <div className="absolute top-0 start-0 w-full h-full opacity-30 dark:opacity-20 pointer-events-none overflow-hidden">
            <motion.div 
              animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }} 
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-20 -start-20 w-96 h-96 bg-yellow-400/20 rounded-full blur-[100px]"
            />
            <motion.div 
              animate={{ scale: [1, 1.5, 1], rotate: [0, -90, 0] }} 
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-20 -end-20 w-96 h-96 bg-orange-500/20 rounded-full blur-[100px]"
            />
        </div>

        <div className="container mx-auto px-4 relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center justify-center gap-3 mb-4 px-4 py-2 rounded-full bg-yellow-100 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-700/50 shadow-sm">
                  <Star className="text-yellow-500 fill-yellow-500 w-4 h-4" />
                  <span className="text-sm font-bold text-yellow-700 dark:text-yellow-400">{t.badge}</span>
                  <Star className="text-yellow-500 fill-yellow-500 w-4 h-4" />
              </div>
              <h2 className="text-4xl md:text-5xl font-black mt-2 text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-zinc-400">
                {t.title_part1} <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-orange-500">{t.title_part2}</span>
              </h2>
              <p className="text-slate-500 dark:text-zinc-400 mt-4 max-w-2xl mx-auto text-lg">
                {t.description}
              </p>
            </motion.div>
            
            {testimonials.length > 0 ? (
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
              >
              {mainTestimonials.map((testimonial, idx) => (
                  <motion.div 
                    variants={itemVariants}
                    key={idx} 
                    className="bg-gradient-to-br from-slate-50 to-white dark:from-zinc-900 dark:to-zinc-900/50 p-8 rounded-3xl relative shadow-xl border border-slate-100 dark:border-zinc-800 hover:border-yellow-400/50 transition-all duration-500 group flex flex-col overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />
                  
                    <Quote className="absolute -top-4 -start-4 text-slate-100 dark:text-zinc-800/30 w-32 h-32 -z-10 group-hover:text-yellow-50 dark:group-hover:text-yellow-900/10 transition-colors duration-500 rotate-12" />
                  
                    <div className="relative z-10 flex-1 flex flex-col">
                        <div className="flex justify-between items-center mb-6">
                          <RatingStars rating={testimonial.rating || 5} />
                          <Quote className="text-yellow-500/30 w-8 h-8" />
                        </div>

                        <p className="text-slate-700 dark:text-zinc-300 mb-8 leading-loose text-base flex-1 line-clamp-4">
                          &ldquo;{testimonial.text}&rdquo;
                        </p>
                        
                        <div className="flex items-center gap-4 pt-6 mt-auto border-t border-slate-100 dark:border-zinc-800/50">
                          {testimonial.image ? (
                            <img src={testimonial.image} alt={testimonial.name} className="w-14 h-14 rounded-full object-cover shadow-md border-2 border-white dark:border-zinc-700" />
                          ) : (
                            <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg ring-4 ring-yellow-50 dark:ring-yellow-900/20">
                                {testimonial.name.charAt(0)}
                            </div>
                          )}
                          <div>
                              <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-lg">
                                  {testimonial.name} 
                                  <BadgeCheck size={16} className="text-blue-500 shrink-0" />
                              </h4>
                              <p className="text-sm text-slate-500 dark:text-zinc-400">{testimonial.role}</p>
                          </div>
                        </div>
                    </div>
                  </motion.div>
              ))}
              </motion.div>
            ) : (
              <div className="text-center text-gray-400 py-10">No testimonials available</div>
            )}

            {testimonials.length > 3 && (
            <motion.div 
              initial={{ opacity: 0 }} 
              whileInView={{ opacity: 1 }} 
              transition={{ delay: 0.8 }}
              className="text-center mt-16"
            >
                <button 
                  onClick={() => setIsOpen(true)}
                  className="group relative px-10 py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-bold text-lg shadow-xl hover:shadow-yellow-500/25 hover:-translate-y-1 transition-all duration-300 flex items-center gap-3 mx-auto overflow-hidden"
                >
                    <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-yellow-500 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    <span className="relative z-10 flex items-center gap-2">
                        <MessageSquareMore size={22} className="group-hover:animate-bounce" />
                        {t.more_button}
                    </span>
                </button>
            </motion.div>
            )}
        </div>
      </section>

      {/* Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/40 dark:bg-black/70 backdrop-blur-sm z-40"
              onClick={() => setIsOpen(false)}
            />

            <motion.div 
              initial={{ x: '-100%', opacity: 0.5 }} // تغيير لليسار (Start)
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '-100%', opacity: 0.5 }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              /* تغيير end-0 إلى start-0 ليظهر في اليسار للإنجليزي واليمين للعربي */
              className="fixed top-0 start-0 bottom-0 w-full sm:max-w-md md:max-w-lg bg-white dark:bg-zinc-950 shadow-2xl z-50 flex flex-col border-e border-slate-100 dark:border-zinc-800"
            >
                {/* Header */}
                <div className="p-6 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md border-b border-slate-100 dark:border-zinc-800 sticky top-0 z-20 shadow-sm flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="bg-white dark:bg-zinc-900 p-1.5 rounded-lg shadow-sm border dark:border-zinc-700">
                          <img 
                              src="/Altayeb Logo-10.png" 
                              alt="Al-Tayeb Logo" 
                              className="w-9 h-9 object-contain"
                          />
                        </div>
                        
                        <div className="h-8 w-px bg-slate-200 dark:bg-zinc-700"></div>

                        <div className="flex flex-col justify-center">
                             <span className="text-[10px] text-slate-500 dark:text-zinc-400 uppercase tracking-wider font-bold">Verified by</span>
                             <span className="text-base font-bold text-[#4285F4] flex items-center gap-1">
                               Google 
                               <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="16" height="16">
                                <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/>
                                <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/>
                                <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/>
                                <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/>
                               </svg>
                             </span>
                        </div>
                    </div>
                    <button 
                        onClick={() => setIsOpen(false)} 
                        className="text-slate-400 hover:text-white hover:bg-red-500 transition-colors p-2.5 rounded-full bg-slate-100 dark:bg-zinc-800"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* List */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {testimonials.map((testimonial, idx) => (
                        <motion.div 
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          key={idx} 
                          className="bg-slate-50/80 dark:bg-zinc-900/50 p-6 rounded-2xl border border-slate-100 dark:border-zinc-800 hover:shadow-lg hover:border-yellow-400/30 transition-all duration-300 group"
                        >
                            <div className="flex justify-between items-start mb-4">
                              <RatingStars rating={testimonial.rating || 5} />
                              <Quote className="text-slate-200 dark:text-zinc-700 w-6 h-6 group-hover:text-yellow-200 dark:group-hover:text-yellow-900/30 transition-colors" />
                            </div>
                            
                            <p className="text-slate-600 dark:text-zinc-300 text-sm leading-relaxed mb-6">
                                &ldquo;{testimonial.text}&rdquo;
                            </p>
                            
                            <div className="flex items-center gap-3 pt-4 border-t border-slate-200 dark:border-zinc-800">
                                {testimonial.image ? (
                                  <img src={testimonial.image} alt={testimonial.name} className="w-10 h-10 rounded-full object-cover" />
                                ) : (
                                  <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-inner">
                                      {testimonial.name.charAt(0)}
                                  </div>
                                )}
                                <div className="flex-1">
                                    <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1">
                                      {testimonial.name}
                                      <BadgeCheck size={14} className="text-blue-500" />
                                    </h4>
                                    <p className="text-xs text-slate-500 dark:text-zinc-400">{testimonial.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
                
                {/* Footer */}
                <div className="p-5 border-t border-slate-100 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 text-center">
                    <div className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-full text-xs font-medium">
                        <BadgeCheck size={14} />
                        {t.verified_text}
                    </div>
                </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}