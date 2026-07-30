'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactSchema } from '@/lib/validations';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { CompanyWithContacts } from '@/lib/data';

interface ContactFormProps {
  companies: CompanyWithContacts[];
  defaultValues?: any;
  action: (formData: FormData) => Promise<void>;
}

export function ContactForm({ companies, defaultValues, action }: ContactFormProps) {
  const {
    register,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues,
  });

  return (
    <form action={action} className="max-w-2xl space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="firstName">Ism</Label>
          <Input id="firstName" {...register('firstName')} />
          {errors.firstName && <p className="mt-1 text-xs text-destructive">{errors.firstName.message as string}</p>}
        </div>
        <div>
          <Label htmlFor="lastName">Familiya</Label>
          <Input id="lastName" {...register('lastName')} />
          {errors.lastName && <p className="mt-1 text-xs text-destructive">{errors.lastName.message as string}</p>}
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" {...register('email')} />
          {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email.message as string}</p>}
        </div>
        <div>
          <Label htmlFor="phone">Telefon</Label>
          <Input id="phone" {...register('phone')} />
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="jobTitle">Lavozim</Label>
          <Input id="jobTitle" {...register('jobTitle')} />
        </div>
        <div>
          <Label htmlFor="source">Manba</Label>
          <Input id="source" {...register('source')} placeholder="Masalan: LinkedIn, sayt, tavsiya" />
        </div>
      </div>
      <div>
        <Label htmlFor="companyId">Kompaniya</Label>
        <Select id="companyId" {...register('companyId')}>
          <option value="">Kompaniyasiz</option>
          {companies.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </Select>
      </div>
      <div>
        <Label htmlFor="status">Holat</Label>
        <Select id="status" {...register('status')}>
          <option value="active">Faol</option>
          <option value="inactive">Nofaol</option>
          <option value="lead">Lid</option>
          <option value="customer">Mijoz</option>
        </Select>
      </div>
      <div>
        <Label htmlFor="description">Izoh</Label>
        <Textarea id="description" {...register('description')} rows={4} />
      </div>
      <div className="flex gap-3">
        <Button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Saqlanmoqda...' : 'Saqlash'}</Button>
      </div>
    </form>
  );
}
