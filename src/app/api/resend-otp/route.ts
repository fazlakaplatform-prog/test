import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createAndSendOTP } from '@/lib/otp';

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json(
        { error: 'البريد الإلكتروني مطلوب' },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'المستخدم غير موجود' },
        { status: 404 }
      );
    }

    if (user.emailVerified) {
      return NextResponse.json(
        { error: 'الحساب مفعل بالفعل' },
        { status: 400 }
      );
    }

    await createAndSendOTP(email, user.name || undefined);

    return NextResponse.json({
      message: 'تم إرسال كود جديد إلى بريدك الإلكتروني',
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'حدث خطأ أثناء إرسال الكود' },
      { status: 500 }
    );
  }
}