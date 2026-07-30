import Link from 'next/link';
import { redirect, notFound } from 'next/navigation';
import { auth } from '@/lib/auth';
import { getInvoiceById } from '@/lib/data';
import { updateInvoiceStatus, deleteInvoice } from '@/lib/actions';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import { formatCurrency, formatDate } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function InvoiceDetailPage({ params }: { params: { id: string } }) {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const invoice = await getInvoiceById(params.id);
  if (!invoice) notFound();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">{invoice.number}</h1>
          <p className="text-muted-foreground">{formatDate(invoice.issueDate)} chiqarilgan</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge status={invoice.status}>{invoice.status}</Badge>
          <form action={deleteInvoice.bind(null, invoice.id)}>
            <Button type="submit" variant="danger" size="sm">O‘chirish</Button>
          </form>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Buyurtmachi</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="font-medium">{invoice.company?.name || `${invoice.contact?.firstName} ${invoice.contact?.lastName || ''}` || '—'}</p>
            {invoice.company && (
              <>
                <p className="text-sm text-muted-foreground">{[invoice.company.address, invoice.company.city, invoice.company.country].filter(Boolean).join(', ')}</p>
                <p className="text-sm text-muted-foreground">{invoice.company.email}</p>
                <p className="text-sm text-muted-foreground">{invoice.company.phone}</p>
              </>
            )}
            {invoice.deal && (
              <p className="text-sm">
                Bitim: <Link href={`/deals/${invoice.deal.id}`} className="text-primary hover:underline">{invoice.deal.title}</Link>
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Holatni o‘zgartirish</CardTitle>
          </CardHeader>
          <CardContent>
            <form action={updateInvoiceStatus.bind(null, invoice.id)} className="flex gap-2">
              <select name="status" defaultValue={invoice.status} className="input rounded-md border px-3 py-2 text-sm">
                <option value="DRAFT">Qoralama</option>
                <option value="SENT">Yuborildi</option>
                <option value="PAID">To‘landi</option>
                <option value="OVERDUE">Muddati o‘tgan</option>
                <option value="CANCELLED">Bekor qilindi</option>
              </select>
              <Button type="submit" size="sm">Yangilash</Button>
            </form>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Xizmatlar / mahsulotlar</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tavsif</TableHead>
                <TableHead className="text-right">Miqdor</TableHead>
                <TableHead className="text-right">Birlik narxi</TableHead>
                <TableHead className="text-right">Summa</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoice.items.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{item.description}</TableCell>
                  <TableCell className="text-right">{Number(item.quantity)}</TableCell>
                  <TableCell className="text-right">{formatCurrency(Number(item.unitPrice))}</TableCell>
                  <TableCell className="text-right">{formatCurrency(Number(item.amount))}</TableCell>
                </TableRow>
              ))}
              <TableRow>
                <TableCell colSpan={3} className="text-right font-medium">Subtotal</TableCell>
                <TableCell className="text-right font-medium">{formatCurrency(Number(invoice.subtotal))}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell colSpan={3} className="text-right font-medium">QQS ({Number(invoice.taxRate)}%)</TableCell>
                <TableCell className="text-right font-medium">{formatCurrency(Number(invoice.taxAmount))}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell colSpan={3} className="text-right text-lg font-bold">Jami</TableCell>
                <TableCell className="text-right text-lg font-bold">{formatCurrency(Number(invoice.total))}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
          {invoice.notes && (
            <div className="mt-4">
              <p className="text-sm text-muted-foreground">{invoice.notes}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
