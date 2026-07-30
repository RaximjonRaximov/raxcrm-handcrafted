import { cn, statusColor } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  status?: string;
  className?: string;
}

export function Badge({ children, status, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors',
        status ? statusColor(status) : 'bg-secondary text-secondary-foreground border-transparent',
        className
      )}
    >
      {children}
    </span>
  );
}
