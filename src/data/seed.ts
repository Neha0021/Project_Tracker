import type { Task, User, Priority, Status } from '../types';

const USERS: User[] = [
  { id: 'u1', name: 'Alice Smith', avatarInitials: 'AS', color: 'bg-blue-500' },
  { id: 'u2', name: 'Bob Jones', avatarInitials: 'BJ', color: 'bg-emerald-500' },
  { id: 'u3', name: 'Charlie Davis', avatarInitials: 'CD', color: 'bg-purple-500' },
  { id: 'u4', name: 'Diana Prince', avatarInitials: 'DP', color: 'bg-rose-500' },
  { id: 'u5', name: 'Evan Wright', avatarInitials: 'EW', color: 'bg-amber-500' },
  { id: 'u6', name: 'Fiona Gallagher', avatarInitials: 'FG', color: 'bg-cyan-500' },
];

const PRIORITIES: Priority[] = ['Low', 'Medium', 'High', 'Critical'];
const STATUSES: Status[] = ['To Do', 'In Progress', 'In Review', 'Done'];

const ADJECTIVES = ['Implement', 'Design', 'Refactor', 'Test', 'Review', 'Optimize', 'Update', 'Fix', 'Audit', 'Migrate', 'Deploy', 'Rollback', 'Secure'];
const NOUNS = ['API', 'Database', 'Frontend', 'Backend', 'Auth', 'UI Components', 'Pipeline', 'Documentation', 'Cache', 'Microservice', 'Webhooks', 'SDK', 'Dashboard'];

function randomDate(start: Date, end: Date) {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

export function generateSeedData(count: number = 500): Task[] {
  const tasks: Task[] = [];
  const now = new Date();
  
  // Set consistent time to avoid hydration mismatches if needed later
  now.setHours(12, 0, 0, 0);

  for (let i = 0; i < count; i++) {
    const startOffsetType = Math.random();
    let startDate: Date | undefined;
    let dueDate: Date;

    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();

    if (startOffsetType > 0.1) {
      // 90% have a start date
      startDate = randomDate(new Date(currentYear, currentMonth - 1, 1), new Date(currentYear, currentMonth + 1, 1));
      dueDate = randomDate(new Date(startDate.getTime() + 1000 * 60 * 60 * 24), new Date(startDate.getTime() + 1000 * 60 * 60 * 24 * 30));
    } else {
      // 10% no start date
      startDate = undefined;
      dueDate = randomDate(new Date(currentYear, currentMonth - 1, 1), new Date(currentYear, currentMonth + 2, 1));
    }

    // Force known edge cases for the first few items
    if (i === 0) {
      // Due Today
      startDate = new Date(now.getTime() - 1000 * 60 * 60 * 24 * 2);
      dueDate = new Date(now);
    } else if (i === 1) {
      // > 7 days overdue
      startDate = new Date(now.getTime() - 1000 * 60 * 60 * 24 * 20);
      dueDate = new Date(now.getTime() - 1000 * 60 * 60 * 24 * 10);
    } else if (i === 2) {
      // < 7 days overdue
      startDate = new Date(now.getTime() - 1000 * 60 * 60 * 24 * 10);
      dueDate = new Date(now.getTime() - 1000 * 60 * 60 * 24 * 3);
    } else if (i === 3) {
      // Edge case: no start date, due today
      startDate = undefined;
      dueDate = new Date(now);
    } else if (i === 4) {
      // Edge case: Critical priority with overdue
      startDate = new Date(now.getTime() - 1000 * 60 * 60 * 24 * 15);
      dueDate = new Date(now.getTime() - 1000 * 60 * 60 * 24 * 8);
    }

    const priorityVal = i === 4 ? 'Critical' : PRIORITIES[Math.floor(Math.random() * PRIORITIES.length)];

    tasks.push({
      id: `task-${i + 1}`,
      title: `${ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)]} ${NOUNS[Math.floor(Math.random() * NOUNS.length)]}`,
      assignee: USERS[Math.floor(Math.random() * USERS.length)],
      priority: priorityVal,
      status: STATUSES[Math.floor(Math.random() * STATUSES.length)],
      startDate: startDate ? startDate.toISOString() : undefined,
      dueDate: dueDate.toISOString(),
    });
  }

  return tasks;
}

export const SEED_USERS = USERS;
