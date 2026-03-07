import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth'; // <--- تم التحديث للإصدار الجديد
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';

// جلب بيانات المستخدم
export async function GET() {
  try {
    const session = await auth(); // <--- التحديث
    if (!session || !session.user) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        role: true,
        createdAt: true,
      },
    });

    return NextResponse.json(user);
  } catch (error) {
    return NextResponse.json({ error: 'حدث خطأ' }, { status: 500 });
  }
}

// تحديث البيانات
export async function PUT(request: NextRequest) {
  try {
    const session = await auth(); // <--- التحديث
    if (!session || !session.user) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    const body = await request.json();
    const { name, currentPassword, newPassword } = body;

    const userId = session.user.id;

    // تحديث الاسم فقط
    if (name && !currentPassword) {
      await prisma.user.update({
        where: { id: userId },
        data: { name },
      });
      return NextResponse.json({ message: 'تم تحديث الاسم بنجاح' });
    }

    // تغيير كلمة المرور
    if (currentPassword && newPassword) {
      const user = await prisma.user.findUnique({
        where: { id: userId },
      });

      if (!user?.password) {
        return NextResponse.json(
          { error: 'لا يمكن تغيير كلمة المرور للحسابات المرتبطة بـ Google' },
          { status: 400 }
        );
      }

      const isValid = await bcrypt.compare(currentPassword, user.password);
      if (!isValid) {
        return NextResponse.json(
          { error: 'كلمة المرور الحالية غير صحيحة' },
          { status: 400 }
        );
      }

      const hashedPassword = await bcrypt.hash(newPassword, 12);

      await prisma.user.update({
        where: { id: userId },
        data: { password: hashedPassword },
      });

      return NextResponse.json({ message: 'تم تغيير كلمة المرور بنجاح' });
    }

    return NextResponse.json({ error: 'لا توجد بيانات للتحديث' }, { status: 400 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'حدث خطأ' }, { status: 500 });
  }
}