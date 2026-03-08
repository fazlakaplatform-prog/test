import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

type MiddlewareFunction = (request: NextRequest) => Promise<Response>;

let i18nMiddlewareHandler: MiddlewareFunction | null = null;

// تم تغيير الاسم هنا من middleware إلى proxy
export async function proxy(request: NextRequest) {
  if (!i18nMiddlewareHandler) {
    try {
      const middlewareModule = await import('next-international/middleware');
      
      const createI18nMiddleware = 
        (middlewareModule as any).createI18nMiddleware || 
        (middlewareModule as any).default?.createI18nMiddleware;

      if (typeof createI18nMiddleware !== 'function') {
        throw new Error('createI18nMiddleware function not found');
      }

      i18nMiddlewareHandler = createI18nMiddleware({
        locales: ['ar', 'en'],
        defaultLocale: 'ar',
        urlMappingStrategy: 'path'
      });
    } catch (error) {
      console.error('Proxy Error:', error);
      return NextResponse.next();
    }
  }

  return i18nMiddlewareHandler!(request);
}

export const config = {
  matcher: ['/((?!api|static|.*\\..*|_next|favicon.ico|robots.txt).*)']
};