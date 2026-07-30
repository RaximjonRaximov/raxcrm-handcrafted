import Link from 'next/link';
import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { getInvoices } from '@/lib/data';
import { PageHeader } from '@/components/ui/PageHeader';
import { SearchInput } from '@/components/ui/SearchInput';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { formatCurrency, formatDate } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function InvoicesPage({ searchParams }: { searchParams?: { q?: string; status?: string } }) {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const invoices = await getInvoices(searchParams?.status as any, searchParams?.q);

  return (
    <div>
      <PageHeader title="Hisob-fakturalar" description="To‘lov hujjatlari" action={{ label: 'Yangi hisob-faktura', href: '/invoices/new' }} />
      <div className="mb-4">
        <SearchInput placeholder="Raqam bo‘yicha qidirish..." />
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Raqam</TableHead>
              <TableHead>Kompaniya</TableHead>
              <TableHead>Summa</TableHead>
              <TableHead>Holat</TableHead>
              <TableHead>Chiqarilgan</TableHead>
              <TableHead>Muddat</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((invoice) => (
              <TableRow key={invoice.id}>
                <TableCell>
                  <Link href={`/invoices/${invoice.id}`} className="font-medium text-primary hover:underline">
                    {invoice.number}
                  </Link>
                </TableCell>
                <TableCell>{invoice.company?.name || invoice.contact?.firstName || '—'}</TableCell>
                <TableCell>{formatCurrency(Number(invoice.total))}</TableCell>
                <TableCell>
                  <Badge status={invoice.status}>{invoice.status}</Badge>
                </TableCell>
                <TableCell>{formatDate(invoice.issueDate)}</TableCell>
                <TableCell>{formatDate(invoice.dueDate)}</TableCell>
              </TableRow>
            ))}
            {invoices.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-muted-foreground">
                  Hisob-fakturalar topilmadi
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
