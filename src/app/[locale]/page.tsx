// app/[locale]/page.tsx
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { 
  ArrowLeft, Award, Users, CheckCircle, 
  MapPin, Phone, Clock, Briefcase, Sparkles, 
  Palette, Sofa, Ruler, Hammer, Settings, 
  Truck, CreditCard, PartyPopper
} from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import NewsSlider from '@/components/NewsSlider';
import PaymentSlider from '@/components/PaymentSlider';
import TestimonialsSection from '@/components/TestimonialsSection';
import GoogleReviewCard from '@/components/GoogleReviewCard';
import NewsletterSection from '@/components/NewsletterSection';

// --- Helper Function ---
function serializeData(data: any) {
  return JSON.parse(JSON.stringify(data));
}

// --- Dictionary for i18n ---
const dictionary = {
  ar: {
    news: [
      { title: "🚚 توصيل مجاني لجميع المحافظات للطلبات فوق 1000 جنيه", link: "/shipping" },
      { title: "⭐ خصم 10% لأول طلب باستخدام كود: WELCOME10", link: "/offers" },
      { title: "📞 دعم فني متاح 24/7", link: "/contact" },
    ],
    hero: {
      badge: "تشكيلة 2024 الحصرية",
      title: "صناعة الفخامة",
      highlight: "بلمسة عصرية",
      desc: "نقدم لكم تشكيلة حصرية من أرقى قطع الأثاث المصممة بعناية فائقة لتناسب الذوق الراقي. اكتشف عالماً جديداً من الراحة والأناقة.",
      cta1: "تسوق الآن",
      cta2: "تواصل معنا",
    },
    stats: [
      { value: "15+", label: "سنة خبرة" },
      { value: "12K+", label: "عميل سعيد" },
      { value: "98%", label: "نسبة الرضا" },
    ],
    philosophy: {
      badge: "فلسفتنا",
      title: "نحن نصنع المستقبل بأيدٍ مصرية",
      desc: "نؤمن بأن الأثاث ليس مجرد أدوات للجلوس، بل هو تعبير عن الهوية والذوق.",
      features: [
        { title: "خامات طبيعية", desc: "خشب زان وجلود طبيعية" },
        { title: "ضمان 5 سنوات", desc: "ضمان جودة شامل" },
      ],
      cardTitle: "تصاميم حصرية",
      cardDesc: "لكل قطعة روح مميزة",
    },
    services: {
      badge: "خدماتنا",
      title: "خدماتنا المتميزة",
      list: [
        { title: "تصميم داخلي", desc: "فريق من المصممين لتحقيق رؤيتك." },
        { title: "قياسات مخصصة", desc: "أثاث مصمم خصيصاً لمساحتك." },
        { title: "تركيب احترافي", desc: "فنيون متخصصون لتركيب آمن." },
        { title: "ضمان وصيانة", desc: "ضمان شامل وصيانة دورية." },
      ],
    },
    promo1: { title: "عروض الصيف الحصرية", desc: "خصومات تصل إلى 40% على غرف النوم والمعيشة", btn: "تسوق العروض الآن" },
    categories: { badge: "تصفح بحرية", title: "أقسامنا الرئيسية", products: "منتج متاح", explore: "استكشف الآن", empty: "لا توجد فئات حالياً" },
    featured: { badge: "الأكثر مبيعاً", title: "منتجات مميزة", viewAll: "عرض الكل", empty: "لا توجد منتجات مميزة حالياً" },
    promo2: { title: "تقسيط حتى 24 شهر!", desc: "استمتع بأثاث أحلامك الآن وادفع لاحقاً مع شركاء النجاح (Valu - Souhoola)" },
    materials: { badge: "جودة الخامات", title: "مواد صناعة عالمية", 
      list: [
        { name: "خشب الزان", desc: "صلابة عالية ومقاوم للرطوبة" },
        { name: "جلد طبيعي", desc: "فخامة تدوم لسنوات" },
        { name: "قماش مخمل", desc: "نعومة فائقة وألوان ثابتة" },
        { name: "معدن مطلي", desc: "متانة للهياكل الثقيلة" },
      ]
    },
    latest: { badge: "جديدنا", title: "وصل حديثاً", viewAll: "عرض الكل", empty: "لا توجد منتجات جديدة" },
    process: { title: "كيف نعمل؟", desc: "رحلة بسيطة ومنظمة لتحقيق حلمك",
      steps: [
        { step: "01", title: "الاستشارة", desc: "نستمع لاحتياجاتك." },
        { step: "02", title: "التصميم", desc: "تصاميم 3D واقعية." },
        { step: "03", title: "التصنيع", desc: "أعلى معايير الجودة." },
        { step: "04", title: "التسليم", desc: "تركيب وضمان شامل." },
      ]
    },
    testimonials: {
      badge: "آراء العملاء",
      title_part1: "ماذا يقول",
      title_part2: "عملاؤنا",
      description: "نفتخر بثقة عملائنا الكرام ونرى أن رضاهم هو نجاحنا الحقيقي",
      more_button: "المزيد من الآراء",
      verified_text: "جميع الآراء تم التحقق منها"
    },
    faq: {
      title: "الأسئلة الشائعة",
      list: [
        { q: "ما هي مدة الضمان؟", a: "نوفر ضمان 5 سنوات شامل على جميع المنتجات ضد عيوب الصناعة." },
        { q: "هل يتم التركيب في المحافظات؟", a: "نعم، لدينا فريق تركيب يغطي جميع محافظات مصر." },
        { q: "ما هي طرق الدفع المتاحة؟", a: "نقبل الدفع نقداً، بالبطاقات الائتمانية، أو التقسيط عبر شركاء النجاح (Valu, Souhoola)." },
      ]
    },
    contact: {
      badge: "تواصل معنا",
      title: "زورونا في مقرنا",
      desc: "موقعنا الاستراتيجي يسهل عليك زيارتنا",
      address: "طريق الاتوستراد مباشر بعد نادي المقاولون اتجاه المعادي",
      hours: "السبت - الخميس: 9 صباحاً - 10 مساءً",
      callTitle: "للاتصال المباشر",
      mapLink: "افتح في خرائط جوجل"
    },
  },
  en: {
    news: [
      { title: "🚚 Free shipping to all governorates for orders over 1000 EGP", link: "/shipping" },
      { title: "⭐ 10% off your first order with code: WELCOME10", link: "/offers" },
      { title: "📞 24/7 Technical Support", link: "/contact" },
    ],
    hero: {
      badge: "Exclusive 2024 Collection",
      title: "Crafting Luxury",
      highlight: "With a Modern Touch",
      desc: "We offer an exclusive collection of the finest furniture pieces designed with extreme care to suit refined tastes. Discover a new world of comfort and elegance.",
      cta1: "Shop Now",
      cta2: "Contact Us",
    },
    stats: [
      { value: "15+", label: "Years Experience" },
      { value: "12K+", label: "Happy Clients" },
      { value: "98%", label: "Satisfaction Rate" },
    ],
    philosophy: {
      badge: "Our Philosophy",
      title: "We Craft the Future with Egyptian Hands",
      desc: "We believe furniture is not just for sitting, but an expression of identity and taste.",
      features: [
        { title: "Natural Materials", desc: "Oak wood and natural leather" },
        { title: "5-Year Warranty", desc: "Comprehensive quality guarantee" },
      ],
      cardTitle: "Exclusive Designs",
      cardDesc: "Each piece has a unique soul",
    },
    services: {
      badge: "Our Services",
      title: "Our Distinguished Services",
      list: [
        { title: "Interior Design", desc: "A team of designers to realize your vision." },
        { title: "Custom Measurements", desc: "Furniture designed specifically for your space." },
        { title: "Professional Installation", desc: "Specialized technicians for safe installation." },
        { title: "Warranty & Maintenance", desc: "Comprehensive warranty and periodic maintenance." },
      ],
    },
    promo1: { title: "Exclusive Summer Offers", desc: "Discounts up to 40% on bedrooms and living rooms", btn: "Shop Offers Now" },
    categories: { badge: "Browse Freely", title: "Our Main Categories", products: "Products available", explore: "Explore Now", empty: "No categories found" },
    featured: { badge: "Best Sellers", title: "Featured Products", viewAll: "View All", empty: "No featured products currently" },
    promo2: { title: "Installments up to 24 months!", desc: "Enjoy your dream furniture now and pay later with (Valu - Souhoola)" },
    materials: { badge: "Material Quality", title: "Global Manufacturing Materials", 
      list: [
        { name: "Oak Wood", desc: "High hardness and moisture resistant" },
        { name: "Natural Leather", desc: "Luxury that lasts for years" },
        { name: "Velvet Fabric", desc: "Super softness and fixed colors" },
        { name: "Coated Metal", desc: "Durability for heavy structures" },
      ]
    },
    latest: { badge: "New Arrivals", title: "Recently Arrived", viewAll: "View All", empty: "No new products" },
    process: { title: "How We Work?", desc: "A simple and organized journey to achieve your dream",
      steps: [
        { step: "01", title: "Consultation", desc: "We listen to your needs." },
        { step: "02", title: "Design", desc: "Realistic 3D designs." },
        { step: "03", title: "Manufacturing", desc: "Highest quality standards." },
        { step: "04", title: "Delivery", desc: "Installation and comprehensive warranty." },
      ]
    },
    testimonials: {
      badge: "Testimonials",
      title_part1: "What Our",
      title_part2: "Clients Say",
      description: "We pride ourselves on our customers' trust and see their satisfaction as our true success",
      more_button: "More Reviews",
      verified_text: "All reviews are verified"
    },
    faq: {
      title: "FAQ",
      list: [
        { q: "What is the warranty period?", a: "We provide a 5-year comprehensive warranty on all products against manufacturing defects." },
        { q: "Is installation available in governorates?", a: "Yes, we have an installation team covering all governorates of Egypt." },
        { q: "What payment methods are available?", a: "We accept cash, credit cards, or installment via (Valu, Souhoola)." },
      ]
    },
    contact: {
      badge: "Contact Us",
      title: "Visit Our Headquarters",
      desc: "Our strategic location makes it easy for you to visit us",
      address: "Autostrad Road directly after El Moqawloon Club, Maadi Direction",
      hours: "Saturday - Thursday: 9 AM - 10 PM",
      callTitle: "Direct Call",
      mapLink: "Open in Google Maps"
    },
  }
};

