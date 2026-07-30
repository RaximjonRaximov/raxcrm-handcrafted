import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { auth } from '@/lib/auth';

const inter = Inter({ subsets: ['latin', 'cyrillic'] });

export const metadata: Metadata = {
  title: 'RaxCRM — Qo‘lda yozilgan CRM',
  description: 'Next.js + Prisma + PostgreSQL asosida yaratilgan CRM/CMS tizimi',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();
  const isAuthPage = true; // middleware redirects

  return (
    <html lang="uz">
      <body className={inter.className}>
        {session?.user ? (
          <div className="flex min-h-screen">
            <Sidebar role={session.user.role} />
            <div className="flex flex-1 flex-col overflow-hidden">
              <Header user={session.user} />
              <main className="flex-1 overflow-y-auto bg-background p-6">{children}</main>
            </div>
          </div>
        ) : (
          <div className="flex min-h-screen items-center justify-center bg-muted/30">{children}</div>
        )}
      </body>
    </html>
  );
}
