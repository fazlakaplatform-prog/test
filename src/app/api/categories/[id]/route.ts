import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth'; // تم التحديث لاستخدام auth
import { prisma } from '@/lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> } // تم الإصلاح: Promise
) {
  try {
    // يجب استخدام await لاستخراج القيم
    const { id } = await params;

    const category = await prisma.category.findUnique({
      where: { id },
      include: {
        heroSlides: { orderBy: { order: 'asc' } },
      },
    });
    if (!category) return NextResponse.json({ error: 'غير موجود' }, { status: 404 });
    return NextResponse.json(category);
  } catch (error) {
    return NextResponse.json({ error: 'حدث خطأ' }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> } // تم الإصلاح: Promise
) {
  try {
    const session = await auth(); // تم التحديث
    if (!session || (session.user as any)?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    const { id } = await params; // استخراج القيمة
    const data = await request.json();
    const { name, description, image, heroSlides } = data;
    const slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

    const updatedCategory = await prisma.$transaction(async (tx) => {
      await tx.categoryHeroSlide.deleteMany({
        where: { categoryId: id }
      });

      return tx.category.update({
        where: { id },
        data: {
          name,
          slug,
          description,
          image,
          heroSlides: heroSlides ? {
            create: heroSlides.map((slide: any, index: number) => ({
              ...slide,
              order: index
            }))
          } : undefined
        },
        include: { heroSlides: true }
      });
    }, { timeout: 15000 });

    return NextResponse.json(updatedCategory);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'حدث خطأ أثناء التحديث' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> } // تم الإصلاح: Promise
) {
  try {
    const session = await auth(); // تم التحديث
    if (!session || (session.user as any)?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }
    
    const { id } = await params; // استخراج القيمة

    await prisma.category.delete({
      where: { id },
    });
    return NextResponse.json({ message: 'تم الحذف' });
  } catch (error) {
    return NextResponse.json({ error: 'حدث خطأ' }, { status: 500 });
  }
}