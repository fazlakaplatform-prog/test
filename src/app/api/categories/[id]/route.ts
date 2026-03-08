import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth'; 
import { prisma } from '@/lib/prisma';

// GET: جلب فئة واحدة باستخدام الـ ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> } 
) {
  try {
    const { id } = await params;

    const category = await prisma.category.findUnique({
      where: { id },
      include: {
        heroSlides: { orderBy: { order: 'asc' } },
      },
    });

    if (!category) {
      return NextResponse.json({ error: 'الفئة غير موجودة' }, { status: 404 });
    }

    return NextResponse.json(category);
  } catch (error) {
    console.error("GET Category Error:", error);
    return NextResponse.json({ error: 'حدث خطأ في الخادم' }, { status: 500 });
  }
}

// PUT: تحديث فئة
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> } 
) {
  try {
    const session = await auth(); 
    if (!session || (session.user as any)?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    const { id } = await params; 
    const data = await request.json();
    const { name, nameEn, description, descriptionEn, image, heroSlides } = data;
    
    // تحديث الـ Slug أيضاً عند التعديل للمحافظة على نظافة قاعدة البيانات
    const slugSource = nameEn || name;
    let slug = slugSource
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^\w\u0600-\u06FF-]/g, '');

    if (!slug) slug = `cat-${Date.now()}`;

    const updatedCategory = await prisma.$transaction(async (tx) => {
      // 1. حذف الشرائح القديمة
      await tx.categoryHeroSlide.deleteMany({
        where: { categoryId: id }
      });

      // 2. تحديث الفئة وإنشاء الشرائح الجديدة
      return tx.category.update({
        where: { id },
        data: {
          name,
          nameEn,
          description,
          descriptionEn,
          image,
          slug, // يتم تحديثه لكنه لا يؤثر على الروابط الآن
          heroSlides: heroSlides ? {
            create: heroSlides.map((slide: any, index: number) => ({
              mediaUrl: slide.mediaUrl,
              mediaType: slide.mediaType,
              title: slide.title,
              subtitle: slide.subtitle,
              titleEn: slide.titleEn,
              subtitleEn: slide.subtitleEn,
              buttonLink: slide.buttonLink,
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

// DELETE: حذف فئة
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> } 
) {
  try {
    const session = await auth(); 
    if (!session || (session.user as any)?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }
    
    const { id } = await params; 

    // استخدام Transaction لحذف الشرائح المرتبطة أولاً ثم الفئة
    await prisma.$transaction(async (tx) => {
      await tx.categoryHeroSlide.deleteMany({
        where: { categoryId: id }
      });
      
      await tx.category.delete({
        where: { id },
      });
    });

    return NextResponse.json({ message: 'تم الحذف بنجاح' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'حدث خطأ أثناء الحذف' }, { status: 500 });
  }
}