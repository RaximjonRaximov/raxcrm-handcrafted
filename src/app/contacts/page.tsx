import Link from 'next/link';
import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { getContacts } from '@/lib/data';
import { PageHeader } from '@/components/ui/PageHeader';
import { SearchInput } from '@/components/ui/SearchInput';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { initials, formatDate } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function ContactsPage({ searchParams }: { searchParams?: { q?: string } }) {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const query = searchParams?.q;
  const contacts = await getContacts(query);

  return (
    <div>
      <PageHeader title="Kontaktlar" description="Barcha aloqa shaxslari ro‘yxati" action={{ label: 'Yangi kontakt', href: '/contacts/new' }} />
      <div className="mb-4">
        <SearchInput placeholder="Kontakt qidirish..." />
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Shaxs</TableHead>
              <TableHead>Kompaniya</TableHead>
              <TableHead>Email / Telefon</TableHead>
              <TableHead>Holat</TableHead>
              <TableHead>Qo'shilgan</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {contacts.map((contact) => (
              <TableRow key={contact.id}>
                <TableCell>
                  <Link href={`/contacts/${contact.id}`} className="flex items-center gap-3 font-medium text-primary hover:underline">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-xs font-semibold">
                      {initials(`${contact.firstName} ${contact.lastName || ''}`)}
                    </span>
                    {contact.firstName} {contact.lastName}
                  </Link>
                </TableCell>
                <TableCell>{contact.company?.name || '—'}</TableCell>
                <TableCell>
                  <div className="text-sm">{contact.email || '—'}</div>
                  <div className="text-xs text-muted-foreground">{contact.phone || '—'}</div>
                </TableCell>
                <TableCell>
                  <Badge status={contact.status}>{contact.status}</Badge>
                </TableCell>
                <TableCell>{formatDate(contact.createdAt)}</TableCell>
              </TableRow>
            ))}
            {contacts.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="text-center text-muted-foreground">
                  Kontaktlar topilmadi
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
