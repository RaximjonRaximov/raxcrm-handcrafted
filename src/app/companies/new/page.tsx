import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { createCompany } from '@/lib/actions';
import { PageHeader } from '@/components/ui/PageHeader';
import { CompanyForm } from '@/components/forms/CompanyForm';

export const dynamic = 'force-dynamic';

export default async function NewCompanyPage() {
  const session = await auth();
  if (!session?.user) redirect('/login');

  return (
    <div>
      <PageHeader title="Yangi kompaniya" description="Yangi kompaniya qo‘shing" />
      <CompanyForm action={createCompany} />
    </div>
  );
}
