import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Al-Tayeb Furniture',
  description: 'Furniture store',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // لا تضع وسوم html أو body هنا
  return children;
}