'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { dealSchema } from '@/lib/validations';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { CompanyWithContacts, ContactWithCompany } from '@/lib/data';

interface DealFormProps {
  companies: CompanyWithContacts[];
  contacts: ContactWithCompany[];
  defaultValues?: any;
  action: (formData: FormData) => Promise<void>;
}

const dealStatuses = [
  { value: 'LEAD', label: 'Lid' },
  { value: 'QUALIFIED', label: 'Sifatli' },
  { value: 'PROPOSAL', label: 'Taklif' },
  { value: 'NEGOTIATION', label: 'Muzokara' },
  { value: 'WON', label: 'Yutuq' },
  { value: 'LOST', label: 'Yutqazilgan' },
];

export function DealForm({ companies, contacts, defaultValues, action }: DealFormProps) {
  const {
    register,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(dealSchema),
    defaultValues,
  });

  return (
    <form action={action} className="max-w-2xl space-y-6">
      <div>
        <Label htmlFor="title">Bitim nomi</Label>
        <Input id="title" {...register('title')} />
        {errors.title && <p className="mt-1 text-xs text-destructive">{errors.title.message as string}</p>}
      </div>
      <div className="grid gap-6 sm:grid-cols-3">
        <div>
          <Label htmlFor="value">Qiymat</Label>
          <Input id="value" type="number" {...register('value')} />
        </div>
        <div>
          <Label htmlFor="currency">Valyuta</Label>
          <Select id="currency" {...register('currency')}>
            <option value="UZS">UZS</option>
            <option value="USD">USD</option>
          </Select>
        </div>
        <div>
          <Label htmlFor="probability">Ehtimollik (%)</Label>
          <Input id="probability" type="number" min={0} max={100} {...register('probability')} />
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="status">Holat</Label>
          <Select id="status" {...register('status')}>
            {dealStatuses.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label htmlFor="expectedClose">Kutilayotgan yopilish</Label>
          <Input id="expectedClose" type="date" {...register('expectedClose')} />
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="companyId">Kompaniya</Label>
          <Select id="companyId" {...register('companyId')}>
            <option value="">Tanlanmagan</option>
            {companies.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label htmlFor="contactId">Aloqa shaxsi</Label>
          <Select id="contactId" {...register('contactId')}>
            <option value="">Tanlanmagan</option>
            {contacts.map((c) => (
              <option key={c.id} value={c.id}>
                {c.firstName} {c.lastName}
              </option>
            ))}
          </Select>
        </div>
      </div>
      <div>
        <Label htmlFor="description">Tavsif</Label>
        <Textarea id="description" {...register('description')} rows={4} />
      </div>
      <Button type="submit">Saqlash</Button>
    </form>
  );
}
