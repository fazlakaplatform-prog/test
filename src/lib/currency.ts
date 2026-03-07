import { prisma } from './prisma';

const API_KEY = process.env.EXCHANGE_RATE_API_KEY;
// استخدام الـ API Key الذي زودتني به
const API_URL = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/USD`;

/**
 * جلب سعر الصرف من الداتا بيز أو تحديثه إذا كان قديماً (أكثر من 24 ساعة)
 */
export const getExchangeRate = async (): Promise<number> => {
  const setting = await prisma.exchangeRate.findUnique({ where: { id: 'main' } });
  const now = new Date();
  const oneDayMs = 24 * 60 * 60 * 1000; // 24 ساعة

  // إذا لم يكن هناك سعر أو مرت 24 ساعة على آخر تحديث
  if (!setting || (now.getTime() - setting.updatedAt.getTime() > oneDayMs)) {
    return updateExchangeRate();
  }
  
  return setting.rate;
};

/**
 * تحديث سعر الصرف من الـ API الخارجي
 */
const updateExchangeRate = async (): Promise<number> => {
  try {
    if(!API_KEY) throw new Error("EXCHANGE_RATE_API_KEY is missing");
    
    const res = await fetch(API_URL);
    const data = await res.json();
    
    if (data.result !== 'success') throw new Error('Failed to fetch exchange rate');

    const rate = data.conversion_rates.EGP; // سعر الدولار بالجنيه

    // حفظ أو تحديث في الداتا بيز
    await prisma.exchangeRate.upsert({
      where: { id: 'main' },
      update: { rate },
      create: { id: 'main', rate },
    });

    console.log(`Exchange rate updated: 1 USD = ${rate} EGP`);
    return rate;
  } catch (error) {
    console.error('Error updating exchange rate:', error);
    // في حال الخطأ، نرجع السعر القديم إذا موجود أو قيمة افتراضية
    const fallback = await prisma.exchangeRate.findUnique({ where: { id: 'main' } });
    return fallback?.rate || 50; // قيمة افتراضية احتياطية
  }
};

/**
 * حساب السعر بالدولار مع إضافة 15% مصاريف فرق العملة
 */
export const calculateUSDPrice = (priceEGP: number, rate: number): number => {
  // المعادلة: (السعر بالجنيه / سعر الدولار) * 1.15
  const usdPrice = (priceEGP / rate) * 1.15;
  return Math.round(usdPrice * 100) / 100; // تقريب لأقرب رقمين عشريين
};