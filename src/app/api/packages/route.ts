import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { getExchangeRate, calculateUSDPrice } from '@/lib/currency';

// جلب جميع الباقات
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryId = searchParams.get('categoryId');
    const featured = searchParams.get('featured');

    const where: any = {};
    if (categoryId) where.categoryId = categoryId;
    if (featured === 'true') where.featured = true;

    const rate = await getExchangeRate();

    const packages = await prisma.package.findMany({
      where,
      include: {
        category: true,
        heroSlides: { orderBy: { order: 'asc' } },
        variants: {
          include: {
            items: {
              include: {
                productVariant: {
                  include: { product: true },
                },
              },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    const packagesWithUSD = packages.map(pkg => ({
      ...pkg,
      variants: pkg.variants.map(variant => ({
        ...variant,
        priceUSD: calculateUSDPrice(variant.price, rate),
        originalPriceUSD: calculateUSDPrice(variant.originalPrice, rate),
      })),
    }));

    return NextResponse.json(packagesWithUSD);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'حدث خطأ' }, { status: 500 });
  }
}

// إنشاء باقة جديدة
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session || (session.user as any)?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    const data = await request.json();
    // استلام البيانات باللغتين
    const { name, nameEn, description, descriptionEn, images, featured, categoryId, variants, heroSlides } = data;

    if (!name || !variants || variants.length === 0) {
        return NextResponse.json({ error: 'الاسم والمتغيرات مطلوبة' }, { status: 400 });
    }

    const newPackage = await prisma.package.create({
      data: {
        name,
        nameEn: nameEn || name,
        description,
        descriptionEn,
        images: images || [],
        featured: featured || false,
        categoryId: categoryId || null,
        heroSlides: heroSlides ? {
          create: heroSlides.map((s: any, index: number) => ({
            mediaUrl: s.mediaUrl,
            mediaType: s.mediaType,
            title: s.title,
            subtitle: s.subtitle,
            titleEn: s.titleEn,
            subtitleEn: s.subtitleEn,
            order: index
          }))
        } : undefined,
        variants: {
          create: variants.map((v: any) => ({
            name: v.name,
            size: v.size || null,
            color: v.color || null,
            woodType: v.woodType || null,
            image: v.image || null,
            price: parseFloat(v.price) || 0,
            originalPrice: parseFloat(v.originalPrice) || 0,
            stock: parseInt(v.stock) || 0,
            items: {
              create: v.items.map((item: any) => ({
                productVariantId: item.productVariantId,
                quantity: parseInt(item.quantity) || 1,
              })),
            },
          })),
        },
      },
      include: { variants: { include: { items: true } }, heroSlides: true },
    });

    return NextResponse.json(newPackage);
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ error: error.message || 'حدث خطأ' }, { status: 500 });
  }
}