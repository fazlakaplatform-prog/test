import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth'; // تم التحديث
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
    const session = await auth(); // تم التحديث
    if (!session || (session.user as any)?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    const data = await request.json();
    const { name, description, images, featured, categoryId, variants, heroSlides } = data;

    if (!name) return NextResponse.json({ error: 'اسم المنتج مطلوب' }, { status: 400 });
    if (!variants || variants.length === 0) return NextResponse.json({ error: 'المتغيرات مطلوبة' }, { status: 400 });

    const product = await prisma.product.create({
      data: {
        name,
        description,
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