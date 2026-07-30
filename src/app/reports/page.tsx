import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { getDashboardStats, getDealsByStatus, getMonthlyRevenue, getInvoices } from '@/lib/data';
import { PageHeader } from '@/components/ui/PageHeader';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { DealsByStatusChart } from '@/components/dashboard/DealsByStatusChart';
import { RevenueChart } from '@/components/dashboard/RevenueChart';
import { formatCurrency } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function ReportsPage() {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const [stats, dealsByStatus, monthlyRevenue, invoices] = await Promise.all([
    getDashboardStats(),
    getDealsByStatus(),
    getMonthlyRevenue(),
    getInvoices(),
  ]);

  const totalOutstanding = invoices
    .filter((i) => i.status === 'SENT' || i.status === 'OVERDUE')
    .reduce((sum, i) => sum + Number(i.total), 0);
  const totalPaid = invoices.filter((i) => i.status === 'PAID').reduce((sum, i) => sum + Number(i.total), 0);

  return (
    <div>
      <PageHeader title="Hisobotlar" description="Biznes ko‘rsatkichlari va tahlili" />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Umumiy daromad</p>
            <p className="text-2xl font-bold">{formatCurrency(stats.totalRevenue)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">To‘langan</p>
            <p className="text-2xl font-bold">{formatCurrency(totalPaid)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Qarzdorlik</p>
            <p className="text-2xl font-bold">{formatCurrency(totalOutstanding)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Yutuqli bitimlar</p>
            <p className="text-2xl font-bold">{stats.wonDeals}</p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <DealsByStatusChart data={dealsByStatus} />
        <RevenueChart data={monthlyRevenue} />
      </div>
    </div>
  );
}
