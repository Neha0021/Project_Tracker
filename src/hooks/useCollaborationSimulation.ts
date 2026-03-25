import { useEffect } from 'react';
import { useBoardStore } from '../store/useBoardStore';
import { SEED_USERS } from '../data/seed';

export function useCollaborationSimulation() {
  const setActiveUsers = useBoardStore(state => state.setActiveUsers);

  useEffect(() => {
    const activeContributors = SEED_USERS.slice(0, 3).map(u => u.id);

    const simulatePresence = () => {
      // Use getState to avoid re-triggering the effect when tasks change
      const tasks = useBoardStore.getState().tasks;
      if (tasks.length === 0) return;
      
      const newPresence: Record<string, string[]> = {};
      
      activeContributors.forEach(userId => {
        const randomTask = tasks[Math.floor(Math.random() * tasks.length)];
        if (!newPresence[randomTask.id]) {
          newPresence[randomTask.id] = [];
        }
        newPresence[randomTask.id].push(userId);
      });

      setActiveUsers(newPresence);
    };

    simulatePresence(); // Initial 
    const interval = setInterval(simulatePresence, 4000);

    return () => clearInterval(interval);
  }, [setActiveUsers]);
}
