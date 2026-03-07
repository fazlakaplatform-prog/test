import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';
import { headers } from 'next/headers';

// جلب كل الجلسات النشطة
export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    // جلب جميع جلسات المستخدم من قاعدة البيانات
    const sessions = await prisma.session.findMany({
      where: { 
        userId: session.user.id,
        expires: { gte: new Date() } // فقط الجلسات التي لم تنته صلاحيتها
      },
      orderBy: { lastAccessed: 'desc' },
    });

    // تحديد الجلسة الحالية عن طريق الـ Token
    const currentToken = (await headers()).get('authorization')?.split(' ')[1]; 
    // ملاحظة: الطريقة الدقيقة لمعرفة الجلسة الحالية تعتمد على الكوكي، هنا سنقارن ببيانات الـ Auth
    // الأسهل تمرير الـ Session ID إذا كان متاحاً، ولكن سنقوم بالتحديد بناءً على آخر نشاط

    // حساب آخر نشاط للجلسة الحالية
    const currentSession = await prisma.session.findFirst({
        where: { userId: session.user.id },
        orderBy: { lastAccessed: 'desc' }
    });

    return NextResponse.json({
      sessions: sessions.map(s => ({
        id: s.id,
        userAgent: s.userAgent || 'غير معروف',
        lastAccessed: s.lastAccessed,
        createdAt: s.createdAt,
        expires: s.expires,
        isCurrent: s.id === currentSession?.id // تحديد الجلسة الحالية
      }))
    });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'حدث خطأ' }, { status: 500 });
  }
}

// حذف جلسة (تسجيل خروج من جهاز آخر)
export async function DELETE(request: Request) {
  try {
    const session = await auth();
    const { sessionId } = await request.json();

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    // التأكد أن الجلسة تخص المستخدم الحالي قبل حذفها
    const targetSession = await prisma.session.findUnique({
      where: { id: sessionId }
    });

    if (!targetSession || targetSession.userId !== session.user.id) {
      return NextResponse.json({ error: 'جلسة غير صالحة' }, { status: 404 });
    }

    await prisma.session.delete({
      where: { id: sessionId }
    });

    return NextResponse.json({ message: 'تم تسجيل الخروج من الجهاز بنجاح' });
  } catch (error) {
    return NextResponse.json({ error: 'حدث خطأ' }, { status: 500 });
  }
}