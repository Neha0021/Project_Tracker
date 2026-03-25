import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatOverdue(dueDateStr: string): string | null {
  const due = new Date(dueDateStr);
  const now = new Date();
  
  // Strip times for comparison
  const dueDay = new Date(due.getFullYear(), due.getMonth(), due.getDate());
  const nowDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const diffTime = nowDay.getTime() - dueDay.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return "Due Today";
  } else if (diffDays > 0) {
    if (diffDays > 7) {
      return `${diffDays} days overdue`;
    }
    return "Overdue";
  }
  
  return null;
}
