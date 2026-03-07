import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import AuthProvider from '@/components/AuthProvider';
import ThemeProvider from '@/components/ThemeProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Toaster } from 'react-hot-toast';

// تهيئة الخط المحلي
// تأكد أن الاسم هنا يطابق الاسم الجديد للملف الذي وضعته في src/fonts
const notoSansArabic = localFont({
  src: '../fonts/NotoSansArabic.ttf',
  variable: '--font-arabic',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'شركة الطيب للأثاث المكتبي',
  description: 'أثاث مكتبي عصري يناسب جميع الأذواق - مكاتب، كراسي، خزائن وأكثر',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={`${notoSansArabic.variable} font-sans antialiased`}>
        <ThemeProvider>
          <AuthProvider>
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
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}