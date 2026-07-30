import Link from 'next/link';
import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { getDeals } from '@/lib/data';
import { PageHeader } from '@/components/ui/PageHeader';
import { SearchInput } from '@/components/ui/SearchInput';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { formatCurrency, formatDate } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function DealsPage({ searchParams }: { searchParams?: { q?: string; status?: string } }) {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const deals = await getDeals(searchParams?.status as any, searchParams?.q);

  return (
    <div>
      <PageHeader title="Bitimlar" description="Savdo jarayonlari va bitimlar" action={{ label: 'Yangi bitim', href: '/deals/new' }} />
      <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center">
        <SearchInput placeholder="Bitim qidirish..." />
        <div className="flex gap-2">
          {['LEAD', 'QUALIFIED', 'PROPOSAL', 'NEGOTIATION', 'WON', 'LOST'].map((s) => (
            <Link
              key={s}
              href={`/deals?status=${s}`}
              className="rounded-md border px-2 py-1 text-xs font-medium hover:bg-accent"
            >
              {s}
            </Link>
          ))}
          <Link href="/deals" className="rounded-md border px-2 py-1 text-xs font-medium hover:bg-accent">Barchasi</Link>
        </div>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nomi</TableHead>
              <TableHead>Kompaniya</TableHead>
              <TableHead>Qiymat</TableHead>
              <TableHead>Holat</TableHead>
              <TableHead>Ehtimollik</TableHead>
              <TableHead>Yopilish</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {deals.map((deal) => (
              <TableRow key={deal.id}>
                <TableCell>
                  <Link href={`/deals/${deal.id}`} className="font-medium text-primary hover:underline">
                    {deal.title}
                  </Link>
                </TableCell>
                <TableCell>{deal.company?.name || deal.contact ? `${deal.contact?.firstName} ${deal.contact?.lastName || ''}` : '—'}</TableCell>
                <TableCell>{formatCurrency(Number(deal.value))}</TableCell>
                <TableCell>
                  <Badge status={deal.status}>{deal.status}</Badge>
                </TableCell>
                <TableCell>{deal.probability}%</TableCell>
                <TableCell>{deal.expectedClose ? formatDate(deal.expectedClose) : '—'}</TableCell>
              </TableRow>
            ))}
            {deals.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-muted-foreground">
                  Bitimlar topilmadi
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