// --- Page Component ---
export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  // Fix: Type casting to ensure TypeScript knows 'locale' is a valid key
  const t = dictionary[locale as keyof typeof dictionary] || dictionary.ar; 
  const isAr = locale === 'ar';

  // جلب البيانات
  let categories: any[] = [];
  let featuredProducts: any[] = [];
  let featuredPackages: any[] = [];
  let latestProducts: any[] = [];

  try {
    [categories, featuredProducts, featuredPackages, latestProducts] = await Promise.all([
      prisma.category.findMany({ include: { _count: { select: { products: true } } }, take: 6 }).catch(() => []),
      prisma.product.findMany({ where: { featured: true }, include: { variants: true, category: true }, take: 4 }).catch(() => []),
      prisma.package.findMany({ where: { featured: true }, include: { variants: true }, take: 3 }).catch(() => []),
      prisma.product.findMany({ take: 4, orderBy: { createdAt: 'desc' }, include: { variants: true } }).catch(() => []),
    ]);
  } catch (e) {
    console.error("DB Connection Error");
  }

  // بيانات العملاء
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
  ];

  return (
    <>
      <main className="bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-zinc-100 overflow-x-hidden transition-colors duration-500">
        
        {/* 1. TOP NEWS BAR */}
        <NewsSlider items={t.news} />

        {/* 2. HERO SECTION */}
        <section className="relative h-[95vh] min-h-[800px] flex items-center justify-center overflow-hidden rounded-b-[4rem] shadow-2xl shadow-black/20 dark:shadow-black/50">
          <div className="absolute inset-0 z-0">
            <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=1632&q=80" alt="Hero" className="w-full h-full object-cover scale-110 animate-scale-slow opacity-90 dark:opacity-40" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-slate-50 dark:to-zinc-950" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent" />
          </div>
          
          <div className="absolute top-20 right-20 w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl z-0 animate-pulse" />
          
          <div className="relative z-10 container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-8 text-center lg:text-start">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-sm font-medium text-yellow-400 mx-auto lg:mx-0 animate-fade-in-down">
                <Sparkles size={16} /> {t.hero.badge}
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight tracking-tighter drop-shadow-2xl animate-fade-in">
                {t.hero.title} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">{t.hero.highlight}</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-200 dark:text-zinc-300 max-w-xl mx-auto lg:mx-0 leading-relaxed animate-fade-in-up">
                {t.hero.desc}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4 animate-fade-in-up">
                <Link href="/products" className="group px-10 py-5 bg-yellow-500 text-black rounded-2xl font-bold text-lg hover:bg-yellow-400 transition-all shadow-2xl shadow-yellow-500/30 hover:shadow-yellow-400/50 flex items-center justify-center gap-2 transform hover:-translate-y-1">
                  {t.hero.cta1} <ArrowLeft className="group-hover:-translate-x-2 transition-transform" />
                </Link>
                <Link href="/contact" className="px-10 py-5 bg-white/10 backdrop-blur-sm text-white rounded-2xl font-bold text-lg border border-white/20 hover:bg-white/20 transition-colors transform hover:-translate-y-1 hover:shadow-lg">
                  {t.hero.cta2}
                </Link>
              </div>
            </div>
            
            <div className="hidden lg:grid grid-cols-2 gap-6">
              {t.stats.map((stat, idx) => (
                <div key={idx} className={`bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/10 hover:-translate-y-2 transition-all duration-500 shadow-xl hover:shadow-2xl hover:shadow-yellow-500/10 hover:border-yellow-400/50 group ${idx === 0 ? 'col-span-2' : ''}`}>
                  <div className="mb-4 p-3 bg-white/10 w-fit rounded-xl group-hover:scale-110 transition-transform">
                    {idx === 0 && <Award className="text-blue-400" size={28} />}
                    {idx === 1 && <Users className="text-yellow-400" size={28} />}
                    {idx === 2 && <CheckCircle className="text-green-400" size={28} />}
                  </div>
                  <h3 className="text-5xl font-black text-white mb-2">{stat.value}</h3>
                  <p className="text-gray-300">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. PAYMENT METHODS */}
        <div className="py-8 bg-white dark:bg-zinc-900 border-y border-slate-100 dark:border-zinc-800 shadow-sm">
          <PaymentSlider items={[
            { src: '/Visa_f0c760e3-9a7f-44d7-a563-0626ddc09991.avif', alt: 'Visa' },
            { src: '/Master-Card_46675ab7-0d6f-42ec-936d-3631166ef860.avif', alt: 'Master Card' },
            { src: '/Valu_a5dac8f1-338a-4c4d-9c6f-4fd199aeeb7b.avif', alt: 'Valu' },
            { src: '/Aman_b95a5827-21c5-4270-96f0-2a8ea1ebffc0.avif', alt: 'Aman' },
            { src: '/Souhoola.avif', alt: 'Souhoola' },
            { src: '/Apple-pay.avif', alt: 'Apple Pay' },
            { src: '/Miza.avif', alt: 'Miza' },
          ]} />
        </div>

        {/* 4. PHILOSOPHY */}
        <section className="py-32 bg-slate-50 dark:bg-zinc-950 relative overflow-hidden">
           <div className="absolute -top-40 -left-40 w-80 h-80 bg-yellow-400/10 rounded-full blur-3xl" />
          <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center relative z-10">
            <div className="relative group">
              <div className="absolute -inset-4 bg-yellow-500 rounded-3xl blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-500 animate-pulse-slow"></div>
              <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-3xl blur opacity-30 group-hover:opacity-100 transition duration-500"></div>
              <img src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c" alt="Craftsmanship" className="relative rounded-3xl shadow-2xl w-full h-[600px] object-cover transform group-hover:scale-[1.02] transition-transform duration-700 border-4 border-white dark:border-zinc-800" />
              <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/90 dark:bg-zinc-800/90 backdrop-blur-md rounded-2xl shadow-lg border border-yellow-200 dark:border-yellow-900/50 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-yellow-500 rounded-xl text-black shadow-lg shadow-yellow-500/30"><Palette size={24} /></div>
                  <div>
                    <h4 className="text-xl font-bold dark:text-white">{t.philosophy.cardTitle}</h4>
                    <p className="text-sm text-gray-500 dark:text-zinc-400">{t.philosophy.cardDesc}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <span className="text-yellow-600 dark:text-yellow-400 font-bold uppercase tracking-widest text-sm">{t.philosophy.badge}</span>
              <h2 className="text-4xl md:text-5xl font-black leading-tight dark:text-white">
                {t.philosophy.title}
              </h2>
              <p className="text-lg text-gray-600 dark:text-zinc-300 leading-relaxed">
                {t.philosophy.desc}
              </p>
              <div className="grid grid-cols-2 gap-6 pt-6">
                {t.philosophy.features.map((f, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-transparent hover:border-yellow-300 dark:hover:border-yellow-700">
                    <CheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                    <div>
                      <h5 className="font-bold dark:text-white">{f.title}</h5>
                      <p className="text-sm text-gray-500 dark:text-zinc-400">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. SERVICES GRID */}
        <section className="py-24 bg-white dark:bg-zinc-900">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 rounded-full text-sm font-bold mb-4">{t.services.badge}</span>
              <h2 className="text-4xl md:text-5xl font-black dark:text-white">{t.services.title}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {t.services.list.map((s, idx) => (
                <div key={idx} className="group p-10 bg-slate-50 dark:bg-zinc-800 rounded-3xl border border-slate-100 dark:border-zinc-700 hover:border-yellow-500 dark:hover:border-yellow-400 hover:shadow-2xl dark:hover:shadow-yellow-500/10 transition-all duration-300 text-center hover:-translate-y-2">
                  <div className="w-20 h-20 mx-auto mb-6 bg-yellow-100 dark:bg-yellow-900/30 rounded-2xl flex items-center justify-center text-yellow-600 group-hover:bg-yellow-500 group-hover:text-black transition-all duration-300 shadow-lg group-hover:scale-110 transform">
                    {idx === 0 && <Sofa size={40} />}
                    {idx === 1 && <Ruler size={40} />}
                    {idx === 2 && <Hammer size={40} />}
                    {idx === 3 && <Settings size={40} />}
                  </div>
                  <h3 className="text-2xl font-bold mb-3 dark:text-white">{s.title}</h3>
                  <p className="text-gray-500 dark:text-zinc-400">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. PROMO BANNER 1 */}
        <section className="py-16 bg-gradient-to-r from-yellow-500 via-amber-500 to-orange-500 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="p-4 bg-white/20 rounded-2xl backdrop-blur-sm border border-white/30">
                <PartyPopper size={40} className="text-white" />
              </div>
              <div className="text-white">
                <h3 className="text-3xl font-black mb-1">{t.promo1.title}</h3>
                <p className="text-white/80">{t.promo1.desc}</p>
              </div>
            </div>
            <Link href="/offers" className="px-8 py-4 bg-white text-yellow-600 rounded-2xl font-bold hover:bg-black hover:text-white transition-all shadow-xl transform hover:scale-105">
              {t.promo1.btn}
            </Link>
          </div>
        </section>

        {/* 7. CATEGORIES */}
        <section className="py-24 bg-slate-50 dark:bg-zinc-950">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <span className="text-yellow-500 font-bold text-sm tracking-widest uppercase">{t.categories.badge}</span>
              <h2 className="text-4xl md:text-5xl font-black mt-2 dark:text-white">{t.categories.title}</h2>
            </div>

            {categories.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[300px]">
                <div className="md:col-span-2 md:row-span-2 relative rounded-3xl overflow-hidden group cursor-pointer shadow-2xl dark:shadow-black border-4 border-transparent hover:border-yellow-500 transition-all duration-300">
                  <img src={categories[0]?.image || "https://images.unsplash.com/photo-1555041469-a586c61ea9bc"} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-10 z-10">
                    <h3 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">{isAr ? categories[0]?.name : (categories[0]?.nameEn || categories[0]?.name)}</h3>
                    <p className="text-gray-200 mb-4">{categories[0]?._count?.products || 0} {t.categories.products}</p>
                    <Link href={`/categories/${categories[0]?.id}`} className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full font-bold text-sm hover:bg-yellow-400 transition-colors shadow-lg">
                      {t.categories.explore} <ArrowLeft size={16} />
                    </Link>
                  </div>
                </div>

                {categories.slice(1, 5).map((cat: any, idx: number) => (
                  <div key={cat.id || idx} className="relative rounded-3xl overflow-hidden group cursor-pointer shadow-lg dark:shadow-black border-2 border-transparent hover:border-yellow-400 transition-all duration-300">
                    <img src={cat.image || `https://source.unsplash.com/featured/?furniture,${idx}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                      <h3 className="text-xl font-bold text-white drop-shadow-md">{isAr ? cat.name : (cat.nameEn || cat.name)}</h3>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 text-gray-400 border-2 border-dashed rounded-2xl">{t.categories.empty}</div>
            )}
          </div>
        </section>

        {/* 8. FEATURED PRODUCTS */}
        <section className="py-24 bg-white dark:bg-zinc-900">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-end mb-12">
              <div>
                <span className="text-yellow-500 font-bold text-sm uppercase">{t.featured.badge}</span>
                <h2 className="text-4xl md:text-5xl font-black mt-2 dark:text-white">{t.featured.title}</h2>
              </div>
              <Link href="/products" className="hidden md:flex items-center gap-2 text-slate-600 dark:text-zinc-300 font-bold hover:text-yellow-500 transition-colors group">
                {t.featured.viewAll} <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
              </Link>
            </div>

            {featuredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {featuredProducts.map((product: any) => (
                  <div key={product.id} className="transform hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl dark:hover:shadow-yellow-900/20 rounded-3xl ring-1 ring-slate-100 dark:ring-zinc-800 hover:ring-yellow-400">
                    <ProductCard product={serializeData(product)} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 border-2 border-dashed rounded-3xl text-gray-400 dark:border-zinc-700">
                  <Briefcase size={48} className="mx-auto mb-4 opacity-20" />
                  <p>{t.featured.empty}</p>
              </div>
            )}
          </div>
        </section>

        {/* 9. PROMO BANNER 2 */}
        <section className="py-12 bg-zinc-900 dark:bg-black text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-yellow-600/10 to-transparent"></div>
          <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-center gap-8 text-center relative z-10">
             <div className="flex -space-x-4 rtl:space-x-reverse">
                <img src="https://randomuser.me/api/portraits/men/32.jpg" className="w-12 h-12 rounded-full border-2 border-yellow-500" />
                <img src="https://randomuser.me/api/portraits/women/44.jpg" className="w-12 h-12 rounded-full border-2 border-yellow-500" />
                <img src="https://randomuser.me/api/portraits/men/86.jpg" className="w-12 h-12 rounded-full border-2 border-yellow-500" />
             </div>
             <div className="flex-1">
                <h3 className="text-2xl font-bold text-yellow-400">{t.promo2.title}</h3>
                <p className="text-zinc-400">{t.promo2.desc}</p>
             </div>
             <CreditCard size={48} className="text-yellow-500 hidden md:block" />
          </div>
        </section>

        {/* 10. MATERIALS GALLERY */}
        <section className="py-24 bg-slate-50 dark:bg-zinc-950">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <span className="text-yellow-500 font-bold text-sm uppercase">{t.materials.badge}</span>
              <h2 className="text-4xl md:text-5xl font-black mt-2 dark:text-white">{t.materials.title}</h2>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {t.materials.list.map((mat, idx) => (
                <div key={idx} className="group relative h-80 rounded-3xl overflow-hidden shadow-lg dark:shadow-black cursor-pointer ring-2 ring-transparent hover:ring-yellow-500 transition-all duration-300">
                  <img src={['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1617220428533-7f8f6f2e7b5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1586023479042-6c2f93a2e8af?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'][idx]} alt={mat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent group-hover:from-yellow-900/80 transition-all duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-10 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-2xl font-bold text-white mb-1">{mat.name}</h3>
                    <p className="text-sm text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">{mat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 11. LATEST ARRIVALS */}
        <section className="py-24 bg-white dark:bg-zinc-900">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-end mb-12">
              <div>
                <span className="text-yellow-500 font-bold text-sm uppercase">{t.latest.badge}</span>
                <h2 className="text-4xl md:text-5xl font-black mt-2 dark:text-white">{t.latest.title}</h2>
              </div>
              <Link href="/products" className="hidden md:flex items-center gap-2 text-slate-600 dark:text-zinc-300 font-bold hover:text-yellow-500 transition-colors group">
                {t.latest.viewAll} <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform"/>
              </Link>
            </div>
            {latestProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {latestProducts.map((product: any) => (
                   <div key={product.id} className="transform hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl dark:hover:shadow-yellow-900/20 rounded-3xl ring-1 ring-slate-100 dark:ring-zinc-800 hover:ring-yellow-400">
                    <ProductCard product={serializeData(product)} />
                   </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 text-gray-400 dark:text-zinc-500">{t.latest.empty}</div>
            )}
          </div>
        </section>

        {/* 12. PROCESS TIMELINE */}
        <section className="py-32 bg-slate-50 dark:bg-zinc-950 overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-black dark:text-white">{t.process.title}</h2>
              <p className="text-gray-500 mt-4 dark:text-zinc-400">{t.process.desc}</p>
            </div>
            <div className="relative">
              <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 transform -translate-y-1/2 opacity-20"></div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
                {t.process.steps.map((step, idx) => (
                  <div key={idx} className="relative text-center z-10 group">
                    <div className="w-24 h-24 mx-auto bg-white dark:bg-zinc-900 border-4 border-yellow-500 rounded-full flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 transition-transform duration-300 group-hover:shadow-yellow-400/30 group-hover:bg-yellow-50 dark:group-hover:bg-zinc-800">
                      <span className="text-3xl font-black text-yellow-500">{step.step}</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2 dark:text-white">{step.title}</h3>
                    <p className="text-gray-500 dark:text-zinc-400">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 13. TESTIMONIALS */}
        <TestimonialsSection testimonials={testimonials} translations={t.testimonials} />

        {/* 14. FAQ */}
        <section className="py-24 bg-white dark:bg-zinc-900">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold dark:text-white mb-4">{t.faq.title}</h2>
            </div>
            <div className="space-y-4">
              {t.faq.list.map((item, idx) => (
                <div key={idx} className="bg-slate-50 dark:bg-zinc-800 rounded-2xl p-6 border dark:border-zinc-700 shadow-sm hover:shadow-md hover:border-yellow-500 dark:hover:border-yellow-500 transition-all cursor-pointer group">
                  <h3 className="font-bold text-lg dark:text-white mb-2 flex justify-between items-center">
                    {item.q} 
                    <ArrowLeft size={20} className="opacity-0 group-hover:opacity-100 transition-opacity text-yellow-500" />
                  </h3>
                  <p className="text-gray-500 dark:text-zinc-400 text-sm">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 15. MAP & CONTACT */}
        <section className="py-24 bg-gradient-to-b from-slate-50 to-slate-100 dark:from-zinc-950 dark:to-zinc-900 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-40 h-40 bg-yellow-400/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-60 h-60 bg-blue-400/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-12">
                    <span className="inline-block px-4 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-bold mb-4">{t.contact.badge}</span>
                    <h2 className="text-4xl font-bold dark:text-white mb-4">{t.contact.title}</h2>
                    <p className="text-gray-500 dark:text-zinc-400">{t.contact.desc}</p>
                </div>

                <div className="grid lg:grid-cols-5 gap-8 items-stretch mb-12">
                    <div className="lg:col-span-3 relative h-[550px] rounded-3xl overflow-hidden shadow-2xl dark:shadow-black group border-4 border-white dark:border-zinc-800 hover:border-yellow-500 transition-all duration-500 ring-4 ring-slate-200 dark:ring-zinc-800">
                        <iframe 
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3453.8877927657786!2d31.27081647428645!3d30.040076818779927!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583f5cb8249f0f%3A0x3e6aa111b797916b!2sCairo!5e0!3m2!1sen!2seg!4v1630000000000!5m2!1sen!2seg" 
                            width="100%" height="100%" style={{border:0}} allowFullScreen loading="lazy" 
                            className="absolute inset-0 z-0 grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105">
                        </iframe>
                        <div className="absolute bottom-4 right-4 z-10">
                            <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-white/90 backdrop-blur text-sm font-bold rounded-xl shadow-lg hover:bg-yellow-400 transition-colors flex items-center gap-2">
                                {t.contact.mapLink} <MapPin size={16} />
                            </a>
                        </div>
                    </div>

                    <div className="lg:col-span-2 flex flex-col gap-5">
                        <div className="bg-white dark:bg-zinc-800 p-6 rounded-2xl border dark:border-zinc-700 flex-1 shadow-lg hover:shadow-xl transition-shadow hover:border-yellow-400 group">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-xl flex items-center justify-center text-blue-600 flex-shrink-0 group-hover:scale-110 transition-transform"><MapPin size={24} /></div>
                                <div>
                                    <h4 className="text-lg font-bold text-slate-800 dark:text-white mb-1">{isAr ? "العنوان" : "Address"}</h4>
                                    <p className="text-slate-600 dark:text-zinc-300 text-sm">{t.contact.address}</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-zinc-800 p-6 rounded-2xl border dark:border-zinc-700 flex-1 shadow-lg hover:shadow-xl transition-shadow hover:border-yellow-400 group">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/50 rounded-xl flex items-center justify-center text-green-600 flex-shrink-0 group-hover:scale-110 transition-transform"><Clock size={24} /></div>
                                <div>
                                    <h4 className="text-lg font-bold text-slate-800 dark:text-white mb-1">{isAr ? "ساعات العمل" : "Working Hours"}</h4>
                                    <p className="text-slate-600 dark:text-zinc-300 text-sm">{t.contact.hours}</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-gradient-to-br from-yellow-400 to-amber-500 p-6 rounded-2xl shadow-xl flex-1 transform hover:scale-[1.02] transition-transform border border-yellow-300">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center text-slate-900 flex-shrink-0"><Phone size={24} /></div>
                                <div>
                                    <h4 className="text-lg font-bold text-slate-900 mb-2">{t.contact.callTitle}</h4>
                                    <div className="grid grid-cols-2 gap-2">
                                        <a href="tel:01278600702" className="text-slate-800 hover:text-white font-bold transition-colors text-sm">01278600702</a>
                                        <a href="tel:01080806081" className="text-slate-800 hover:text-white font-bold transition-colors text-sm">01080806081</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <GoogleReviewCard />
            </div>
        </section>

        {/* 16. NEWSLETTER SECTION */}
        <NewsletterSection />

      </main>

      <style>{`
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: #f1f1f1; }
        .dark ::-webkit-scrollbar-track { background: #18181b; }
        ::-webkit-scrollbar-thumb { background: #c1c1c1; border-radius: 4px; }
        .dark ::-webkit-scrollbar-thumb { background: #3f3f46; }
        ::-webkit-scrollbar-thumb:hover { background: #a1a1a1; }
        ::selection { background: #d4af37; color: #1a1a2e; }
        
        @keyframes scale-slow {
          0% { transform: scale(1); }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }
        .animate-scale-slow { animation: scale-slow 20s ease-in-out infinite; }

        @keyframes fade-in-down {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-down { animation: fade-in-down 0.8s ease-out forwards; }

        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }
        .animate-fade-in { animation: fade-in-up 1s ease-out forwards; }

        @keyframes pulse-slow {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.4; }
        }
        .animate-pulse-slow { animation: pulse-slow 4s ease-in-out infinite; }

        .scrollbar-thin::-webkit-scrollbar { width: 6px; }
        .scrollbar-thumb-yellow-500::-webkit-scrollbar-thumb { background-color: #eab308; border-radius: 20px; }
        .scrollbar-track-transparent::-webkit-scrollbar-track { background-color: transparent; }
      `}</style>
    </>
  );
}