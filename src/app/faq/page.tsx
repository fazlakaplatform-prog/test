'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  HelpCircle, Truck, ShieldCheck, CreditCard, 
  Settings, ChevronDown, MessageCircle, Phone, 
  Clock, MapPin, ArrowLeft 
} from 'lucide-react';

// بيانات الأسئلة الشائعة (يمكن نقلها لاحقاً لقاعدة بيانات)
const faqData = [
  {
    category: 'الشحن والتوصيل',
    icon: Truck,
    color: 'blue',
    questions: [
      {
        q: 'هل يتم التوصيل لجميع المحافظات؟',
        a: 'نعم، نوفر خدمة التوصيل لجميع محافظات جمهورية مصر العربية. يتم حساب تكلفة الشحن بناءً على الموقع الجغرافي وحجم الشحنة.'
      },
      {
        q: 'ما هي مدة التسليم المتوقعة؟',
        a: 'بالنسبة للمنتجات المتوفرة بالمخزون، يتم التسليم خلال 3 إلى 5 أيام عمل. للطلبات الخاصة أو التصنيع حسب الطلب، تتراوح المدة من 10 إلى 15 يوم حسب التعقيد.'
      },
      {
        q: 'هل تشمل خدمة التوصيل عملية التركيب؟',
        a: 'نعم، نحن نقدم خدمة "توصيل وتركيب" متكاملة يقوم بها فريق فني متخصص لضمان تركيب الأثاث بشكل صحيح وآمن داخل مكتبكم.'
      }
    ]
  },
  {
    category: 'الضمان والصيانة',
    icon: ShieldCheck,
    color: 'green',
    questions: [
      {
        q: 'ما هي مدة الضمان على منتجاتكم؟',
        a: 'نقدم ضماناً شاملاً يصل إلى 5 سنوات على الهيكل المعدني والخشبي، وسنة كاملة على الأجزاء الكهربائية والميكانيكية (مثل مساند الظهر والرافعات).'
      },
      {
        q: 'ماذا يشمل الضمان بالتحديد؟',
        a: 'يغطي الضمان عيوب التصنيع، تآكل الخامات غير الطبيعي، وأعطال الحركة. لا يغطي الاستخدام الخاطئ أو الكسر الناتج عن الصدمات.'
      },
      {
        q: 'هل تقدمون خدمة صيانة بعد انتهاء الضمان؟',
        a: 'بالتأكيد، لدينا فريق دعم فني دائم يقدم خدمات الصيانة الدورية والإصلاح بأسعار رمزية لعملائنا حتى بعد انتهاء فترة الضمان.'
      }
    ]
  },
  {
    category: 'طرق الدفع',
    icon: CreditCard,
    color: 'purple',
    questions: [
      {
        q: 'ما هي طرق الدفع المتاحة؟',
        a: 'نقبل الدفع نقداً عند الاستلام، التحويل البنكي، والدفع بجميع بطاقات الائتمان (Visa - Mastercard). كما نوفر أنظمة تقسيط من خلال شركائنا البنكيين.'
      },
      {
        q: 'هل يمكن الدفع على مراحل؟',
        a: 'نظم للشركات والجهات الحكومية، نقدم أنظمة دفع مرنة تشمل دفع مقدم وتسديد الباقي بعد التركيب والاستلام، أو تقسيط المبلغ حسب الاتفاقية التعاقدية.'
      }
    ]
  },
  {
    category: 'الطلبات الخاصة',
    icon: Settings,
    color: 'orange',
    questions: [
      {
        q: 'هل يمكن طلب تصميم مخصص لمكتبي؟',
        a: 'نعم، يتخصص قسم "المشاريع" لدينا في تصميم وتنفيذ أثاث مخصص يناسب مساحتك وهوية شركتك. يمكنكم حجز موعد مع مهندسينا لعرض التصاميم 3D قبل التنفيذ.'
      },
      {
        q: 'هل تتعاملون مع الجهات الحكومية والشركات الكبرى؟',
        a: 'نعم، "الطيب" هي جهة معتمدة لتوريد الأثاث المكتبي للعديد من الوزارات والبنوك والشركات الكبرى. لدينا خبرة واسعة في إجراءات التعاقدات الحكومية والمناقصات.'
      }
    ]
  }
];

