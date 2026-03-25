import { cn } from '../../lib/utils';
import type { Priority, Status } from '../../types';

interface BadgeProps {
  children: React.ReactNode;
  variant: 'priority' | 'status' | 'default';
  value: Priority | Status | string;
  className?: string;
}

export function Badge({ children, variant, value, className }: BadgeProps) {
  let colorClass = 'bg-gray-100 text-gray-800 border-gray-200';
  
  if (variant === 'priority') {
    switch (value) {
      case 'Critical': colorClass = 'bg-red-100 text-red-800 border-red-200'; break;
      case 'High': colorClass = 'bg-orange-100 text-orange-800 border-orange-200'; break;
      case 'Medium': colorClass = 'bg-sky-100 text-sky-800 border-sky-200'; break;
      case 'Low': colorClass = 'bg-gray-100 text-gray-800 border-gray-200'; break;
    }
  } else if (variant === 'status') {
    switch (value) {
      case 'Done': colorClass = 'bg-emerald-100 text-emerald-800 border-emerald-200'; break;
      case 'In Review': colorClass = 'bg-purple-100 text-purple-800 border-purple-200'; break;
      case 'In Progress': colorClass = 'bg-blue-100 text-blue-800 border-blue-200'; break;
      case 'To Do': colorClass = 'bg-slate-100 text-slate-800 border-slate-200'; break;
    }
  }

  return (
    <span className={cn('px-2.5 py-0.5 rounded-full text-[11px] font-semibold border whitespace-nowrap', colorClass, className)}>
      {children}
    </span>
  );
}
