import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { getExchangeRate, calculateUSDPrice } from '@/lib/currency';

// جلب جميع المنتجات
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryId = searchParams.get('categoryId');
    const featured = searchParams.get('featured');
    const search = searchParams.get('search');

    const where: any = {};
    if (categoryId) where.categoryId = categoryId;
    if (featured === 'true') where.featured = true;
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { nameEn: { contains: search, mode: 'insensitive' } }, // بحث في الاسم الإنجليزي
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    const products = await prisma.product.findMany({
      where,
      include: { 
        category: true, 
        variants: true,
        heroSlides: { orderBy: { order: 'asc' } } 
      },
      orderBy: { createdAt: 'desc' },
    });

    const rate = await getExchangeRate();

    // نعيد جميع البيانات ليتحكم الفرنت إند في اللغة
    const productsWithUSD = products.map(product => ({
      ...product,
      variants: product.variants.map(variant => ({
        ...variant,
        priceUSD: calculateUSDPrice(variant.price, rate),
      })),
    }));

    return NextResponse.json(productsWithUSD);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'حدث خطأ' }, { status: 500 });
  }
}

// إنشاء منتج جديد
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session || (session.user as any)?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    const data = await request.json();
    // استلام البيانات باللغتين
    const { name, nameEn, description, descriptionEn, images, featured, categoryId, variants, heroSlides } = data;

    if (!name) return NextResponse.json({ error: 'اسم المنتج بالعربي مطلوب' }, { status: 400 });
    if (!variants || variants.length === 0) return NextResponse.json({ error: 'المتغيرات مطلوبة' }, { status: 400 });

    const product = await prisma.product.create({
      data: {
        name,
        nameEn: nameEn || name, // الافتراضي هو الاسم العربي إذا لم يوجد إنجليزي
        description,
        descriptionEn,
        images: images || [],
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
          create: heroSlides.map((s: any, index: number) => ({
            ...s,
            order: index
          }))
        } : undefined
      },
      include: { variants: true, heroSlides: true },
    });

    return NextResponse.json(product);
  } catch (error) {
    console.error('POST Product Error:', error);
    return NextResponse.json({ error: 'حدث خطأ' }, { status: 500 });
  }
}