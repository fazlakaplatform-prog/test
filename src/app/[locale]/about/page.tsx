'use client';

import { Target, Eye, Users, Award, MapPin, ExternalLink, Clock, Phone, Package, Briefcase, Smile, ShieldCheck, Gem, CheckCircle, Palette, Truck } from 'lucide-react';
import Link from 'next/link';
import TestimonialsSection from '@/components/TestimonialsSection';
import GoogleReviewCard from '@/components/GoogleReviewCard';
import NewsletterSection from '@/components/NewsletterSection';
import { useI18n } from '@/i18n/client';

export default function AboutPage() {
  // تمت إزالة التعليق @ts-expect-error لأن تعريف t كـ any يحل المشكلة دون الحاجة لتعليق
  const t: any = useI18n();

  const testimonials = [
    { name: t('about_page.testimonials_list.0.name'), role: t('about_page.testimonials_list.0.role'), text: t('about_page.testimonials_list.0.text'), rating: 5 },
    { name: t('about_page.testimonials_list.1.name'), role: t('about_page.testimonials_list.1.role'), text: t('about_page.testimonials_list.1.text'), rating: 5 },
    { name: t('about_page.testimonials_list.2.name'), role: t('about_page.testimonials_list.2.role'), text: t('about_page.testimonials_list.2.text'), rating: 5 },
    { name: t('about_page.testimonials_list.3.name'), role: t('about_page.testimonials_list.3.role'), text: t('about_page.testimonials_list.3.text'), rating: 5 },
    { name: t('about_page.testimonials_list.4.name'), role: t('about_page.testimonials_list.4.role'), text: t('about_page.testimonials_list.4.text'), rating: 5 },
  ];

  const testimonialTranslations = {
    badge: t('about_page.testimonials.badge'),
    title_part1: t('about_page.testimonials.title_part1'),
    title_part2: t('about_page.testimonials.title_part2'),
    description: t('about_page.testimonials.description'),
    more_button: t('about_page.testimonials.more_button'),
    verified_text: t('about_page.testimonials.verified_text'),
  };

  const features = [
    { icon: Gem, titleKey: 'materials', descKey: 'materials' },
    { icon: Palette, titleKey: 'designs', descKey: 'designs' },
    { icon: ShieldCheck, titleKey: 'warranty', descKey: 'warranty' },
    { icon: Users, titleKey: 'support', descKey: 'support' },
    { icon: Truck, titleKey: 'delivery', descKey: 'delivery' },
    { icon: CheckCircle, titleKey: 'prices', descKey: 'prices' },
  ];

  const stats = [
    { key: 'products', icon: Package },
    { key: 'clients', icon: Smile },
    { key: 'projects', icon: Briefcase },
    { key: 'years', icon: Clock },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-yellow-950 py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[url('/pattern.svg')]"></div>
        <div className="absolute top-0 start-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent"></div>
        
        <div className="absolute top-1/2 start-1/4 w-[600px] h-[600px] bg-yellow-500/5 rounded-full blur-3xl -translate-y-1/2 animate-pulse"></div>
        <div className="absolute bottom-0 end-0 w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 mb-8 px-6 py-2 bg-white/5 border border-yellow-500/20 rounded-full backdrop-blur-sm animate-fade-in-down">
            <Gem className="w-4 h-4 text-yellow-400" />
            <span className="text-yellow-100 text-sm font-medium tracking-wider">{t('about_page.hero_tag')}</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight leading-tight animate-fade-in">
            {t('about_page.hero_title_1')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-200">{t('about_page.hero_title_2')}</span>،<br />
            {t('about_page.hero_title_3')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-200">{t('about_page.hero_title_4')}</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-light animate-fade-in-up">
            {t('about_page.hero_subtitle')}
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 relative bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="relative z-10 ps-8 border-s-4 border-yellow-500">
                <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-10">
                  {t('about_page.story_title')}
                </h2>
                <div className="space-y-6 text-lg text-slate-600 dark:text-slate-300 leading-loose">
                  <p>{t('about_page.story_p1')}</p>
                  <p>{t('about_page.story_p2')}</p>
                  <p className="font-medium text-slate-800 dark:text-white">{t('about_page.story_p3')}</p>
                </div>
              </div>
            </div>
            
            <div className="relative group order-1 lg:order-2 h-full min-h-[500px]">
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 via-amber-500 to-yellow-600 rounded-3xl transform rotate-3 group-hover:rotate-0 transition-transform duration-500 shadow-xl"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl transform group-hover:scale-95 transition-transform duration-500 shadow-2xl"></div>
              
              <div className="relative h-full flex flex-col justify-center items-center p-12 text-center rounded-3xl border border-slate-700">
                <div className="absolute top-0 start-0 w-full h-full bg-[url('/pattern.svg')] opacity-5 rounded-3xl"></div>
                
                <div className="z-10">
                   <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-2xl mb-8 shadow-lg shadow-yellow-500/30 animate-float">
                      <Award className="w-10 h-10 text-white" />
                   </div>
                   <div className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-yellow-300 to-yellow-600 mb-2">{t('about_page.experience_years')}</div>
                   <div className="text-2xl font-bold text-white mb-4">{t('about_page.experience_label')}</div>
                   <div className="w-24 h-1 bg-yellow-500/50 mx-auto rounded-full"></div>
                   <p className="text-slate-400 mt-6">{t('about_page.foundation')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-slate-100 dark:bg-slate-800/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
              {t('about_page.why_title')} <span className="text-yellow-500">{t('navbar.home') === 'Home' ? 'Al-Tayeb' : 'الطيب'}</span>؟
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
               {t('about_page.why_subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
             {features.map((item, i) => (
               <div key={i} className="group bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm hover:shadow-2xl dark:hover:shadow-yellow-900/20 transition-all duration-500 border border-transparent hover:border-yellow-500/50 transform hover:-translate-y-2">
                 <div className="w-14 h-14 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl flex items-center justify-center mb-6 text-yellow-600 group-hover:bg-yellow-500 group-hover:text-white transition-all duration-300 shadow-inner">
                   <item.icon size={24} />
                 </div>
                 <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3">{t(`about_page.features.${item.titleKey}.title`)}</h3>
                 <p className="text-slate-500 leading-relaxed">{t(`about_page.features.${item.descKey}.desc`)}</p>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsSection testimonials={testimonials} translations={testimonialTranslations} />

      {/* Stats Section */}
      <section className="py-24 relative overflow-hidden bg-slate-900">
        <div className="absolute inset-0 opacity-10 bg-[url('/grid-pattern.svg')]"></div>
        <div className="absolute top-0 start-0 w-full h-full bg-gradient-to-b from-yellow-900/10 to-transparent pointer-events-none"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-2">{t('about_page.stats_title')}</h2>
            <div className="w-24 h-1 bg-yellow-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <div key={i} className="group p-8 border border-slate-800 rounded-2xl bg-slate-800/30 backdrop-blur hover:border-yellow-500/50 transition-all duration-500 hover:bg-slate-800/60">
                <div className="flex justify-center mb-4">
                   <div className="w-16 h-16 bg-yellow-500/10 rounded-2xl flex items-center justify-center border border-yellow-500/20 group-hover:bg-yellow-500 transition-colors duration-300 transform group-hover:scale-110">
                     <stat.icon className="w-8 h-8 text-yellow-400 group-hover:text-slate-900 transition-colors" />
                   </div>
                </div>
                <div className="text-5xl font-black text-white mb-2 group-hover:text-yellow-400 transition-colors drop-shadow-[0_0_10px_rgba(250,204,21,0.3)]">
                  {t(`about_page.stats.${stat.key}.number`)}
                </div>
                <div className="text-slate-400 font-medium uppercase tracking-wider text-sm">{t(`about_page.stats.${stat.key}.label`)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
              {t('about_page.location_title')}
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              {t('about_page.location_subtitle')}
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-8 items-stretch mb-12">
            
            <div className="lg:col-span-3 relative h-[500px] rounded-3xl overflow-hidden shadow-2xl group border-4 border-slate-100 dark:border-slate-800 hover:border-yellow-500 transition-all duration-500">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3453.8877927657786!2d31.27081647428645!3d30.040076818779927!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583f5cb8249f0f%3A0x3e6aa111b797916b!2z2KfZhNi32YrYqCDYrNix2YjYqCDZhNmE2KPYq9in2Ksg2KfZhNmF2YPYqtio2Yo!5e0!3m2!1sen!2seg!4v1772498974494!5m2!1sen!2seg" 
                  width="100%" 
                  height="100%" 
                  style={{border:0}} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 z-0 grayscale dark:grayscale dark:opacity-80 group-hover:grayscale-0 transition-all duration-500"
                ></iframe>

                <div className="absolute top-6 end-6 z-10">
                    <Link 
                      href="https://share.google/54WCJksWzVRlF5GMV" 
                      target="_blank"
                      className="inline-flex items-center gap-2 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium px-5 py-2.5 rounded-xl shadow-lg hover:bg-yellow-500 hover:text-slate-900 transition-colors text-sm"
                    >
                        <ExternalLink size={16} />
                        {t('about_page.open_maps')}
                    </Link>
                </div>
            </div>

            <div className="lg:col-span-2 flex flex-col gap-5">
                
                <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 flex-1 hover:shadow-lg transition-all group">
                    <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-blue-600 flex-shrink-0 group-hover:scale-110 transition-transform">
                            <MapPin size={24} />
                        </div>
                        <div>
                            <h4 className="text-lg font-bold text-slate-800 dark:text-white mb-1">{t('about_page.address_title')}</h4>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
                                {t('about_page.address_text')}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 flex-1 hover:shadow-lg transition-all group">
                    <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center text-green-600 flex-shrink-0 group-hover:scale-110 transition-transform">
                            <Clock size={24} />
                        </div>
                        <div>
                            <h4 className="text-lg font-bold text-slate-800 dark:text-white mb-1">{t('about_page.hours_title')}</h4>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
                                {t('about_page.hours_text')}
                            </p>
                        </div>
                    </div>
                </div>

                 <div className="bg-gradient-to-br from-yellow-400 to-amber-500 p-6 rounded-2xl shadow-xl flex-1 transform hover:scale-[1.02] transition-transform">
                    <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center text-slate-900 flex-shrink-0">
                            <Phone size={24} />
                        </div>
                        <div>
                            <h4 className="text-lg font-bold text-slate-900 mb-2">{t('about_page.contact_direct')}</h4>
                            <div className="grid grid-cols-2 gap-2">
                                <a href="tel:01278600702" className="text-slate-800 hover:text-white font-semibold transition-colors text-sm">01278600702</a>
                                <a href="tel:01080806081" className="text-slate-800 hover:text-white font-semibold transition-colors text-sm">01080806081</a>
                                <a href="tel:01144516175" className="text-slate-800 hover:text-white font-semibold transition-colors text-sm">01144516175</a>
                                <a href="tel:0223376459" className="text-slate-800 hover:text-white font-semibold transition-colors text-sm">0223376459</a>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
          </div>
          
          <GoogleReviewCard />
        </div>
      </section>

      <NewsletterSection />

      <style>{`
        @keyframes fade-in-down {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-down { animation: fade-in-down 0.8s ease-out forwards; }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in { animation: fade-in 1s ease-out forwards; }

        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fade-in-up 1s ease-out 0.3s forwards; opacity: 0; }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float { animation: float 4s ease-in-out infinite; }
      `}</style>
    </div>
  );
}