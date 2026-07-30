import Link from 'next/link';
import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { getCompanies } from '@/lib/data';
import { PageHeader } from '@/components/ui/PageHeader';
import { SearchInput } from '@/components/ui/SearchInput';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Building2 } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function CompaniesPage({ searchParams }: { searchParams?: { q?: string } }) {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const query = searchParams?.q;
  const companies = await getCompanies(query);

  return (
    <div>
      <PageHeader title="Kompaniyalar" description="Mijoz va potensial kompaniyalar" action={{ label: 'Yangi kompaniya', href: '/companies/new' }} />
      <div className="mb-4">
        <SearchInput placeholder="Kompaniya qidirish..." />
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nomi</TableHead>
              <TableHead>Soha</TableHead>
              <TableHead>Joylashuv</TableHead>
              <TableHead>Kontaktlar</TableHead>
              <TableHead>Bitimlar</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {companies.map((company) => (
              <TableRow key={company.id}>
                <TableCell>
                  <Link href={`/companies/${company.id}`} className="flex items-center gap-2 font-medium text-primary hover:underline">
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                    {company.name}
                  </Link>
                </TableCell>
                <TableCell>{company.industry || '—'}</TableCell>
                <TableCell>{[company.city, company.country].filter(Boolean).join(', ') || '—'}</TableCell>
                <TableCell>{(company as any)._count.contacts}</TableCell>
                <TableCell>{(company as any)._count.deals}</TableCell>
              </TableRow>
            ))}
            {companies.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="text-center text-muted-foreground">
                  Kompaniyalar topilmadi
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
