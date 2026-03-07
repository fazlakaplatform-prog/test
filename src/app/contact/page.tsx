'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, Loader2, MessageSquare, ExternalLink } from 'lucide-react';
import toast from 'react-hot-toast';
import Link from 'next/link';
import TestimonialsSection from '@/components/TestimonialsSection';
import GoogleReviewCard from '@/components/GoogleReviewCard';
import NewsletterSection from '@/components/NewsletterSection';

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  // بيانات الآراء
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error);
      }

      toast.success('تم إرسال رسالتك بنجاح!');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error: any) {
      toast.error(error.message || 'حدث خطأ');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-yellow-950 py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('/pattern.svg')]"></div>
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent"></div>
        <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-yellow-500/5 rounded-full blur-3xl -translate-y-1/2 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 mb-8 px-6 py-2 bg-white/5 border border-yellow-500/20 rounded-full backdrop-blur-sm animate-fade-in-down">
            <MessageSquare className="w-4 h-4 text-yellow-400" />
            <span className="text-yellow-100 text-sm font-medium tracking-wider">نحن هنا لمساعدتك</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight animate-fade-in">
            تواصل <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-200">معنا</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-light animate-fade-in-up">
            فريقنا المتخصص جاهز للإجابة على استفساراتكم وتقديم الدعم الفني على مدار الساعة
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-5 gap-12 items-start">
            
            {/* Contact Info Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Phone Card */}
              <div className="group bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800 hover:border-yellow-500/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl dark:hover:shadow-yellow-900/20">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-yellow-500/20 text-white group-hover:scale-110 transition-transform duration-300">
                    <Phone size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-white">اتصل بنا</h3>
                </div>
                <div className="grid grid-cols-2 gap-4">
                   {['01278600702', '01080806081', '01144516175', '0223376459'].map((num) => (
                     <a key={num} href={`tel:${num}`} className="text-slate-600 dark:text-slate-300 hover:text-white hover:bg-yellow-500 font-medium transition-all text-sm bg-slate-50 dark:bg-slate-800 p-3 rounded-xl text-center border border-slate-100 dark:border-slate-700 hover:border-yellow-500">
                       {num}
                     </a>
                   ))}
                </div>
              </div>

              {/* Address Card */}
              <div className="group bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800 hover:border-yellow-500/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl dark:hover:shadow-yellow-900/20">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-600 dark:text-slate-300 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30 group-hover:text-blue-600 transition-all duration-300 group-hover:scale-110">
                    <MapPin size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-white">العنوان</h3>
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  طريق الاتوستــراد مباشر بعـد نادي المقاولين ياتجاه المعــــادي أمام منشية نـاصر محطة المطلع
                </p>
                <Link 
                  href="https://share.google/54WCJksWzVRlF5GMV" 
                  target="_blank"
                  className="inline-flex items-center gap-2 text-yellow-600 hover:text-yellow-500 font-medium text-sm group/link"
                >
                  <span>عرض الموقع على الخريطة</span>
                  <ExternalLink size={14} className="group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Hours Card */}
              <div className="group bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800 hover:border-yellow-500/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl dark:hover:shadow-yellow-900/20">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-600 dark:text-slate-300 group-hover:bg-green-100 dark:group-hover:bg-green-900/30 group-hover:text-green-600 transition-all duration-300 group-hover:scale-110">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-1">ساعات العمل</h3>
                    <p className="text-slate-600 dark:text-slate-300 text-sm">السبت - الخميس: 9 ص - 10 م</p>
                  </div>
                </div>
              </div>
              
            </div>

            {/* Form Card */}
            <div className="lg:col-span-3 relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-3xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
              <div className="relative bg-white dark:bg-slate-900 rounded-3xl p-10 shadow-2xl border border-slate-100 dark:border-slate-800">
                
                <div className="mb-10">
                  <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                    أرسل لنا رسالة
                  </h2>
                  <p className="text-slate-500 dark:text-slate-400">
                    سواء كان لديك استفسار عن منتج أو طلب عرض سعر، نحن في انتظارك.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="group">
                      <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">
                        الاسم الكامل
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-5 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all duration-300 placeholder:text-slate-400"
                        placeholder="أدخل اسمك"
                        required
                      />
                    </div>
                    <div className="group">
                      <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">
                        البريد الإلكتروني
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-5 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all duration-300 placeholder:text-slate-400"
                        placeholder="example@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="group">
                    <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">
                      الموضوع
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-5 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all duration-300 placeholder:text-slate-400"
                      placeholder="سبب التواصل"
                      required
                    />
                  </div>

                  <div className="group">
                    <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">
                      الرسالة
                    </label>
                    <textarea
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-5 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all duration-300 resize-none placeholder:text-slate-400"
                      placeholder="اكتب رسالتك هنا بالتفصيل..."
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-gradient-to-r from-yellow-500 to-amber-500 text-slate-900 rounded-2xl font-bold text-lg hover:from-yellow-600 hover:to-amber-600 transition-all disabled:opacity-50 flex items-center justify-center gap-3 shadow-lg shadow-yellow-500/20 hover:shadow-xl hover:shadow-yellow-500/30 active:scale-[0.98] transform"
                  >
                    {loading ? (
                      <Loader2 className="animate-spin" size={24} />
                    ) : (
                      <>
                        <span>إرسال الرسالة</span>
                        <Send size={20} />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <TestimonialsSection testimonials={testimonials} />

      {/* Map & Google Review Section */}
      <section className="pb-24 bg-white dark:bg-slate-900">
         <div className="container mx-auto px-4">
            <div className="mb-12">
                <GoogleReviewCard />
            </div>
            <div className="relative h-[500px] rounded-3xl overflow-hidden border-4 border-slate-100 dark:border-slate-800 shadow-2xl group hover:border-yellow-500 transition-all duration-500">
                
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
         </div>
      </section>

      {/* Newsletter Section */}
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
      `}</style>
    </div>
  );
}