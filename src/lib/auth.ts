import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "./prisma";
import type { NextAuthConfig } from "next-auth";
import { headers } from "next/headers";
import type { DefaultSession } from "next-auth";

// 1. تعريف أنواع إضافية لـ TypeScript (Type Augmentation)
// هذا الجزء يضمن ظهور id و role في جلسة المستخدم
declare module "next-auth" {
  interface User {
    id: string;
    role: string;
  }
  interface Session {
    user: {
      id: string;
      role: string;
    } & DefaultSession["user"];
  }
}

// 2. دوال المساعدة
const getIpAddress = async () => {
  try {
    const headersList = await headers();
    const forwardedFor = headersList.get('x-forwarded-for');
    if (forwardedFor) return forwardedFor.split(',')[0].trim();
    return headersList.get('x-real-ip') || 'Unknown';
  } catch (e) { return 'Unknown'; }
};

const isPrivateIp = (ip: string) => {
  if (!ip || ip === 'Unknown' || ip === '::1' || ip === '127.0.0.1') return true;
  if (ip.startsWith('192.168.') || ip.startsWith('10.') || ip.startsWith('172.')) return true;
  return false;
};

const getGeoLocation = async (ip: string) => {
  if (isPrivateIp(ip)) return { country: 'جهاز محلي', city: 'Local' };
  try {
    const res = await fetch(`http://ip-api.com/json/${ip}?fields=status,country,city`);
    const data = await res.json();
    if (data.status === 'success') return { country: data.country, city: data.city };
    return { country: 'غير معروف', city: '' };
  } catch (error) { return { country: 'غير معروف', city: '' }; }
};

const parseUserAgent = (ua: string | null) => {
  if (!ua) return { browser: "غير معروف", os: "غير معروف" };
  let browser = "متصفح غير معروف", os = "نظام غير معروف";
  if (ua.includes("Windows NT 10.0")) os = "Windows 10/11";
  else if (ua.includes("Mac OS X")) { const match = ua.match(/Mac OS X (\d+[._]\d+)/); os = match ? `macOS ${match[1].replace('_', '.')}` : "macOS"; }
  else if (ua.includes("Android")) { const match = ua.match(/Android (\d+(\.\d+)?)/); os = match ? `Android ${match[1]}` : "Android"; }
  else if (ua.includes("iPhone OS") || ua.includes("iPad")) { const match = ua.match(/OS (\d+[._]\d+)/); os = match ? `iOS ${match[1].replace('_', '.')}` : "iOS"; }
  else if (ua.includes("Linux")) os = "Linux";

  if (ua.includes("Edg/")) { const match = ua.match(/Edg\/(\d+(\.\d+)?)/); browser = match ? `Edge ${match[1]}` : "Edge"; }
  else if (ua.includes("OPR/") || ua.includes("Opera")) { const match = ua.match(/OPR\/(\d+(\.\d+)?)/); browser = match ? `Opera ${match[1]}` : "Opera"; }
  else if (ua.includes("Firefox/") || ua.includes("FxiOS/")) { const match = ua.match(/Firefox\/(\d+(\.\d+)?)/); browser = match ? `Firefox ${match[1]}` : "Firefox"; }
  else if (ua.includes("SamsungBrowser/")) { const match = ua.match(/SamsungBrowser\/(\d+(\.\d+)?)/); browser = match ? `Samsung Internet ${match[1]}` : "Samsung Internet"; }
  else if (ua.includes("Chrome/") && !ua.includes("Edg/") && !ua.includes("OPR/")) { const match = ua.match(/Chrome\/(\d+(\.\d+)?)/); browser = match ? `Chrome ${match[1]}` : "Chrome"; }
  else if (ua.includes("Safari/") && !ua.includes("Chrome/")) { const match = ua.match(/Version\/(\d+(\.\d+)?)/); browser = match ? `Safari ${match[1]}` : "Safari"; }
  return { browser, os };
};

// 3. إعداد المحول (Adapter) المخصص
const baseAdapter = PrismaAdapter(prisma);

const customAdapter = {
  ...baseAdapter,
  createSession: async (sessionData: any) => {
    let userAgentString = null, ip = 'Unknown', geo = { country: 'غير معروف', city: '' };
    try {
      const headersList = await headers();
      userAgentString = headersList.get('user-agent');
      ip = await getIpAddress();
      geo = await getGeoLocation(ip);
    } catch (e) {}
    const { browser, os } = parseUserAgent(userAgentString);
    const formattedUA = `${browser} - ${os}`;
    return prisma.session.create({
      data: { ...sessionData, userAgent: formattedUA, ip: ip, country: geo.country, city: geo.city, lastAccessed: new Date() },
    });
  },
};

// 4. تعريف الإعدادات (Config)
export const authOptions: NextAuthConfig = {
  // استخدام 'as any' لتجاوز خطأ عدم توافق الأنواع بين الإصدارات
  adapter: customAdapter as any,
  session: { strategy: "database" },
  providers: [
    Google({ clientId: process.env.GOOGLE_CLIENT_ID!, clientSecret: process.env.GOOGLE_CLIENT_SECRET! }),
    Credentials({
      name: "Credentials",
      credentials: { email: { label: "Email", type: "text" }, password: { label: "Password", type: "password" } },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        const user = await prisma.user.findUnique({ where: { email: credentials.email as string } });
        if (!user || !user.password) return null;
        const isValid = await bcrypt.compare(credentials.password as string, user.password);
        if (!isValid) return null;
        return { id: user.id, name: user.name, email: user.email, image: user.image, role: user.role };
      },
    }),
  ],
  callbacks: {
    async session({ session, user }) {
      if (session.user) { 
        session.user.id = user.id; 
        session.user.role = user.role; 
      }
      try {
        const headersList = await headers();
        const cookieHeader = headersList.get('cookie') || '';
        const sessionTokenMatch = cookieHeader.match(/authjs\.session-token=([^;]+)/) || cookieHeader.match(/next-auth\.session-token=([^;]+)/);
        if (sessionTokenMatch) {
          await prisma.session.updateMany({ where: { sessionToken: sessionTokenMatch[1] }, data: { lastAccessed: new Date() } });
        }
      } catch (e) {}
      return session;
    },
  },
  pages: { signIn: "/login", error: "/login" },
};

// 5. تصدير المتغيرات اللازمة
export const { handlers, signIn, signOut, auth } = NextAuth(authOptions);

// دالة بديلة للتوافق مع الاستيرادات القديمة
export const getServerSession = async () => auth();