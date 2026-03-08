import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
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
    const session = await auth();
    if (!session || (session.user as any)?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    const data = await request.json();
    const { name, nameEn, description, descriptionEn, image, heroSlides } = data;
    
    // === إصلاح توليد الـ Slug ===
    // نفضل استخدام الاسم الإنجليزي للـ Slug، وإذا لم يكن موجوداً نستخدم العربي مع السماح بالحروف العربية
    const slugSource = nameEn || name;
    let slug = slugSource
      .toLowerCase()
      .replace(/\s+/g, '-')
      // السماح بالحروف الإنجليزية، والأرقام، والشرطات، والحروف العربية
      .replace(/[^\w\u0600-\u06FF-]/g, '');

    // للتأكد من عدم وجود slug فارغ
    if (!slug) slug = `cat-${Date.now()}`;

    const category = await prisma.category.create({
      data: {
        name,
        nameEn: nameEn || name,
        description,
        descriptionEn,
        slug,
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