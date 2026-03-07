import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth'; // تم التحديث
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const slides = await prisma.globalProductHero.findMany({ orderBy: { order: 'asc' } });
    return NextResponse.json(slides);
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
    
    if (Array.isArray(data)) {
      await prisma.globalProductHero.deleteMany();
      const created = await prisma.globalProductHero.createMany({
        data: data.map((item, index) => ({ ...item, order: index }))
      });
      return NextResponse.json(created);
    } else {
      const slide = await prisma.globalProductHero.create({ data });
      return NextResponse.json(slide);
    }
  } catch (error) {
    return NextResponse.json({ error: 'حدث خطأ' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await auth(); // تم التحديث
    if (!session || (session.user as any)?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (id) {
      await prisma.globalProductHero.delete({ where: { id } });
    }
    
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'حدث خطأ' }, { status: 500 });
  }
}