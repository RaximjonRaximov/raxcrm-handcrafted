'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { taskSchema } from '@/lib/validations';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { DealListItem } from '@/lib/data';

interface TaskFormProps {
  deals: DealListItem[];
  users: { id: string; name: string | null; email: string }[];
  defaultValues?: any;
  action: (formData: FormData) => Promise<void>;
}

export function TaskForm({ deals, users, defaultValues, action }: TaskFormProps) {
  const {
    register,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(taskSchema),
    defaultValues,
  });

  return (
    <form action={action} className="max-w-2xl space-y-6">
      <div>
        <Label htmlFor="title">Vazifa nomi</Label>
        <Input id="title" {...register('title')} />
        {errors.title && <p className="mt-1 text-xs text-destructive">{errors.title.message as string}</p>}
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="status">Holat</Label>
          <Select id="status" {...register('status')}>
            <option value="TODO">Bajarilishi kerak</option>
            <option value="IN_PROGRESS">Jarayonda</option>
            <option value="DONE">Bajarildi</option>
            <option value="CANCELLED">Bekor qilindi</option>
          </Select>
        </div>
        <div>
          <Label htmlFor="priority">Muhimlik</Label>
          <Select id="priority" {...register('priority')}>
            <option value="LOW">Past</option>
            <option value="MEDIUM">O‘rta</option>
            <option value="HIGH">Yuqori</option>
            <option value="URGENT">Shoshilinch</option>
          </Select>
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="dueDate">Muddat</Label>
          <Input id="dueDate" type="datetime-local" {...register('dueDate')} />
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
      <div>
        <Label htmlFor="assignedToId">Biriktirilgan foydalanuvchi</Label>
        <Select id="assignedToId" {...register('assignedToId')}>
          <option value="">Tanlanmagan</option>
          {users.map((u) => (
            <option key={u.id} value={u.id}>
              {u.name || u.email}
            </option>
          ))}
        </Select>
      </div>
      <div>
        <Label htmlFor="description">Tavsif</Label>
        <Textarea id="description" {...register('description')} rows={3} />
      </div>
      <Button type="submit">Saqlash</Button>
    </form>
  );
}
