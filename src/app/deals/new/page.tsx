import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { getCompanies, getContacts } from '@/lib/data';
import { createDeal } from '@/lib/actions';
import { PageHeader } from '@/components/ui/PageHeader';
import { DealForm } from '@/components/forms/DealForm';

export const dynamic = 'force-dynamic';

export default async function NewDealPage() {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const [companies, contacts] = await Promise.all([getCompanies(), getContacts()]);

  return (
    <div>
      <PageHeader title="Yangi bitim" description="Yangi savdo imkoniyatini qo‘shing" />
      <DealForm companies={companies} contacts={contacts} action={createDeal} />
    </div>
  );
}