// مكون العنصر التفاعلي للسؤال
const AccordionItem = ({ question, answer, isOpen, onClick }: { question: string; answer: string; isOpen: boolean; onClick: () => void }) => {
  return (
    <div className="border-b border-gray-200 dark:border-slate-700 last:border-0">
      <button
        onClick={onClick}
        className="w-full py-5 flex items-center justify-between text-right gap-4 group"
      >
        <div className="flex items-start gap-3">
           <HelpCircle className={`w-5 h-5 mt-1 transition-colors ${isOpen ? 'text-yellow-500' : 'text-gray-400 group-hover:text-yellow-500'}`} />
           <h3 className="font-semibold text-lg text-gray-800 dark:text-white transition-colors">{question}</h3>
        </div>
        <ChevronDown 
          className={`w-5 h-5 text-gray-500 transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180 text-yellow-500' : ''}`} 
        />
      </button>
      <div 
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 pb-5 pr-8 opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{answer}</p>
      </div>
    </div>
  );
};

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  const handleToggle = (index: string) => {
    setOpenIndex(prev => (prev === index ? null : index));
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-yellow-950 py-24 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent"></div>
        
        {/* Decorative Blobs */}
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl -translate-y-1/2 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white/5 border border-yellow-500/20 rounded-full">
            <HelpCircle className="w-4 h-4 text-yellow-400" />
            <span className="text-yellow-100 text-sm font-medium">مركز المساعدة</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            الأسئلة <span className="text-yellow-400">الشائعة</span>
          </h1>
          <p className="text-slate-300 max-w-xl mx-auto">
            هل لديك استفسار؟ ربما تجد إجابتك هنا. جمعنا لكم أكثر الأسئلة شيوعاً حول خدماتنا ومنتجاتنا.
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
                     <h3 className="text-2xl font-bold mb-2">لم تجد إجابتك؟</h3>
                     <p className="text-slate-800/80 mb-6 text-sm">
                        فريق الدعم لدينا جاهز لمساعدتك في أي وقت خلال ساعات العمل.
                     </p>
                     <Link href="/contact" className="block w-full text-center bg-slate-900 text-white py-3 rounded-xl font-semibold hover:bg-slate-800 transition-colors shadow-lg">
                        تواصل معنا الآن
                     </Link>
                  </div>

                  {/* Quick Contact */}
                  <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-100 dark:border-slate-700">
                      <h4 className="font-bold text-gray-800 dark:text-white mb-4">طرق التواصل السريع</h4>
                      
                      <div className="space-y-4">
                         <a href="tel:01278600702" className="flex items-center gap-3 group">
                             <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                                 <Phone size={18} />
                             </div>
                             <div>
                                 <span className="text-xs text-gray-500 block">اتصل بنا</span>
                                 <span className="font-semibold text-gray-800 dark:text-white group-hover:text-yellow-500 transition-colors">01278600702</span>
                             </div>
                         </a>

                         <div className="flex items-center gap-3">
                             <div className="w-10 h-10 bg-green-50 dark:bg-green-900/30 rounded-lg flex items-center justify-center text-green-600">
                                 <Clock size={18} />
                             </div>
                             <div>
                                 <span className="text-xs text-gray-500 block">مواعيد العمل</span>
                                 <span className="font-semibold text-gray-800 dark:text-white text-sm">السبت - الخميس: 9 ص - 10 م</span>
                             </div>
                         </div>

                         <div className="flex items-center gap-3">
                             <div className="w-10 h-10 bg-red-50 dark:bg-red-900/30 rounded-lg flex items-center justify-center text-red-600">
                                 <MapPin size={18} />
                             </div>
                             <div>
                                 <span className="text-xs text-gray-500 block">العنوان</span>
                                 <span className="font-semibold text-gray-800 dark:text-white text-sm">طريق الأوتوستراد، المعادي</span>
                             </div>
                         </div>
                      </div>
                  </div>
               </div>
            </div>

            {/* FAQ List */}
            <div className="lg:col-span-2 order-1 lg:order-2 space-y-8">
              {faqData.map((category, catIdx) => (
                <div key={catIdx} className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden">
                  
                  {/* Category Header */}
                  <div className="bg-gray-50 dark:bg-slate-900/50 px-6 py-4 border-b border-gray-100 dark:border-slate-700 flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      category.color === 'blue' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30' :
                      category.color === 'green' ? 'bg-green-100 text-green-600 dark:bg-green-900/30' :
                      category.color === 'purple' ? 'bg-purple-100 text-purple-600 dark:bg-purple-900/30' :
                      'bg-orange-100 text-orange-600 dark:bg-orange-900/30'
                    }`}>
                      <category.icon size={20} />
                    </div>
                    <h2 className="text-xl font-bold text-gray-800 dark:text-white">{category.category}</h2>
                  </div>

                  {/* Questions List */}
                  <div className="divide-y devide-gray-100 dark:divide-slate-700 px-6">
                    {category.questions.map((item, qIdx) => {
                      const index = `${catIdx}-${qIdx}`;
                      return (
                        <AccordionItem
                          key={index}
                          question={item.q}
                          answer={item.a}
                          isOpen={openIndex === index}
                          onClick={() => handleToggle(index)}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}