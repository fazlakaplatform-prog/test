import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth'; // تم التحديث
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const categories = await prisma.category.findMany({
      include: {
        _count: { select: { products: true, packages: true } },
        heroSlides: { orderBy: { order: 'asc' } },
      },
      orderBy: { name: 'asc' },
    });
    return NextResponse.json(categories);
  } catch (error) {
    return NextResponse.json({ error: 'حدث خطأ' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth(); // تم التحديث
    if (!session || (session.user as any)?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    const data = await request.json();
    const { name, description, image, heroSlides } = data;
    const slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

    const category = await prisma.category.create({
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

    return NextResponse.json(category);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'حدث خطأ أثناء الإنشاء' }, { status: 500 });
  }
}