import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { getCompanies } from '@/lib/data';
import { createContact } from '@/lib/actions';
import { PageHeader } from '@/components/ui/PageHeader';
import { ContactForm } from '@/components/forms/ContactForm';

export const dynamic = 'force-dynamic';

export default async function NewContactPage() {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const companies = await getCompanies();

  return (
    <div>
      <PageHeader title="Yangi kontakt" description="Yangi aloqa shaxsini qo‘shing" />
      <ContactForm companies={companies} action={createContact} />
    </div>
  );
}
