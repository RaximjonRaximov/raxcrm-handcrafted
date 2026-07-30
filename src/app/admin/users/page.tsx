import { redirect, notFound } from 'next/navigation';
import { auth } from '@/lib/auth';
import { getUsers } from '@/lib/data';
import { toggleUserActive } from '@/lib/actions';
import { PageHeader } from '@/components/ui/PageHeader';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatDate } from '@/lib/utils';
import { Role } from '@prisma/client';

export const dynamic = 'force-dynamic';

export default async function UsersPage() {
  const session = await auth();
  if (session?.user?.role !== Role.ADMIN) {
    redirect('/');
  }

  const users = await getUsers();

  return (
    <div>
      <PageHeader title="Foydalanuvchilar" description="Tizim foydalanuvchilarini boshqarish" action={{ label: 'Yangi foydalanuvchi', href: '/admin/users/new' }} />
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Ism</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Rol</TableHead>
              <TableHead>Holat</TableHead>
              <TableHead>Qo'shilgan</TableHead>
              <TableHead>Bitimlar</TableHead>
              <TableHead>Vazifalar</TableHead>
              <TableHead>Amal</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell className="font-medium">{user.name || '—'}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>
                  <Badge status={user.role}>{user.role}</Badge>
                </TableCell>
                <TableCell>{user.isActive ? 'Faol' : 'Nofaol'}</TableCell>
                <TableCell>{formatDate(user.createdAt)}</TableCell>
                <TableCell>{(user as any)._count.createdDeals}</TableCell>
                <TableCell>{(user as any)._count.assignedTasks}</TableCell>
                <TableCell>
                  <form action={toggleUserActive.bind(null, user.id, !user.isActive)}>
                    <Button type="submit" variant={user.isActive ? 'outline' : 'primary'} size="sm">
                      {user.isActive ? 'O‘chirish' : 'Yoqish'}
                    </Button>
                  </form>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
