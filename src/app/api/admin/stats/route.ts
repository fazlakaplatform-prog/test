import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth'; // تم التحديث
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const session = await auth(); // تم التحديث

    if (!session || (session.user as any)?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    // 1. إحصائيات الأرقام الأساسية
    const [
      productsCount,
      packagesCount,
      usersCount,
      categoriesCount,
      featuredCount,
    ] = await Promise.all([
      prisma.product.count(),
      prisma.package.count(),
      prisma.user.count(),
      prisma.category.count(),
      prisma.product.count({ where: { featured: true } }),
    ]);

    // 2. قيمة المخزون
    const variants = await prisma.productVariant.findMany({
      select: { price: true, stock: true },
    });
    const stockValue = variants.reduce((total, v) => total + v.price * v.stock, 0);

    // 3. المنتجات ذات المخزون المنخفض (أقل من 5 قطع)
    const lowStockProducts = await prisma.productVariant.findMany({
      where: { stock: { lt: 5, gt: 0 } },
      include: { product: { select: { name: true, images: true } } },
      take: 5,
    });

    // 4. آخر 5 منتجات مضافة
    const recentProducts = await prisma.product.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      select: { id: true, name: true, images: true, createdAt: true, category: { select: { name: true } } }
    });

    return NextResponse.json({
      products: productsCount,
      packages: packagesCount,
      users: usersCount,
      categories: categoriesCount,
      stockValue: stockValue,
      featured: featuredCount,
      lowStock: lowStockProducts,
      recentProducts: recentProducts,
    });
  } catch (error) {
    console.error('Stats Error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ في جلب الإحصائيات' },
      { status: 500 }
    );
  }
}