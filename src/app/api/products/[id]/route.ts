import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth'; // تم التحديث
import { prisma } from '@/lib/prisma';
import { getExchangeRate, calculateUSDPrice } from '@/lib/currency';

// ========== جلب منتج واحد ==========
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> } // تم الإصلاح
) {
  try {
    const { id } = await params; // استخراج القيمة

    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        category: true,
        variants: true,
        heroSlides: { orderBy: { order: 'asc' } }
      },
    });

    if (!product) {
      return NextResponse.json({ error: 'المنتج غير موجود' }, { status: 404 });
    }

    const rate = await getExchangeRate();

    const productWithUSD = {
      ...product,
      variants: product.variants.map(variant => ({
        ...variant,
        priceUSD: calculateUSDPrice(variant.price, rate),
      })),
    };

    return NextResponse.json(productWithUSD);
  } catch (error) {
    console.error('GET Product Error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ أثناء جلب المنتج' },
      { status: 500 }
    );
  }
}

// ========== تعديل منتج ==========
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> } // تم الإصلاح
) {
  try {
    const session = await auth(); // تم التحديث

    if (!session || (session.user as any)?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    const { id } = await params; // استخراج القيمة
    const data = await request.json();
    const { name, description, images, featured, categoryId, variants, heroSlides } = data;

    if (!name) return NextResponse.json({ error: 'اسم المنتج مطلوب' }, { status: 400 });
    if (!images || images.length === 0) return NextResponse.json({ error: 'الصور مطلوبة' }, { status: 400 });
    if (!variants || variants.length === 0) return NextResponse.json({ error: 'المتغيرات مطلوبة' }, { status: 400 });

    const updatedProduct = await prisma.$transaction(async (tx) => {
      await tx.productVariant.deleteMany({ where: { productId: id } });
      await tx.productHeroSlide.deleteMany({ where: { productId: id } });

      return tx.product.update({
        where: { id },
        data: {
          name,
          description,
          images,
          featured: featured || false,
          categoryId: categoryId || null,
          variants: {
            create: variants.map((v: any) => ({
              name: v.name || 'افتراضي',
              size: v.size || null,
              color: v.color || null,
              woodType: v.woodType || null,
              image: v.image || null,
              price: parseFloat(v.price) || 0,
              stock: parseInt(v.stock) || 0,
            })),
          },
          heroSlides: heroSlides ? {
            create: heroSlides.map((slide: any, index: number) => ({
              mediaUrl: slide.mediaUrl,
              mediaType: slide.mediaType,
              title: slide.title,
              subtitle: slide.subtitle,
              order: index,
            }))
          } : undefined
        },
        include: { variants: true, heroSlides: true },
      });
    }, { timeout: 15000 });

    return NextResponse.json(updatedProduct);
  } catch (error) {
    console.error('PUT Product Error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ أثناء تحديث المنتج' },
      { status: 500 }
    );
  }
}

// ========== حذف منتج ==========
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> } // تم الإصلاح
) {
  try {
    const session = await auth(); // تم التحديث

    if (!session || (session.user as any)?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    const { id } = await params; // استخراج القيمة

    await prisma.product.delete({
      where: { id },
    });

    return NextResponse.json({ message: 'تم حذف المنتج بنجاح' });
  } catch (error) {
    console.error('DELETE Product Error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ أثناء حذف المنتج' },
      { status: 500 }
    );
  }
}