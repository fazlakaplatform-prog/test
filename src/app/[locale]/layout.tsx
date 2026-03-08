import localFont from 'next/font/local';
import { notFound } from 'next/navigation';
import { getStaticParams } from '@/i18n/server'; // تمت إزالة setStaticParamsLocale
import { I18nProviderClient } from '@/i18n/client';
import AuthProvider from '@/components/AuthProvider';
import ThemeProvider from '@/components/ThemeProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Toaster } from 'react-hot-toast';
import '../globals.css';

const notoSansArabic = localFont({
  src: '../../fonts/NotoSansArabic.ttf',
  variable: '--font-arabic',
  display: 'swap',
});

export function generateStaticParams() {
  return getStaticParams();
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // تمت إزالة setStaticParamsLocale(locale);

  if (!['ar', 'en'].includes(locale)) {
    notFound();
  }

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} suppressHydrationWarning>
      <body className={`${notoSansArabic.variable} font-sans antialiased`}>
        <ThemeProvider>
          <AuthProvider>
            <I18nProviderClient locale={locale}>
              <Navbar />
              <main className="min-h-screen pt-20 bg-slate-50 dark:bg-black">
                {children}
              </main>
              <Footer />
              <Toaster
                position="top-center"
                toastOptions={{
                  duration: 4000,
                  style: {
                    background: '#333',
                    color: '#fff',
                    fontFamily: 'var(--font-arabic)',
                  },
                }}
              />
            </I18nProviderClient>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}