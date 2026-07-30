'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Users,
  Building2,
  Handshake,
  ClipboardList,
  FileText,
  CalendarDays,
  BarChart3,
  Settings,
  Shield,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useState } from 'react';

const nav = [
  { label: 'Boshqaruv paneli', href: '/', icon: LayoutDashboard },
  { label: 'Kontaktlar', href: '/contacts', icon: Users },
  { label: 'Kompaniyalar', href: '/companies', icon: Building2 },
  { label: 'Bitimlar', href: '/deals', icon: Handshake },
  { label: 'Vazifalar', href: '/tasks', icon: ClipboardList },
  { label: 'Hisob-fakturalar', href: '/invoices', icon: FileText },
  { label: 'Kalendar', href: '/calendar', icon: CalendarDays },
  { label: 'Hisobotlar', href: '/reports', icon: BarChart3 },
  { label: 'Admin', href: '/admin/users', icon: Shield, admin: true },
  { label: 'Sozlamalar', href: '/settings', icon: Settings },
];

interface SidebarProps {
  role?: string;
}

export function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        'sticky top-0 flex h-screen flex-col border-r border-border bg-card transition-all duration-300',
        collapsed ? 'w-20' : 'w-64'
      )}
    >
      <div className="flex h-16 items-center justify-between border-b border-border px-4">
        {!collapsed && <span className="text-xl font-bold tracking-tight">RaxCRM</span>}
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className="rounded-md p-1.5 text-muted-foreground hover:bg-accent"
        >
          {collapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
        </button>
      </div>
      <nav className="flex-1 overflow-y-auto p-3">
        <ul className="space-y-1">
          {nav
            .filter((item) => !item.admin || role === 'ADMIN')
            .map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      'flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors',
                      active
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground hover:bg-accent hover:text-accent-foreground',
                      collapsed && 'justify-center'
                    )}
                    title={collapsed ? item.label : undefined}
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </Link>
                </li>
              );
            })}
        </ul>
      </nav>
      <div className="border-t border-border p-4 text-xs text-muted-foreground">
        {!collapsed && <p>v0.1.0 — RaxCRM handcrafted</p>}
      </div>
    </aside>
  );
}
