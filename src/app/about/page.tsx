import { Target, Eye, Users, Award, MapPin, ExternalLink, Clock, Phone, Package, Briefcase, Smile, ShieldCheck, Gem, CheckCircle, Palette, Truck } from 'lucide-react';
import Link from 'next/link';
import TestimonialsSection from '@/components/TestimonialsSection';
import GoogleReviewCard from '@/components/GoogleReviewCard';
import NewsletterSection from '@/components/NewsletterSection';

export default function AboutPage() {

  // بيانات الآراء لتمريرها للمكون
  const testimonials = [
    { name: "م. خالد العمري", role: "مدير تنفيذي - شركة تقنية", text: "المكتب التنفيذي الذي تم توريدة لشركتنا يعكس الاحترافية بشكل كامل. الخشب متين جداً والتوصيل كان سريعاً.", rating: 5 },
    { name: "سارة محمود", role: "مديرة موارد بشرية", text: "طلبنا 20 كرسي مكتب لموظفين القسم، الكراسي مريحة جداً للجلوس الطويل وداعمة للظهر.", rating: 5 },
    { name: "محمد حسن", role: "صيدلي", text: "أثاث صيدليتي الجديدة بالكامل من عندكم. الخامات قوية ومضادة للرطوبة.", rating: 5 },
    { name: "أحمد السيد", role: "مدرس جامعي", text: "غرفة الدراسة المنزلية صارت جنة بفضل المكتب والكرسي اللي جبته.", rating: 5 },
    { name: "شركة الفجر للمقاولات", role: "قطاع أعمال", text: "تعاملنا معاهم في تأثيث المقر الرئيسي. الالتزام بالمواعيد كان ممتاز.", rating: 5 },
    { name: "منى عبد الرحمن", role: "مصممة ديكور", text: "أتعامل معاهم باستمرار في مشاريع عملائي. التنوع في الألوان والخامات بيساعدني اوصل رؤيتي.", rating: 5 },
    { name: "ياسر عبد الله", role: "محامٍ", text: "المكتب القانوني الخاص فيا خلى شكله مهيب قدام العملاء. الخشب الزان فعلاً فخم.", rating: 5 },
    { name: "نورهان عادل", role: "طبيبة", text: "أثاث العيادة كان محط تقدير المرضى. الكنبات في غرفة الانتظار مريحة جداً.", rating: 4 },
    { name: "شركة النور للتجارة", role: "قطاع أعمال", text: "قمنا بتجديد فرعنا الرئيسي بالكامل. فريق العمل محترم جداً.", rating: 5 },
    { name: "عبد الرحمن سليمان", role: "مهندس مدني", text: "الطاولة المهندس اللي اشتريتها متينة وبتتحمل الشدة.", rating: 5 },
    { name: "إيمان فوزي", role: "ربة منزل", text: "غرفة المعيشة أصبحت مكاننا المفضل. الجودة ممتازة والأقمشة فخمة جداً.", rating: 5 },
    { name: "م. هشام رمزي", role: "مدير مصنع", text: "تأثيث المصنع كان تحدي، لكن فريق الطيب وفر لنا حلول عملية ومتينة.", rating: 5 },
    { name: "ليلى محمد", role: "مديرة بنك", text: "المكتب التنفيذي الخاص بي جاء مطابقاً للصورة تماماً.", rating: 5 },
    { name: "عمرو زكي", role: "مقدم برامج", text: "أثاث ستوديو التصوير كان needs متين وعصري في نفس الوقت.", rating: 4 },
    { name: "محمد أبو العلا", role: "تاجر جملة", text: "التعامل كان سلس جداً والأسعار ممتازة مقارنة بالسوق.", rating: 5 },
    { name: "نجلاء محمود", role: "مديرة مدرسة", text: "أثاث الإدارة الجديد أعطى انطباعاً رائعاً لأولياء الأمور.", rating: 5 },
    { name: "أحمد شلبي", role: "مستشار مالي", text: "البوفيه والترابيزات في مكتب الاستقبال ضافت لمسة أناقة.", rating: 5 },
    { name: "سلمى خالد", role: "مترجمة", text: "الكرسي اللي جبته غير حياتي. كنت بعاني من وجع ظهر، دلوقتي بجلس ساعات مترجمش من غير تعب.", rating: 5 },
    { name: "شركة الشروق", role: "قطاع أعمال", text: "قاموا بتصنيع دواليب ملفات مخصصة لنا. التنفيذ كان دقيق جداً.", rating: 5 },
    { name: "طارق النجار", role: "طبيب أسنان", text: "الكرسي الخاص بالاستقبال والطاولات الجانبية عملية جداً.", rating: 4 },
    { name: "هند السادات", role: "سيدة أعمال", text: "مكتبي الجديد يليق بمقام الشركة. التصميم عصري والخامات راقية.", rating: 5 },
    { name: "علي جابر", role: "صحفي", text: "المكتب المنزلي اللي اتعمللي مريح جداً وساعدني أشتغل بهدوء.", rating: 5 },
    { name: "ماجدة عبد الله", role: "مديرة فندق", text: "أثاث اللوبي والاستقبال كان نقطة تحول في شكل الفندق.", rating: 5 },
    { name: "المهندس هاني", role: "مقاول", text: "أثاث موقعنا الجديد جاء قوي ومتين.", rating: 5 },
    { name: "رنا عادل", role: "مصممة أزياء", text: "الأتوبيه والرفوف اللي طلبتها نظمت الشغل دي البراندة.", rating: 5 },
    { name: "د. يوسف كمال", role: "أستاذ جامعي", text: "المكتبة الخشبية اللي في مكتبي بالبيت روعة.", rating: 5 },
    { name: "شادي منير", role: "مبرمج", text: "كرسي الكمبيوتر مريح جداً للظهر، خاصة إني بقعد ساعات طويلة.", rating: 5 },
    { name: "ميرفت حسين", role: "مديرة موارد", text: "التجربة معاكم كانت سلسة من الأول للأخير.", rating: 5 },
    { name: "عمرو عبد الحميد", role: "محاسب", text: "المكتب المحاسبي طلع عملي جداً.", rating: 4 },
    { name: "منال عبد العزيز", role: "مديرة فرع", text: "التجهيز الكامل للفرع الجديد كان سريع ومميز.", rating: 5 },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden">
      
      {/* Hero Section - Luxury Style */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-yellow-950 py-32 overflow-hidden">
        {/* Luxury Patterns */}
        <div className="absolute inset-0 opacity-5 bg-[url('/pattern.svg')]"></div>
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent"></div>
        
        {/* Glow Effects */}
        <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-yellow-500/5 rounded-full blur-3xl -translate-y-1/2 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 mb-8 px-6 py-2 bg-white/5 border border-yellow-500/20 rounded-full backdrop-blur-sm animate-fade-in-down">
            <Gem className="w-4 h-4 text-yellow-400" />
            <span className="text-yellow-100 text-sm font-medium tracking-wider">الأثاث المكتبي الفاخر</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight leading-tight animate-fade-in">
            صُنع <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-200">بالخبرة</span>،<br />
            تميز <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-200">بالجودة</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-light animate-fade-in-up">
            منذ عام 2009، نرتقي بمفهوم البيئة المكتبية، لنقدم لكم تحفاً فنية تجمع بين الفخامة الملكية والعملية العصرية، لنصنع معاً قصة نجاح تبقى عبر الزمن.
          </p>
        </div>
      </section>

      {/* Story Section - Enhanced Typography */}
      <section className="py-24 relative bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="relative z-10 pl-8 border-l-4 border-yellow-500">
                <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-10">
                  قصة إرث وتميز
                </h2>
                <div className="space-y-6 text-lg text-slate-600 dark:text-slate-300 leading-loose">
                  <p>
                    انطلقت رحلة "الطيب" من رؤية طموحة تهدف إلى إعادة تعريف مفهوم الأثاث المكتبي في المنطقة العربية. لم نكن نسعى لبيع مكاتب ومقاعد فقط، بل كانت غايتنا خلق بيئات عمل تلهم القادة وتحتضن الإبداع.
                  </p>
                  <p>
                    نؤمن بأن الفخامة ليست مجرد مظهر خارجي، بل هي دمج متقن بين خامات عالمية فاخرة، وتصاميم هندسية تراعي جسد الإنسان، وتفاصيل تنبض بالحياة في كل زاوية.
                  </p>
                  <p className="font-medium text-slate-800 dark:text-white">
                    اليوم، نفخر بأننا الشريك الأول للوزارات، البنوك الكبرى، والشركات القيادية، لنكون جزءاً من قصص نجاحهم التي امتدت لأكثر من 15 عاماً.
                  </p>
                </div>
              </div>
            </div>
            
            {/* Visual Experience Card */}
            <div className="relative group order-1 lg:order-2 h-full min-h-[500px]">
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 via-amber-500 to-yellow-600 rounded-3xl transform rotate-3 group-hover:rotate-0 transition-transform duration-500 shadow-xl"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl transform group-hover:scale-95 transition-transform duration-500 shadow-2xl"></div>
              
              <div className="relative h-full flex flex-col justify-center items-center p-12 text-center rounded-3xl border border-slate-700">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('/pattern.svg')] opacity-5 rounded-3xl"></div>
                
                <div className="z-10">
                   <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-2xl mb-8 shadow-lg shadow-yellow-500/30 animate-float">
                      <Award className="w-10 h-10 text-white" />
                   </div>
                   <div className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-yellow-300 to-yellow-600 mb-2">15+</div>
                   <div className="text-2xl font-bold text-white mb-4">عاماً من التميز</div>
                   <div className="w-24 h-1 bg-yellow-500/50 mx-auto rounded-full"></div>
                   <p className="text-slate-400 mt-6">تأسست الشركة عام 2009</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us - New Section */}
      <section className="py-24 bg-slate-100 dark:bg-slate-800/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
              لماذا تختار <span className="text-yellow-500">الطيب</span>؟
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
               نقدم تجربة شراء استثنائية تبدأ من الفكرة وتنتهي بتحقيق حلمك
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
             {[
               { icon: Gem, title: 'خامات مستوردة', desc: 'نختار أجود الأخشاب والمعادن والجلود الطبيعية من أرقى الموردين العالميين' },
               { icon: Palette, title: 'تصاميم حصرية', desc: 'فريق من المصممين المبدعين لتنفيذ أثاث يعكس هوية مؤسستك بأسلوب فريد' },
               { icon: ShieldCheck, title: 'ضمان شامل', desc: 'نقدم ضماناً ممتداً يصل إلى 5 سنوات على جميع منتجاتنا المقاومة للعوامل' },
               { icon: Users, title: 'فريق دعم متكامل', desc: 'استشارات فنية متواصلة وخدمة عملاء تعمل على مدار الساعة لراحتكم' },
               { icon: Truck, title: 'توصيل وتركيب', desc: 'نوفر خدمة التوصيل والتركيب الاحترافي في جميع أنحاء المملكة' },
               { icon: CheckCircle, title: 'أسعار تنافسية', desc: 'جودة عالمية بأسعار محلية مدروسة تناسب الميزانيات المختلفة' },
             ].map((item, i) => (
               <div key={i} className="group bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm hover:shadow-2xl dark:hover:shadow-yellow-900/20 transition-all duration-500 border border-transparent hover:border-yellow-500/50 transform hover:-translate-y-2">
                 <div className="w-14 h-14 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl flex items-center justify-center mb-6 text-yellow-600 group-hover:bg-yellow-500 group-hover:text-white transition-all duration-300 shadow-inner">
                   <item.icon size={24} />
                 </div>
                 <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3">{item.title}</h3>
                 <p className="text-slate-500 leading-relaxed">{item.desc}</p>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section - Added Here */}
      <TestimonialsSection testimonials={testimonials} />

      {/* Stats Section */}
      <section className="py-24 relative overflow-hidden bg-slate-900">
        <div className="absolute inset-0 opacity-10 bg-[url('/grid-pattern.svg')]"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-yellow-900/10 to-transparent pointer-events-none"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-2">إنجازات نفتخر بها</h2>
            <div className="w-24 h-1 bg-yellow-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: '500+', label: 'منتج حصري', icon: Package },
              { number: '1000+', label: 'عميل سعيد', icon: Smile },
              { number: '50+', label: 'مشروع حكومي', icon: Briefcase },
              { number: '15+', label: 'سنة خبرة', icon: Clock },
            ].map((stat, i) => (
              <div key={i} className="group p-8 border border-slate-800 rounded-2xl bg-slate-800/30 backdrop-blur hover:border-yellow-500/50 transition-all duration-500 hover:bg-slate-800/60">
                <div className="flex justify-center mb-4">
                   <div className="w-16 h-16 bg-yellow-500/10 rounded-2xl flex items-center justify-center border border-yellow-500/20 group-hover:bg-yellow-500 transition-colors duration-300 transform group-hover:scale-110">
                     <stat.icon className="w-8 h-8 text-yellow-400 group-hover:text-slate-900 transition-colors" />
                   </div>
                </div>
                <div className="text-5xl font-black text-white mb-2 group-hover:text-yellow-400 transition-colors drop-shadow-[0_0_10px_rgba(250,204,21,0.3)]">
                  {stat.number}
                </div>
                <div className="text-slate-400 font-medium uppercase tracking-wider text-sm">{stat.label}</div>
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
              ابحث عنا
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              موقعنا الاستراتيجي في قلب القاهرة يسهل عليك زيارتنا
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-8 items-stretch mb-12">
            
            {/* Real Map Iframe */}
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

                <div className="absolute top-6 right-6 z-10">
                    <Link 
                      href="https://share.google/54WCJksWzVRlF5GMV" 
                      target="_blank"
                      className="inline-flex items-center gap-2 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium px-5 py-2.5 rounded-xl shadow-lg hover:bg-yellow-500 hover:text-slate-900 transition-colors text-sm"
                    >
                        <ExternalLink size={16} />
                        فتح في خرائط جوجل
                    </Link>
                </div>
            </div>

            {/* Contact Details */}
            <div className="lg:col-span-2 flex flex-col gap-5">
                
                <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 flex-1 hover:shadow-lg transition-all group">
                    <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-blue-600 flex-shrink-0 group-hover:scale-110 transition-transform">
                            <MapPin size={24} />
                        </div>
                        <div>
                            <h4 className="text-lg font-bold text-slate-800 dark:text-white mb-1">العنوان</h4>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
                                طريق الاتوستــراد مباشر بعـد نادي المقاولين ياتجاه المعــــادي أمام منشية نـاصر محطة المطلع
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
                            <h4 className="text-lg font-bold text-slate-800 dark:text-white mb-1">ساعات العمل</h4>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
                                السبت - الخميس: 9 صباحاً - 10 مساءً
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
                            <h4 className="text-lg font-bold text-slate-900 mb-2">للاتصال المباشر</h4>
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
          
          {/* Google Review Card - Added Here */}
          <GoogleReviewCard />
        </div>
      </section>

      {/* Newsletter Section - Added Here */}
      <NewsletterSection />

      {/* Custom CSS for Animations */}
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