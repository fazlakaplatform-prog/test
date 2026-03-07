import { NextRequest, NextResponse } from 'next/server';
import { verifyOTP } from '@/lib/otp';
import { sendWelcomeEmail } from '@/lib/email';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const { email, otp } = await request.json();

    if (!email || !otp) {
      return NextResponse.json(
        { error: 'البريد الإلكتروني والكود مطلوبان' },
        { status: 400 }
      );
    }

    const isValid = await verifyOTP(email, otp);

    if (!isValid) {
      return NextResponse.json(
        { error: 'الكود غير صحيح أو منتهي الصلاحية' },
        { status: 400 }
      );
    }

    // إرسال إيميل الترحيب
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (user?.name) {
      await sendWelcomeEmail(email, user.name);
    }

    return NextResponse.json({
      message: 'تم التحقق من حسابك بنجاح',
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'حدث خطأ أثناء التحقق' },
      { status: 500 }
    );
  }
}