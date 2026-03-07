import { prisma } from './prisma';

export function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function createAndSendOTP(email: string, name?: string): Promise<string> {
  const otpCode = generateOTP();
  const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 دقائق

  await prisma.user.update({
    where: { email },
    data: { otpCode, otpExpires },
  });

  const { sendOTPEmail } = await import('./email');
  await sendOTPEmail(email, otpCode, name);

  return otpCode;
}

export async function verifyOTP(email: string, code: string): Promise<boolean> {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user || !user.otpCode || !user.otpExpires) {
    return false;
  }

  if (user.otpCode !== code) {
    return false;
  }

  if (new Date() > user.otpExpires) {
    return false;
  }

  // مسح OTP وتفعيل الحساب
  await prisma.user.update({
    where: { email },
    data: {
      otpCode: null,
      otpExpires: null,
      emailVerified: new Date(),
    },
  });

  return true;
}