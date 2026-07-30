'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { invoiceSchema } from '@/lib/validations';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { CompanyWithContacts, ContactWithCompany, DealListItem } from '@/lib/data';

interface InvoiceFormProps {
  companies: CompanyWithContacts[];
  contacts: ContactWithCompany[];
  deals: DealListItem[];
  action: (formData: FormData) => Promise<void>;
}

export function InvoiceForm({ companies, contacts, deals, action }: InvoiceFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(invoiceSchema),
    defaultValues: {
      number: '',
      dueDate: '',
      status: 'DRAFT',
      taxRate: 12,
      companyId: '',
      contactId: '',
      dealId: '',
      notes: '',
      items: [{ description: '', quantity: 1, unitPrice: 0 }],
    },
  });

  const [items, setItems] = useState([{ description: '', quantity: 1, unitPrice: 0 }]);

  function addItem() {
    setItems([...items, { description: '', quantity: 1, unitPrice: 0 }]);
  }

  function removeItem(index: number) {
    setItems(items.filter((_, i) => i !== index));
  }

  function updateItem(index: number, field: string, value: any) {
    const next = [...items];
    (next[index] as any)[field] = field === 'description' ? value : Number(value);
    setItems(next);
  }

  const onSubmit = (data: any) => {
    const formData = new FormData();
    formData.append('number', data.number);
    formData.append('dueDate', data.dueDate);
    formData.append('status', data.status);
    formData.append('taxRate', String(data.taxRate));
    if (data.companyId) formData.append('companyId', data.companyId);
    if (data.contactId) formData.append('contactId', data.contactId);
    if (data.dealId) formData.append('dealId', data.dealId);
    if (data.notes) formData.append('notes', data.notes);
    formData.append('items', JSON.stringify(items));
    action(formData);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-3xl space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="number">Hisob-faktura raqami</Label>
          <Input id="number" {...register('number')} />
          {errors.number && <p className="mt-1 text-xs text-destructive">{errors.number.message}</p>}
        </div>
        <div>
          <Label htmlFor="dueDate">To‘lov muddati</Label>
          <Input id="dueDate" type="date" {...register('dueDate')} />
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-3">
        <div>
          <Label htmlFor="status">Holat</Label>
          <Select id="status" {...register('status')}>
            <option value="DRAFT">Qoralama</option>
            <option value="SENT">Yuborildi</option>
            <option value="PAID">To‘landi</option>
            <option value="OVERDUE">Muddati o‘tgan</option>
            <option value="CANCELLED">Bekor qilindi</option>
          </Select>
        </div>
        <div>
          <Label htmlFor="taxRate">QQS stavkasi (%)</Label>
          <Input id="taxRate" type="number" {...register('taxRate')} />
        </div>
        <div>
          <Label htmlFor="dealId">Bitim</Label>
          <Select id="dealId" {...register('dealId')}>
            <option value="">Tanlanmagan</option>
            {deals.map((d) => (
              <option key={d.id} value={d.id}>
                {d.title}
              </option>
            ))}
          </Select>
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

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Mahsulot / xizmatlar</Label>
          <Button type="button" variant="secondary" size="sm" onClick={addItem}>
            Qator qo‘shish
          </Button>
        </div>
        {items.map((item, index) => (
          <div key={index} className="grid gap-3 rounded-md border p-3 sm:grid-cols-12">
            <div className="sm:col-span-6">
              <Input
                placeholder="Tavsif"
                value={item.description}
                onChange={(e) => updateItem(index, 'description', e.target.value)}
              />
            </div>
            <div className="sm:col-span-2">
              <Input
                type="number"
                placeholder="Miqdor"
                value={item.quantity}
                onChange={(e) => updateItem(index, 'quantity', e.target.value)}
              />
            </div>
            <div className="sm:col-span-3">
              <Input
                type="number"
                placeholder="Birlik narxi"
                value={item.unitPrice}
                onChange={(e) => updateItem(index, 'unitPrice', e.target.value)}
              />
            </div>
            <div className="sm:col-span-1 flex items-center">
              {items.length > 1 && (
                <Button type="button" variant="danger" size="sm" onClick={() => removeItem(index)}>
                  O‘chirish
                </Button>
              )}
            </div>
          </div>
        ))}
        {errors.items && <p className="text-xs text-destructive">{errors.items.message}</p>}
      </div>

      <Button type="submit">Hisob-fakturani saqlash</Button>
    </form>
  );
}
