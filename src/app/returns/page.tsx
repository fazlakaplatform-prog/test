'use client';

import Link from 'next/link';
import { 
  RefreshCw, PackageCheck, AlertOctagon, 
  Ban, Clock, CreditCard, ArrowLeft, 
  CheckCircle, XCircle, PhoneCall, FileText 
} from 'lucide-react';

export default function ReturnsPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-red-950 py-24 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent"></div>
        
        {/* Decorative Blobs */}
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-red-500/5 rounded-full blur-3xl -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white/5 border border-red-500/20 rounded-full">
            <RefreshCw className="w-4 h-4 text-red-400" />
            <span className="text-red-100 text-sm font-medium">ضمان حقوقك</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            سياسة <span className="text-red-400">الاسترجاع والاستبدال</span>
          </h1>
          <p className="text-slate-300 max-w-xl mx-auto">
            رضاك هو أولويتنا. نحن ملتزمون بتوفير تجربة شراء آمنة وعادلة، لذلك وضنا سياسة واضحة لاسترجاع أو استبدال المنتجات.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          
          <div className="grid lg:grid-cols-3 gap-8">
            
            {/* Sidebar Summary */}
            <div className="lg:col-span-1 order-2 lg:order-1 space-y-6">
              
              {/* Timeframe Card */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-slate-700">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center text-red-600">
                    <Clock className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-gray-800 dark:text-white">الإطار الزمني</h3>
                </div>
                <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <div className="flex justify-between items-center border-b border-gray-100 dark:border-slate-700 pb-2">
                    <span>استبدال منتجات</span>
                    <span className="font-bold text-green-600">خلال 14 يوم</span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span>استرجاع نقدي</span>
                    <span className="font-bold text-blue-600">خلال 7 أيام</span>
                  </div>
                </div>
              </div>

              {/* How to Request */}
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 text-white">
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <PhoneCall className="w-5 h-5 text-yellow-500" />
                  كيف تطلب الاسترجاع؟
                </h3>
                <p className="text-slate-300 text-sm mb-4">
                  يمكنك التواصل مع خدمة العملاء مباشرة لبدء طلب استرجاع.
                </p>
                <Link href="/contact" className="flex items-center justify-center gap-2 w-full bg-yellow-500 text-slate-900 py-2.5 rounded-xl font-semibold text-sm hover:bg-yellow-400 transition-colors">
                  تواصل مع الدعم الفني
                </Link>
              </div>

              {/* Warning Note */}
              <div className="bg-yellow-50 dark:bg-yellow-900/10 border-l-4 border-yellow-500 p-4 rounded-r-xl">
                 <div className="flex gap-3">
                    <AlertOctagon className="w-5 h-5 text-yellow-600 flex-shrink-0" />
                    <p className="text-sm text-yellow-700 dark:text-yellow-200">
                      يرجى الاحتفاظ بجميع التغليفات الأصلية والفواتير؛ حيث تعتبر شرطاً أساسياً لقبول طلب الاسترجاع.
                    </p>
                 </div>
              </div>
            </div>

            {/* Content Details */}
            <div className="lg:col-span-2 order-1 lg:order-2 space-y-8">
              
              {/* Conditions for Return */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-slate-700">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                   <CheckCircle className="w-6 h-6 text-green-500" />
                   شروط القبول
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mb-6">لضمان قبول طلب الاسترجاع أو الاستبدال، يجب أن تتوفر الشروط التالية:</p>
                
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    'أن يكون المنتج في حالته الأصلية (غير مستخدم)',
                    'وجود الكرتون والتغليف الأصلي سليم',
                    'إرفاق الفاتورة الضريبية الأصلية',
                    'عدم وجود خدوش أو تلف ناتج عن الاستخدام',
                    'إعادة جميع الملحقات والمفاتيح إن وجدت',
                    'الإبلاغ خلال المدة المحددة (14 يوم)'
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 bg-green-50 dark:bg-green-900/10 p-3 rounded-xl">
                       <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                       <span className="text-sm text-gray-700 dark:text-gray-200">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Non-Returnable Items */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-slate-700">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                   <Ban className="w-6 h-6 text-red-500" />
                   منتجات لا تقبل الاسترجاع
                </h2>
                
                <div className="bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 rounded-xl p-6">
                  <ul className="space-y-3 text-gray-700 dark:text-gray-200">
                    {[
                      'المنتجات المصنعة حسب الطلب (مكاتب بمقاسات خاصة، ألوان مخصصة).',
                      'المنتجات المخفضة أو المعروضة في قسم "التصفية".',
                      'المنتجات التي تم تركيبها أو استخدامها.',
                      'الخزن الحديدية التي تم فتحها بمفاتيحها.'
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                         <XCircle className="w-4 h-4 text-red-500 mt-1 flex-shrink-0" />
                         <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Refund Process */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-slate-700">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  خطوات عملية الاسترجاع
                </h2>
                
                <div className="space-y-6 relative before:absolute before:top-0 before:right-6 before:w-px before:h-full before:bg-gray-200 dark:before:bg-slate-700">
                  
                  {/* Step 1 */}
                  <div className="relative flex gap-4 items-start pr-12">
                     <div className="absolute right-0 w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center text-slate-900 font-bold z-10">1</div>
                     <div className="pt-2">
                        <h3 className="font-bold text-gray-800 dark:text-white mb-1">التواصل والطلب</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">الاتصال بخدمة العملاء وتقديم سبب الاسترجاع وبيانات الطلب.</p>
                     </div>
                  </div>

                  {/* Step 2 */}
                  <div className="relative flex gap-4 items-start pr-12">
                     <div className="absolute right-0 w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center text-slate-900 font-bold z-10">2</div>
                     <div className="pt-2">
                        <h3 className="font-bold text-gray-800 dark:text-white mb-1">الفحص والمعاينة</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">يقوم مندوبنا بمعاينة المنتج في موقعك للتأكد من مطابقته للشروط.</p>
                     </div>
                  </div>

                  {/* Step 3 */}
                  <div className="relative flex gap-4 items-start pr-12">
                     <div className="absolute right-0 w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center text-slate-900 font-bold z-10">3</div>
                     <div className="pt-2">
                        <h3 className="font-bold text-gray-800 dark:text-white mb-1">الاستلام والإعادة</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">في حال الموافقة، يقوم المندوب باستلام المنتج وتغليفه وإعادته للمخزن.</p>
                     </div>
                  </div>

                  {/* Step 4 */}
                  <div className="relative flex gap-4 items-start pr-12">
                     <div className="absolute right-0 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-bold z-10">
                        <CreditCard className="w-5 h-5" />
                     </div>
                     <div className="pt-2">
                        <h3 className="font-bold text-gray-800 dark:text-white mb-1">استرداد المبلغ</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">يتم استرداد المبلغ خلال 7-14 يوم عمل عن طريق نفس طريقة الدفع أو تحويل بنكي.</p>
                     </div>
                  </div>

                </div>
              </div>

              {/* Fees Note */}
              <div className="bg-blue-50 dark:bg-blue-900/10 rounded-xl p-6 border border-blue-200 dark:border-blue-900/30">
                <h3 className="font-bold text-blue-800 dark:text-blue-200 mb-2">ملاحظة هامة بخصوص الرسوم</h3>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  في حالة الاسترجاع لسبب غير عيب صناعي (مثلاً: تغيير رأي العميل)، يتحمل العميل رسوم الشحن ذهاباً وإياباً. أما في حالة وجود عيب صناعي أو خطأ في الشحنة، فتكون جميع التكاليف على حساب الشركة.
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}