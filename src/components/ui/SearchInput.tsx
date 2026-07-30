'use client';

import { Input } from './Input';
import { useRouter, useSearchParams } from 'next/navigation';
import { useTransition } from 'react';
import { Search } from 'lucide-react';

export function SearchInput({ placeholder = 'Qidirish...' }: { placeholder?: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  function handleChange(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set('q', value);
    else params.delete('q');
    startTransition(() => {
      router.push(`?${params.toString()}`);
    });
  }

  return (
    <div className="relative max-w-sm">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        defaultValue={searchParams.get('q') || ''}
        placeholder={placeholder}
        className="pl-9"
        onChange={(e) => handleChange(e.target.value)}
      />
    </div>
  );
}
