import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { Role } from '@prisma/client';
import { createUser } from '@/lib/actions';
import { PageHeader } from '@/components/ui/PageHeader';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';

export const dynamic = 'force-dynamic';

export default async function NewUserPage() {
  const session = await auth();
  if (session?.user?.role !== Role.ADMIN) redirect('/');

  return (
    <div>
      <PageHeader title="Yangi foydalanuvchi" description="Admin yoki boshqa rol foydalanuvchisini qo‘shing" />
      <form action={createUser} className="max-w-xl space-y-6">
        <div>
          <Label htmlFor="name">Ism</Label>
          <Input id="name" name="name" required />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required />
        </div>
        <div>
          <Label htmlFor="password">Parol</Label>
          <Input id="password" name="password" type="password" minLength={6} required />
        </div>
        <div>
          <Label htmlFor="role">Rol</Label>
          <Select id="role" name="role" required>
            <option value="ADMIN">Admin</option>
            <option value="MANAGER">Manager</option>
            <option value="SALES">Sales</option>
            <option value="VIEWER">Viewer</option>
          </Select>
        </div>
        <div className="flex items-center gap-2">
          <input id="isActive" name="isActive" type="checkbox" value="true" defaultChecked className="h-4 w-4 rounded border-border" />
          <Label htmlFor="isActive">Faol</Label>
        </div>
        <Button type="submit">Saqlash</Button>
      </form>
    </div>
  );
}
