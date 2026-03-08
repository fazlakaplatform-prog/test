import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { getExchangeRate, calculateUSDPrice } from '@/lib/currency';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const pkg = await prisma.package.findUnique({
      where: { id },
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
    });

    if (!pkg) return NextResponse.json({ error: 'غير موجود' }, { status: 404 });

    const rate = await getExchangeRate();

    const pkgWithUSD = {
      ...pkg,
      variants: pkg.variants.map(variant => ({
        ...variant,
        priceUSD: calculateUSDPrice(variant.price, rate),
        originalPriceUSD: calculateUSDPrice(variant.originalPrice, rate),
      })),
    };

    return NextResponse.json(pkgWithUSD);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'حدث خطأ' }, { status: 500 });
  }
}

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
    const { name, nameEn, description, descriptionEn, images, featured, categoryId, variants, heroSlides } = data;

    const updatedPackage = await prisma.$transaction(async (tx) => {
      await tx.packageVariant.deleteMany({ where: { packageId: id } });
      await tx.packageHeroSlide.deleteMany({ where: { packageId: id } });

      return tx.package.update({
        where: { id },
        data: {
          name,
          nameEn,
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
    }, { timeout: 15000 });

    return NextResponse.json(updatedPackage);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'حدث خطأ' }, { status: 500 });
  }
}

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

    await prisma.package.delete({ where: { id } });
    return NextResponse.json({ message: 'تم الحذف' });
  } catch (error) {
    return NextResponse.json({ error: 'حدث خطأ' }, { status: 500 });
  }
}