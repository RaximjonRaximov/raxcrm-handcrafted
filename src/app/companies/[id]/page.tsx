import Link from 'next/link';
import { redirect, notFound } from 'next/navigation';
import { auth } from '@/lib/auth';
import { getCompanyById } from '@/lib/data';
import { createNote, deleteCompany } from '@/lib/actions';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';
import { Label } from '@/components/ui/Label';
import { formatDate, formatCurrency } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function CompanyDetailPage({ params }: { params: { id: string } }) {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const company = await getCompanyById(params.id);
  if (!company) notFound();

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">{company.name}</h1>
          <p className="text-muted-foreground">{[company.industry, company.city, company.country].filter(Boolean).join(' • ') || '—'}</p>
        </div>
        <form action={deleteCompany.bind(null, company.id)}>
          <Button type="submit" variant="danger" size="sm">
            O‘chirish
          </Button>
        </form>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Tafsilotlar</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            {company.website && (
              <div>
                <p className="text-sm text-muted-foreground">Veb-sayt</p>
                <a href={company.website} target="_blank" rel="noreferrer" className="font-medium text-primary hover:underline">{company.website}</a>
              </div>
            )}
            {company.email && (
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium">{company.email}</p>
              </div>
            )}
            {company.phone && (
              <div>
                <p className="text-sm text-muted-foreground">Telefon</p>
                <p className="font-medium">{company.phone}</p>
              </div>
            )}
            <div>
              <p className="text-sm text-muted-foreground">Manzil</p>
              <p className="font-medium">{[company.address, company.city, company.country].filter(Boolean).join(', ') || '—'}</p>
            </div>
            <div className="sm:col-span-2">
              <p className="text-sm text-muted-foreground">Tavsif</p>
              <p className="font-medium">{company.description || '—'}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Umumiy qiymat</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{formatCurrency(company.deals.reduce((sum, d) => sum + Number(d.value), 0))}</p>
            <p className="text-sm text-muted-foreground">{company.deals.length} ta bitim</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Kontaktlar</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {company.contacts.map((contact) => (
                <li key={contact.id}>
                  <Link href={`/contacts/${contact.id}`} className="text-primary hover:underline font-medium">
                    {contact.firstName} {contact.lastName}
                  </Link>
                  <p className="text-sm text-muted-foreground">{contact.jobTitle || '—'}</p>
                </li>
              ))}
              {company.contacts.length === 0 && <p className="text-sm text-muted-foreground">Kontaktlar yo‘q</p>}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Bitimlar</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {company.deals.map((deal) => (
                <li key={deal.id} className="flex justify-between">
                  <Link href={`/deals/${deal.id}`} className="text-primary hover:underline font-medium">{deal.title}</Link>
                  <span className="text-sm font-semibold">{formatCurrency(Number(deal.value))}</span>
                </li>
              ))}
              {company.deals.length === 0 && <p className="text-sm text-muted-foreground">Bitimlar yo‘q</p>}
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Izohlar</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={createNote} className="mb-4 space-y-3">
            <input type="hidden" name="companyId" value={company.id} />
            <div>
              <Label htmlFor="note">Yangi izoh</Label>
              <Textarea id="note" name="content" rows={3} required />
            </div>
            <Button type="submit" size="sm">Qo‘shish</Button>
          </form>
          <ul className="space-y-3">
            {company.notes.map((note) => (
              <li key={note.id} className="rounded-md border p-3">
                <p className="text-sm">{note.content}</p>
                <p className="mt-1 text-xs text-muted-foreground">{note.author.name} — {formatDate(note.createdAt)}</p>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
