import Link from 'next/link';
import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { getTasks, getDeals, getUsers } from '@/lib/data';
import { createTask } from '@/lib/actions';
import { PageHeader } from '@/components/ui/PageHeader';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatDate } from '@/lib/utils';
import { TaskForm } from '@/components/forms/TaskForm';

export const dynamic = 'force-dynamic';

export default async function TasksPage() {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const [tasks, deals, users] = await Promise.all([getTasks(), getDeals(), getUsers()]);

  return (
    <div>
      <PageHeader title="Vazifalar" description="Bitimlar va topshiriqlar" />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vazifa</TableHead>
                  <TableHead>Bitim</TableHead>
                  <TableHead>Bajaruvchi</TableHead>
                  <TableHead>Muddat</TableHead>
                  <TableHead>Muhimlik</TableHead>
                  <TableHead>Holat</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tasks.map((task) => (
                  <TableRow key={task.id}>
                    <TableCell className="font-medium">{task.title}</TableCell>
                    <TableCell>{task.deal ? <Link href={`/deals/${task.deal.id}`} className="text-primary hover:underline">{task.deal.title}</Link> : '—'}</TableCell>
                    <TableCell>{task.assignedTo?.name || '—'}</TableCell>
                    <TableCell>{task.dueDate ? formatDate(task.dueDate) : '—'}</TableCell>
                    <TableCell>
                      <Badge status={task.priority}>{task.priority}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge status={task.status}>{task.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
                {tasks.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center text-muted-foreground">
                      Vazifalar topilmadi
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </div>
        <CardWrapper>
          <h3 className="mb-4 text-lg font-semibold">Yangi vazifa</h3>
          <TaskForm deals={deals} users={users.map((u) => ({ id: u.id, name: u.name, email: u.email }))} action={createTask} />
        </CardWrapper>
      </div>
    </div>
  );
}

function CardWrapper({ children }: { children: React.ReactNode }) {
  return <div className="rounded-lg border border-border bg-card p-6 shadow-sm">{children}</div>;
}
