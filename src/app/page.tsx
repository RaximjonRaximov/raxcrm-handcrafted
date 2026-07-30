import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { getDashboardStats, getDealsByStatus, getMonthlyRevenue, getRecentActivities, getUpcomingEvents } from '@/lib/data';
import { StatCards } from '@/components/dashboard/StatCards';
import { DealsByStatusChart } from '@/components/dashboard/DealsByStatusChart';
import { RevenueChart } from '@/components/dashboard/RevenueChart';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { UpcomingEvents } from '@/components/dashboard/UpcomingEvents';
import { PageHeader } from '@/components/ui/PageHeader';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const [stats, dealsByStatus, monthlyRevenue, activities, events] = await Promise.all([
    getDashboardStats(),
    getDealsByStatus(),
    getMonthlyRevenue(),
    getRecentActivities(8),
    getUpcomingEvents(5),
  ]);

  return (
    <div>
      <PageHeader title="Boshqaruv paneli" description="Asosiy ko‘rsatkichlar, bitimlar va hisobotlar" />
      <StatCards stats={stats} />
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <DealsByStatusChart data={dealsByStatus} />
        <RevenueChart data={monthlyRevenue} />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <RecentActivity activities={activities} />
        <UpcomingEvents events={events} />
      </div>
    </div>
  );
}
