export type Priority = 'Low' | 'Medium' | 'High' | 'Critical';
export type Status = 'To Do' | 'In Progress' | 'In Review' | 'Done';

export interface User {
  id: string;
  name: string;
  avatarInitials: string;
  color: string;
}

export interface Task {
  id: string;
  title: string;
  assignee: User;
  priority: Priority;
  status: Status;
  startDate?: string;
  dueDate: string;
}

export interface FilterState {
  status: Status[];
  priority: Priority[];
  assignee: string[]; // User IDs
  dueDateFrom?: string; // ISO string
  dueDateTo?: string;   // ISO string
}
