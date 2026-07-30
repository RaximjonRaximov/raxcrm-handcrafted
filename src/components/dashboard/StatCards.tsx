'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Users, Building2, Handshake, Banknote, ClipboardList, Trophy } from 'lucide-react';

export function StatCards({ stats }: { stats: import('@/lib/data').DashboardStats }) {
  const cards = [
    { title: 'Kontaktlar', value: stats.totalContacts, icon: Users, color: 'text-blue-600' },
    { title: 'Kompaniyalar', value: stats.totalCompanies, icon: Building2, color: 'text-emerald-600' },
    { title: 'Bitimlar', value: stats.totalDeals, icon: Handshake, color: 'text-violet-600' },
    { title: 'Yakuniy daromad', value: formatCurrency(stats.totalRevenue), icon: Banknote, color: 'text-amber-600' },
    { title: 'Ochiq vazifalar', value: stats.openTasks, icon: ClipboardList, color: 'text-rose-600' },
    { title: 'Yutuqli bitimlar', value: stats.wonDeals, icon: Trophy, color: 'text-cyan-600' },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Card key={card.title}>
            <CardContent className="flex items-center justify-between p-6">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{card.title}</p>
                <p className="mt-1 text-3xl font-bold">{card.value}</p>
              </div>
              <Icon className={`h-8 w-8 ${card.color}`} />
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
