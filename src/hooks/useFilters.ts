import { useSearchParams } from 'react-router-dom';
import type { FilterState, Priority, Status } from '../types';

export function useFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const getArray = (key: string): string[] => {
    const val = searchParams.get(key);
    return val ? val.split(',') : [];
  };

  const filters: FilterState = {
    status: getArray('status') as Status[],
    priority: getArray('priority') as Priority[],
    assignee: getArray('assignee'),
    dueDateFrom: searchParams.get('dueDateFrom') || undefined,
    dueDateTo: searchParams.get('dueDateTo') || undefined,
  };

  const setFilter = (key: keyof FilterState, value: string[] | string | undefined) => {
    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev);
      if (value === undefined || value === null || (Array.isArray(value) && value.length === 0)) {
        newParams.delete(key);
      } else if (Array.isArray(value)) {
        newParams.set(key, value.join(','));
      } else {
        newParams.set(key, value);
      }
      return newParams;
    });
  };

  const clearFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  const hasActiveFilters = Array.from(searchParams.keys()).length > 0;

  return { filters, setFilter, clearFilters, hasActiveFilters };
}
