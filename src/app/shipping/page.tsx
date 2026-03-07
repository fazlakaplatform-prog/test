'use client';

import Link from 'next/link';
import { 
  Truck, MapPin, Clock, Package, CheckCircle, 
  AlertTriangle, CreditCard, ArrowLeft, Phone 
} from 'lucide-react';

export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-yellow-950 py-24 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent"></div>
        
        {/* Decorative Elements */}
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl -translate-y-1/2"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white/5 border border-yellow-500/20 rounded-full">
            <Truck className="w-4 h-4 text-yellow-400" />
            <span className="text-yellow-100 text-sm font-medium">خدمة توصيل متميزة</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            سياسة <span className="text-yellow-400">الشحن والتوصيل</span>
          </h1>
          <p className="text-slate-300 max-w-xl mx-auto">
            نحرص في "الطيب" على إيصال منتجاتكم بأمان وفي الموعد المحدد، لأننا نعلم أن وقتكم هو أهم استثمار لكم.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          
          <div className="grid lg:grid-cols-3 gap-8">
            
            {/* Sidebar Info */}
            <div className="lg:col-span-1 order-2 lg:order-1 space-y-6">
              
              {/* Quick Info Card */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-slate-700">
                <h3 className="font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-yellow-500" />
                  مواعيد التوصيل
                </h3>
                <div className="space-y-3 text-sm text-gray-600 dark:text-gray-300">
                  <div className="flex justify-between">
                    <span>القاهرة الكبرى:</span>
                    <span className="font-semibold text-green-600">1 - 3 أيام</span>
                  </div>
                  <div className="flex justify-between">
                    <span>المحافظات الأخرى:</span>
                    <span className="font-semibold text-blue-600">3 - 5 أيام</span>
                  </div>
                  <div className="flex justify-between">
                    <span>الطلبات الخاصة:</span>
                    <span className="font-semibold text-orange-600">حسب الاتفاق</span>
                  </div>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="bg-gradient-to-br from-yellow-400 to-amber-500 rounded-2xl p-6 text-slate-900">
                 <h3 className="font-bold mb-4 flex items-center gap-2">
                   <CreditCard className="w-5 h-5" />
                   طرق الدفع
                 </h3>
                 <ul className="space-y-2 text-sm">
                   <li className="flex items-center gap-2">
                     <CheckCircle className="w-4 h-4" />
                     الدفع عند الاستلام
                   </li>
                   <li className="flex items-center gap-2">
                     <CheckCircle className="w-4 h-4" />
                     التحويل البنكي
                   </li>
                   <li className="flex items-center gap-2">
                     <CheckCircle className="w-4 h-4" />
                     تقسيط عبر شركائنا
                   </li>
                 </ul>
              </div>

              {/* Need Help */}
              <div className="bg-slate-100 dark:bg-slate-900 p-6 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700">
                 <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                   هل لديك استفسار عن شحنة؟
                 </p>
                 <Link href="/contact" className="flex items-center justify-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-2.5 rounded-xl font-semibold text-sm hover:opacity-90 transition">
                    <Phone className="w-4 h-4" />
                    تواصل مع الدعم
                 </Link>
              </div>
            </div>

            {/* Content Details */}
            <div className="lg:col-span-2 order-1 lg:order-2 space-y-8">
              
              {/* Section 1: Shipping Steps */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-slate-700">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  خطوات التوصيل
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    { icon: CheckCircle, title: 'تأكيد الطلب', desc: 'بمجرد استلام طلبك، يتصل بك فريقنا لتأكيد التفاصيل والموعد المناسب.' },
                    { icon: Package, title: 'التجهيز والفحص', desc: 'يتم فحص المنتج وتجهيزه في مستودعاتنا لضمان سلامته قبل الشحن.' },
                    { icon: Truck, title: 'النقل الآمن', desc: 'نقل المنتجات باستخدام سيارات مغلقة ومجهزة لحماية الأثاث من الخدوش.' },
                    { icon: MapPin, title: 'التركيب في الموقع', desc: 'فريقنا يقوم بتركيب الأثاث في مكتبك وازالة التعبئة بعد الانتهاء.' },
                  ].map((step, idx) => (
                    <div key={idx} className="flex gap-4 group">
                      <div className="w-12 h-12 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl flex items-center justify-center text-yellow-600 flex-shrink-0 group-hover:bg-yellow-500 group-hover:text-white transition-colors">
                        <step.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-800 dark:text-white mb-1">{step.title}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 2: Zones & Pricing */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-slate-700">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  مناطق التوصيل والتكلفة
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-right">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-slate-700">
                        <th className="py-3 px-4 font-bold text-gray-700 dark:text-gray-300">المنطقة</th>
                        <th className="py-3 px-4 font-bold text-gray-700 dark:text-gray-300">مدة التوصيل</th>
                        <th className="py-3 px-4 font-bold text-gray-700 dark:text-gray-300">تكلفة الشحن</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                      <tr className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                        <td className="py-4 px-4 text-gray-800 dark:text-white font-medium">القاهرة و الجيزة</td>
                        <td className="py-4 px-4 text-gray-600 dark:text-gray-300">24 - 48 ساعة</td>
                        <td className="py-4 px-4">
                          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">مجاناً*</span>
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                        <td className="py-4 px-4 text-gray-800 dark:text-white font-medium">المدن الجديدة (القاهرة الجديدة، الشيخ زايد...)</td>
                        <td className="py-4 px-4 text-gray-600 dark:text-gray-300">2 - 3 أيام</td>
                        <td className="py-4 px-4 text-gray-600 dark:text-gray-300">رسوم رمزية</td>
                      </tr>
                      <tr className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                        <td className="py-4 px-4 text-gray-800 dark:text-white font-medium">الإسكندرية والدلتا</td>
                        <td className="py-4 px-4 text-gray-600 dark:text-gray-300">3 - 4 أيام</td>
                        <td className="py-4 px-4 text-gray-600 dark:text-gray-300">يُحدد عند الطلب</td>
                      </tr>
                      <tr className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                        <td className="py-4 px-4 text-gray-800 dark:text-white font-medium">باقي المحافظات</td>
                        <td className="py-4 px-4 text-gray-600 dark:text-gray-300">5 - 7 أيام</td>
                        <td className="py-4 px-4 text-gray-600 dark:text-gray-300">يُحدد عند الطلب</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-gray-400 mt-4">* الشحن المجاني يشمل الطلبات التي تزيد قيمتها عن 5000 جنيه داخل نطاق القاهرة الكبرى.</p>
              </div>

              {/* Section 3: Important Notes */}
              <div className="bg-yellow-50 dark:bg-yellow-900/10 rounded-2xl p-8 border border-yellow-200 dark:border-yellow-900/30">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl text-yellow-600">
                    <AlertTriangle className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-yellow-800 dark:text-yellow-200 mb-3">ملاحظات هامة جداً</h3>
                    <ul className="space-y-2 text-sm text-yellow-700 dark:text-yellow-300 list-disc pr-4">
                      <li>يرجى التأكد من وجود مصعد يعمل أو مدخل واسع لاستقبال المكاتب الكبيرة، وفي حال وجود عقبات (أدراج، باب ضيق) يرجى إبلاغنا مسبقاً.</li>
                      <li>يتم التسليم للأرضي فقط، الصعود لأدوار علوية بدون مصعد قد يتحمل رسوم إضافية للعمالة.</li>
                      <li>ننصح بفحص المنتج أمام المندوب قبل التوقيع على استلام الشحنة.</li>
                      <li>في حال وجود أي تلف، يجب إبلاغنا خلال 24 ساعة من الاستلام.</li>
                    </ul>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}