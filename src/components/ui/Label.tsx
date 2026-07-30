import { cn } from '@/lib/utils';
import { LabelHTMLAttributes, forwardRef } from 'react';

const Label = forwardRef<HTMLLabelElement, LabelHTMLAttributes<HTMLLabelElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <label ref={ref} className={cn('mb-1 block text-sm font-medium text-foreground', className)} {...props}>
        {children}
      </label>
    );
  }
);
Label.displayName = 'Label';
export { Label };
