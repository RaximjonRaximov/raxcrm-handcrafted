import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number | string | bigint, currency = 'UZS') {
  const num = typeof value === 'bigint' ? Number(value) : Number(value);
  return new Intl.NumberFormat('uz-UZ', { style: 'currency', currency, maximumFractionDigits: 0 }).format(num);
}

export function formatDate(date: Date | string | null | undefined) {
  if (!date) return '-';
  return new Intl.DateTimeFormat('uz-UZ', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date(date));
}

export function formatDateTime(date: Date | string | null | undefined) {
  if (!date) return '-';
  return new Intl.DateTimeFormat('uz-UZ', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(date));
}

export function initials(name: string | null | undefined) {
  if (!name) return '?';
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function statusColor(status: string) {
  switch (status) {
    case 'active':
    case 'WON':
    case 'PAID':
    case 'DONE':
      return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    case 'lead':
    case 'LEAD':
    case 'DRAFT':
    case 'TODO':
      return 'bg-slate-100 text-slate-800 border-slate-200';
    case 'QUALIFIED':
    case 'SENT':
    case 'IN_PROGRESS':
      return 'bg-blue-100 text-blue-800 border-blue-200';
    case 'PROPOSAL':
    case 'OVERDUE':
    case 'HIGH':
      return 'bg-amber-100 text-amber-800 border-amber-200';
    case 'NEGOTIATION':
    case 'MEDIUM':
      return 'bg-violet-100 text-violet-800 border-violet-200';
    case 'LOST':
    case 'CANCELLED':
      return 'bg-rose-100 text-rose-800 border-rose-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
}
