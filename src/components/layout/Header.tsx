'use client';

import { signOut } from 'next-auth/react';
import { Button } from '../ui/Button';
import { initials } from '@/lib/utils';
import { LogOut, Bell } from 'lucide-react';
import { useTransition } from 'react';

interface HeaderProps {
  user?: {
    name?: string | null;
    email?: string | null;
    role?: string;
  };
}

export function Header({ user }: HeaderProps) {
  const [pending, startTransition] = useTransition();

  function handleSignOut() {
    startTransition(() => {
      signOut({ callbackUrl: '/login' });
    });
  }

  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-card px-6">
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-semibold">RaxCRM</h2>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative rounded-full p-2 text-muted-foreground hover:bg-accent">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-destructive" />
        </button>
        <div className="flex items-center gap-3">
          <div className="hidden text-right md:block">
            <p className="text-sm font-medium">{user?.name || user?.email}</p>
            <p className="text-xs text-muted-foreground">{user?.role}</p>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
            {initials(user?.name || user?.email)}
          </div>
          <Button variant="ghost" size="sm" onClick={handleSignOut} disabled={pending}>
            <LogOut className="mr-2 h-4 w-4" />
            Chiqish
          </Button>
        </div>
      </div>
    </header>
  );
}
