'use client';

import { ThemeProvider as NextThemesProvider } from 'next-themes';
import { ReactNode } from 'react';

export default function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider 
      attribute="class" 
      defaultTheme="light"
      enableSystem={false} // تعطيل اتباع النظام لإجبار المستخدم على اختيار الوضع
    >
      {children}
    </NextThemesProvider>
  );
}