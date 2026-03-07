import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'لم يتم اختيار صورة' }, { status: 400 });
    }

    // تحويل الملف إلى Buffer ثم إلى Base64
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const base64Image = buffer.toString('base64');

    // إرسال الصورة لـ ImgBB
    const imgbbFormData = new FormData();
    imgbbFormData.append('image', base64Image);

    const response = await fetch(
      `https://api.imgbb.com/1/upload?key=${process.env.IMGBB_API_KEY}`,
      {
        method: 'POST',
        body: imgbbFormData,
      }
    );

    const data = await response.json();

    if (!data.success) {
      console.error('ImgBB Error:', data);
      return NextResponse.json({ error: 'فشل رفع الصورة على ImgBB' }, { status: 500 });
    }

    return NextResponse.json({ url: data.data.url });
  } catch (error) {
    console.error('Upload Error:', error);
    return NextResponse.json({ error: 'حدث خطأ أثناء رفع الصورة' }, { status: 500 });
  }
}