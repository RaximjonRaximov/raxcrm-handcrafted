'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { companySchema } from '@/lib/validations';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';

interface CompanyFormProps {
  defaultValues?: any;
  action: (formData: FormData) => Promise<void>;
}

export function CompanyForm({ defaultValues, action }: CompanyFormProps) {
  const {
    register,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(companySchema),
    defaultValues,
  });

  return (
    <form action={action} className="max-w-2xl space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Kompaniya nomi</Label>
          <Input id="name" {...register('name')} />
          {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name.message as string}</p>}
        </div>
        <div>
          <Label htmlFor="slug">Slug</Label>
          <Input id="slug" {...register('slug')} placeholder="tashkent-it" />
          {errors.slug && <p className="mt-1 text-xs text-destructive">{errors.slug.message as string}</p>}
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="industry">Soha</Label>
          <Input id="industry" {...register('industry')} />
        </div>
        <div>
          <Label htmlFor="website">Veb-sayt</Label>
          <Input id="website" {...register('website')} placeholder="https://" />
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="phone">Telefon</Label>
          <Input id="phone" {...register('phone')} />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" {...register('email')} />
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-3">
        <div>
          <Label htmlFor="country">Davlat</Label>
          <Input id="country" {...register('country')} />
        </div>
        <div>
          <Label htmlFor="city">Shahar</Label>
          <Input id="city" {...register('city')} />
        </div>
        <div>
          <Label htmlFor="address">Manzil</Label>
          <Input id="address" {...register('address')} />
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
