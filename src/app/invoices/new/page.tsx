import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { getCompanies, getContacts, getDeals } from '@/lib/data';
import { createInvoice } from '@/lib/actions';
import { PageHeader } from '@/components/ui/PageHeader';
import { InvoiceForm } from '@/components/forms/InvoiceForm';

export const dynamic = 'force-dynamic';

export default async function NewInvoicePage() {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const [companies, contacts, deals] = await Promise.all([getCompanies(), getContacts(), getDeals()]);

  return (
    <div>
      <PageHeader title="Yangi hisob-faktura" description="Yangi to‘lov hujjatini yaratish" />
      <InvoiceForm companies={companies} contacts={contacts} deals={deals} action={createInvoice} />
    </div>
  );
}
