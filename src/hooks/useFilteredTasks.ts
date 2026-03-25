import { useMemo } from 'react';
import { useBoardStore } from '../store/useBoardStore';
import { useFilters } from './useFilters';

export function useFilteredTasks() {
  const tasks = useBoardStore((state) => state.tasks);
  const { filters } = useFilters();

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      // Status filter
      if (filters.status.length > 0 && !filters.status.includes(task.status)) {
        return false;
      }
      // Priority filter
      if (filters.priority.length > 0 && !filters.priority.includes(task.priority)) {
        return false;
      }
      // Assignee filter
      if (filters.assignee.length > 0 && !filters.assignee.includes(task.assignee.id)) {
        return false;
      }
      // Due Date From
      if (filters.dueDateFrom) {
        if (new Date(task.dueDate) < new Date(filters.dueDateFrom)) return false;
      }
      // Due Date To
      if (filters.dueDateTo) {
        if (new Date(task.dueDate) > new Date(filters.dueDateTo)) return false;
      }
      return true;
    });
  }, [tasks, filters]);

  return { filteredTasks };
}
