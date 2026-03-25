import { cn } from '../../lib/utils';

interface AvatarProps {
  initials: string;
  colorClass: string;
  className?: string;
  title?: string;
}

export function Avatar({ initials, colorClass, className, title }: AvatarProps) {
  return (
    <div
      title={title}
      className={cn(
        'flex items-center justify-center rounded-full text-white font-medium text-xs shadow-sm ring-1 ring-white/50 shrink-0',
        colorClass,
        className
      )}
    >
      {initials}
    </div>
  );
}
