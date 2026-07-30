import Link from 'next/link';
import { redirect, notFound } from 'next/navigation';
import { auth } from '@/lib/auth';
import { getDealById } from '@/lib/data';
import { createNote, deleteDeal } from '@/lib/actions';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Textarea } from '@/components/ui/Textarea';
import { Label } from '@/components/ui/Label';
import { formatDate, formatCurrency } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function DealDetailPage({ params }: { params: { id: string } }) {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const deal = await getDealById(params.id);
  if (!deal) notFound();

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">{deal.title}</h1>
          <p className="text-muted-foreground">Ehtimollik: {deal.probability}% • {formatCurrency(Number(deal.value))}</p>
          <Badge status={deal.status} className="mt-2">{deal.status}</Badge>
        </div>
        <form action={deleteDeal.bind(null, deal.id)}>
          <Button type="submit" variant="danger" size="sm">O‘chirish</Button>
        </form>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Tafsilotlar</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-sm text-muted-foreground">Kompaniya</p>
              <p className="font-medium">{deal.company ? <Link href={`/companies/${deal.company.id}`} className="text-primary hover:underline">{deal.company.name}</Link> : '—'}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Aloqa shaxsi</p>
              <p className="font-medium">{deal.contact ? <Link href={`/contacts/${deal.contact.id}`} className="text-primary hover:underline">{deal.contact.firstName} {deal.contact.lastName}</Link> : '—'}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Egasi</p>
              <p className="font-medium">{deal.owner.name || deal.owner.email}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Kutilayotgan yopilish</p>
              <p className="font-medium">{deal.expectedClose ? formatDate(deal.expectedClose) : '—'}</p>
            </div>
            <div className="sm:col-span-2">
              <p className="text-sm text-muted-foreground">Tavsif</p>
              <p className="font-medium">{deal.description || '—'}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Hisob-fakturalar</CardTitle>
          </CardHeader>
          <CardContent>
            {deal.invoices.length > 0 ? (
              <ul className="space-y-2">
                {deal.invoices.map((inv) => (
                  <li key={inv.id} className="flex justify-between text-sm">
                    <Link href={`/invoices/${inv.id}`} className="text-primary hover:underline">{inv.number}</Link>
                    <Badge status={inv.status}>{inv.status}</Badge>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">Hisob-fakturalar yo‘q</p>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Vazifalar</CardTitle>
          </CardHeader>
          <CardContent>
            {deal.tasks.length > 0 ? (
              <ul className="space-y-2">
                {deal.tasks.map((task) => (
                  <li key={task.id} className="flex items-center justify-between rounded-md border p-2">
                    <span>{task.title}</span>
                    <div className="flex items-center gap-2">
                      <Badge status={task.status}>{task.status}</Badge>
                      <span className="text-xs text-muted-foreground">{task.dueDate ? formatDate(task.dueDate) : '—'}</span>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">Vazifalar yo‘q</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Izohlar</CardTitle>
          </CardHeader>
          <CardContent>
            <form action={createNote} className="mb-4 space-y-3">
              <input type="hidden" name="dealId" value={deal.id} />
              <div>
                <Label htmlFor="note">Yangi izoh</Label>
                <Textarea id="note" name="content" rows={3} required />
              </div>
              <Button type="submit" size="sm">Qo‘shish</Button>
            </form>
            <ul className="space-y-3">
              {deal.notes.map((note) => (
                <li key={note.id} className="rounded-md border p-3">
                  <p className="text-sm">{note.content}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{note.author.name} — {formatDate(note.createdAt)}</p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
