import Link from 'next/link';
import { redirect, notFound } from 'next/navigation';
import { auth } from '@/lib/auth';
import { getContactById } from '@/lib/data';
import { createNote, deleteContact } from '@/lib/actions';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Textarea } from '@/components/ui/Textarea';
import { Label } from '@/components/ui/Label';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import { formatDate, formatCurrency, initials } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function ContactDetailPage({ params }: { params: { id: string } }) {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const contact = await getContactById(params.id);
  if (!contact) notFound();

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground">
            {initials(`${contact.firstName} ${contact.lastName || ''}`)}
          </div>
          <div>
            <h1 className="text-2xl font-bold">
              {contact.firstName} {contact.lastName}
            </h1>
            <p className="text-muted-foreground">{contact.jobTitle || '—'}</p>
            <Badge status={contact.status}>{contact.status}</Badge>
          </div>
        </div>
        <form action={deleteContact.bind(null, contact.id)}>
          <Button type="submit" variant="danger" size="sm">
            O‘chirish
          </Button>
        </form>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Ma’lumotlar</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-sm text-muted-foreground">Kompaniya</p>
              <p className="font-medium">{contact.company ? <Link href={`/companies/${contact.company.id}`} className="text-primary hover:underline">{contact.company.name}</Link> : '—'}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium">{contact.email || '—'}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Telefon</p>
              <p className="font-medium">{contact.phone || '—'}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Manba</p>
              <p className="font-medium">{contact.source || '—'}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Qo'shilgan</p>
              <p className="font-medium">{formatDate(contact.createdAt)}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Bitimlar</CardTitle>
          </CardHeader>
          <CardContent>
            {contact.deals.length > 0 ? (
              <ul className="space-y-2">
                {contact.deals.map((deal) => (
                  <li key={deal.id} className="flex items-center justify-between rounded-md border p-2">
                    <Link href={`/deals/${deal.id}`} className="font-medium text-primary hover:underline">{deal.title}</Link>
                    <span className="text-sm font-semibold">{formatCurrency(Number(deal.value))}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">Bitimlar yo‘q</p>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Izohlar</CardTitle>
          </CardHeader>
          <CardContent>
            <form action={createNote} className="mb-4 space-y-3">
              <input type="hidden" name="contactId" value={contact.id} />
              <div>
                <Label htmlFor="note">Yangi izoh</Label>
                <Textarea id="note" name="content" rows={3} required />
              </div>
              <Button type="submit" size="sm">Qo‘shish</Button>
            </form>
            <ul className="space-y-3">
              {contact.notes.map((note) => (
                <li key={note.id} className="rounded-md border p-3">
                  <p className="text-sm">{note.content}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {note.author.name} — {formatDate(note.createdAt)}
                  </p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
