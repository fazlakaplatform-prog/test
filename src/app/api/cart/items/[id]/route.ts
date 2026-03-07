import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// تحديث كمية المنتج
export async function PUT(
  request: NextRequest,
  // تم إصلاح النوع هنا ليصبح Promise
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();

    if (!session || !session.user) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    // يجب استخدام await لاستخراج الـ id
    const { id } = await params;
    const { quantity } = await request.json();

    if (!quantity || quantity < 1) {
      return NextResponse.json({ error: 'كمية غير صحيحة' }, { status: 400 });
    }

    const item = await prisma.cartItem.update({
      where: { id },
      data: { quantity },
    });

    return NextResponse.json(item);
  } catch (error) {
    return NextResponse.json(
      { error: 'حدث خطأ أثناء تحديث الكمية' },
      { status: 500 }
    );
  }
}

// حذف منتج من السلة
export async function DELETE(
  request: NextRequest,
  // تم إصلاح النوع هنا ليصبح Promise
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();

    if (!session || !session.user) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    // يجب استخدام await لاستخراج الـ id
    const { id } = await params;

    await prisma.cartItem.delete({
      where: { id },
    });

    return NextResponse.json({ message: 'تم الحذف بنجاح' });
  } catch (error) {
    return NextResponse.json(
      { error: 'حدث خطأ أثناء الحذف' },
      { status: 500 }
    );
  }
}