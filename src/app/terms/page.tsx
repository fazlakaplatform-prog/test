'use client';

import Link from 'next/link';
import { 
  FileText, Scale, Gavel, ShieldCheck, Landmark, 
  AlertTriangle, RefreshCw, Truck, ArrowLeft, Lock 
} from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 py-24 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent"></div>
        
        {/* Decorative Blobs */}
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white/5 border border-indigo-500/20 rounded-full">
            <Scale className="w-4 h-4 text-indigo-400" />
            <span className="text-indigo-100 text-sm font-medium">الإطار القانوني</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            الشروط و <span className="text-indigo-400">الأحكام</span>
          </h1>
          <p className="text-slate-300 max-w-xl mx-auto">
            يرجى قراءة هذه الشروط بعناية قبل استخدام موقعنا أو شراء منتجاتنا. استخدامك للموقع يعني موافقتك الكاملة على هذه السياسات.
          </p>
          <p className="text-xs text-slate-500 mt-4">آخر تحديث: يناير 2026</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          
          <div className="grid lg:grid-cols-3 gap-8">
            
            {/* Sidebar Navigation */}
            <div className="lg:col-span-1 order-2 lg:order-1 space-y-6">
              
              {/* Quick Links */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-slate-700 sticky top-24">
                <h3 className="font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-yellow-500" />
                  روابط سريعة
                </h3>
                <div className="flex flex-col gap-3">
                  <Link href="/shipping" className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-500 transition-colors group">
                     <ArrowLeft className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                     سياسة الشحن والتوصيل
                  </Link>
                  <Link href="/returns" className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-500 transition-colors group">
                     <ArrowLeft className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                     سياسة الاسترجاع والضمان
                  </Link>
                   <Link href="/privacy" className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-500 transition-colors group">
                     <ArrowLeft className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                     سياسة الخصوصية
                  </Link>
                </div>
              </div>

              {/* Warning Card */}
              <div className="bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-900/30 rounded-2xl p-6">
                 <div className="flex gap-3">
                    <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0" />
                    <div>
                       <h4 className="font-bold text-yellow-800 dark:text-yellow-200 mb-1">تنبيه هام</h4>
                       <p className="text-xs text-yellow-700 dark:text-yellow-300">
                         تحتفظ شركة "الطيب" بحق تعديل هذه الشروط في أي وقت دون إشعار مسبق. يرجى المراجعة الدورية.
                       </p>
                    </div>
                 </div>
              </div>
            </div>

            {/* Content Sections */}
            <div className="lg:col-span-2 order-1 lg:order-2 space-y-6">
              
              {/* Intro Section */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-slate-700">
                 <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    مرحباً بكم في موقع شركة <strong className="text-gray-900 dark:text-white">"الطيب" للأثاث المكتبي</strong>. تخضع جميع المعاملات والتصفحات على هذا الموقع للشروط والأحكام الموضحة أدناه، وذلك وفقاً لقوانين جمهورية مصر العربية.
                 </p>
              </div>

              {/* Article 1: Definitions */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-slate-700">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                   <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg flex items-center justify-center text-yellow-600 text-sm font-bold">1</div>
                   تعريفات ومصطلحات
                </h2>
                <ul className="space-y-3 text-gray-600 dark:text-gray-300 text-sm pr-4">
                  <li className="list-disc"><strong>"الشركة":</strong> تقصد شركة الطيب للأثاث المكتبي والديكور، الكائن مقرها بالقاهرة.</li>
                  <li className="list-disc"><strong>"العميل":</strong> أي شخص طبيعي أو اعتباري يقوم بالشراء أو التصفح عبر الموقع.</li>
                  <li className="list-disc"><strong>"المنتجات":</strong> تشمل جميع الأثاث المكتبي، الكراسي، الخزن، والاكسسوارات المعروضة.</li>
                  <li className="list-disc"><strong>"الموقع":</strong> المنصة الإلكترونية الرسمية للشركة وجميع صفحاتها.</li>
                </ul>
              </div>

              {/* Article 2: Usage */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-slate-700">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                   <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 text-sm font-bold">2</div>
                   شروط الاستخدام
                </h2>
                <div className="space-y-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                   <p>يلتزم العميل باستخدام الموقع لأغراض مشروعة فقط، ويُحظر القيام بما يلي:</p>
                   <ul className="list-disc pr-6 space-y-2 mt-2">
                      <li>استخدام الموقع بطريقة قد تسبب تعطله أو تضرره.</li>
                      <li>جمع البيانات الشخصية لمستخدمين آخرين دون إذن.</li>
                      <li>نشر أو نقل أي محتوى غير قانوني أو مسيء.</li>
                      <li>محاولة الوصول غير المصرح به لأي جزء من أنظمة الشركة.</li>
                   </ul>
                </div>
              </div>

              {/* Article 3: Products & Prices */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-slate-700">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                   <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center text-green-600 text-sm font-bold">3</div>
                   المنتجات والأسعار
                </h2>
                <div className="space-y-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                   <p>
                     تبذل الشركة قصارى جهدها لعرض الألوان والتفاصيل بدقة، لكننا لا نضمن أن صور المنتجات تعكس الواقع بنسبة 100% بسبب اختلاف شاشات العرض.
                   </p>
                   <p>
                     الأسعار المعروضة بالجنيه المصري هي الأسعار النهائية شاملة الضريبة (ما لم يُذكر خلاف ذلك). تحتفظ الشركة بحق تعديل الأسعار في أي وقت، ويكون السعر المعمول به هو الساري وقت إتمام الطلب.
                   </p>
                </div>
              </div>

              {/* Article 4: Orders & Payment */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-slate-700">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                   <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center text-purple-600 text-sm font-bold">4</div>
                   الطلبات والدفع
                </h2>
                <div className="space-y-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                   <p>
                     يعتبر استلام العميل للمنتج والتوقيع على إيصال الاستلام موافقة نهائية على صحة الشحنة وسلامتها.
                   </p>
                   <p>
                     في حالة الدفع الإلكتروني، تتم المعاملات عبر بوابات دفع آمنة ومعتمدة، ولا تقوم الشركة بتخزين بيانات البطاقة البنكية.
                   </p>
                </div>
              </div>

              {/* Article 5: Warranty & Returns */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-slate-700">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                   <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center text-red-600 text-sm font-bold">5</div>
                   الضمان والاسترجاع
                </h2>
                <div className="space-y-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                   <p>
                     تخضع عمليات الاسترجاع والاستبدال لسياسة الاسترجاع المفصلة في صفحة <Link href="/returns" className="text-yellow-600 hover:underline">سياسة الاسترجاع</Link>.
                   </p>
                   <p>
                     يُلغى الضمان في حالة سوء الاستخدام، التعديل في المنتج، أو الكسر الناتج عن النقل (في حال قام العميل بنقله بنفسه).
                   </p>
                </div>
              </div>

              {/* Article 6: Liability */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-slate-700">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                   <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center text-orange-600 text-sm font-bold">6</div>
                   حدود المسؤولية
                </h2>
                <div className="space-y-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                   <p>
                     لا تتحمل الشركة مسؤولية أي تأخير أو فشل في أداء التزاماتها نتيجة لظروف خارج سيطرتها (القوة القاهرة) كالإضرابات، الكوارث الطبيعية، أو مشاكل شبكة الإنترنت.
                   </p>
                </div>
              </div>

              {/* Article 7: Governing Law */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-slate-700">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                   <div className="w-8 h-8 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center text-slate-600 text-sm font-bold">7</div>
                   القانون الواجب التطبيق
                </h2>
                <div className="space-y-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                   <p>
                     تخضع هذه الشروط وتفسر وفقاً لقوانين جمهورية مصر العربية. في حالة نشوء أي نزاع، تختص محاكم القاهرة بالفصل فيه.
                   </p>
                </div>
              </div>

              {/* Acceptance Footer */}
              <div className="bg-gradient-to-r from-yellow-500 to-amber-500 rounded-2xl p-6 text-center text-slate-900">
                <p className="text-sm font-medium">
                    باستخدامك لهذا الموقع، فإنك تقر بأنك قد قرأت وفهمت ووافقت على جميع الشروط والأحكام المذكورة أعلاه.
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}