import { create } from 'zustand';
import type { Task, Status } from '../types';
import { generateSeedData } from '../data/seed';

interface BoardState {
  tasks: Task[];
  activeUsers: Record<string, string[]>; // taskId -> Array of simulated user IDs viewing it
  updateTaskStatus: (taskId: string, status: Status) => void;
  updateTask: (taskId: string, updates: Partial<Task>) => void;
  setActiveUsers: (users: Record<string, string[]>) => void;
}

export const useBoardStore = create<BoardState>((set) => ({
  tasks: generateSeedData(500),
  activeUsers: {},
  updateTaskStatus: (taskId, status) =>
    set((state) => ({
      tasks: state.tasks.map((t) => (t.id === taskId ? { ...t, status } : t)),
    })),
  updateTask: (taskId, updates) =>
    set((state) => ({
      tasks: state.tasks.map((t) => (t.id === taskId ? { ...t, ...updates } : t)),
    })),
  setActiveUsers: (activeUsers) => set({ activeUsers }),
}));
