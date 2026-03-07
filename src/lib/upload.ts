export async function uploadToImgBB(file: File): Promise<string> {
  const formData = new FormData();
  formData.append('image', file);

  const response = await fetch(
    `https://api.imgbb.com/1/upload?key=${process.env.IMGBB_API_KEY}`,
    {
      method: 'POST',
      body: formData,
    }
  );

  const data = await response.json();

  if (!data.success) {
    throw new Error('فشل في رفع الصورة');
  }

  return data.data.url;
}

export async function uploadMultipleImages(files: File[]): Promise<string[]> {
  const urls: string[] = [];
  
  for (const file of files) {
    const url = await uploadToImgBB(file);
    urls.push(url);
  }
  
  return urls;
}