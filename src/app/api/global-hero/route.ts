import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth'; // تم التحديث لـ v5
import { prisma } from '@/lib/prisma';

// جلب السلايدرات
export async function GET() {
  try {
    const slides = await prisma.globalCategoryHero.findMany({
      orderBy: { order: 'asc' },
    });
    return NextResponse.json(slides);
  } catch (error) {
    return NextResponse.json({ error: 'حدث خطأ' }, { status: 500 });
  }
}

// إنشاء أو تحديث (Upsert)
export async function POST(request: NextRequest) {
  try {
    const session = await auth(); // تم التحديث
    if (!session || (session.user as any)?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    const data = await request.json();
    
    if (Array.isArray(data)) {
        // حذف القديم وإنشاء الجديد
        await prisma.globalCategoryHero.deleteMany();
        const created = await prisma.globalCategoryHero.createMany({
            data: data.map((item, index) => ({ ...item, order: index }))
        });
        return NextResponse.json(created);
    } else {
        const slide = await prisma.globalCategoryHero.create({ data });
        return NextResponse.json(slide);
    }
  } catch (error) {
    return NextResponse.json({ error: 'حدث خطأ' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
    try {
      const session = await auth(); // تم التحديث
      if (!session || (session.user as any)?.role !== 'ADMIN') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      
      const { searchParams } = new URL(request.url);
      const id = searchParams.get('id');
      
      await prisma.globalCategoryHero.delete({ where: { id: String(id) } });
      return NextResponse.json({ success: true });
    } catch (error) {
      return NextResponse.json({ error: 'Error' }, { status: 500 });
    }
  }