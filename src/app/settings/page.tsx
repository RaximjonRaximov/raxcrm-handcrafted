import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { formatDate } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function SettingsPage() {
  const session = await auth();
  if (!session?.user) redirect('/login');

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Sozlamalar</h1>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Profil</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p>
              <span className="text-muted-foreground">Ism:</span> {session.user.name || '—'}
            </p>
            <p>
              <span className="text-muted-foreground">Email:</span> {session.user.email}
            </p>
            <p>
              <span className="text-muted-foreground">Rol:</span> {session.user.role}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Tizim haqida</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>RaxCRM — qo‘lda yozilgan Next.js + Prisma + PostgreSQL CRM.</p>
            <p>Versiya: 0.1.0</p>
            <p>Loyiha: https://github.com/RaximjonRaximov/raxcrm-handcrafted</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
