import LoginPageClient from './LoginPageClient';

// لا نحتاج لـ generateStaticParams أو setStaticParamsLocale هنا لأن الـ Layout أصبح ديناميكياً

export default function LoginPage() {
  return <LoginPageClient />;
}