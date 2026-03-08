import { ReactNode } from 'react';
import { getScopedI18n } from '@/i18n/server';

// هذا السطر يحل المشكلة نهائياً بجعل الـ Layout ديناميكياً
export const dynamic = 'force-dynamic';

export default async function AuthLayout({ children }: { children: ReactNode }) {
  const t = await getScopedI18n('auth_layout');

  return (
    <div className="min-h-screen flex">
      {/* Side Image */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
        {/* ... باقي كود الـ JSX الخاص بك ... */}
        {/* تأكد من أن باقي الكود موجود هنا كما أرسلته سابقاً */}
        <div className="absolute inset-0 opacity-20">
           {/* ... */}
        </div>
        <div className="relative z-10 flex flex-col justify-center items-center w-full p-12">
           {/* ... */}
           <h1 className="text-4xl font-bold text-white mb-4 text-center">{t('company_name')}</h1>
           {/* ... */}
        </div>
      </div>

      {/* Form Side */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50 dark:bg-gray-900">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}