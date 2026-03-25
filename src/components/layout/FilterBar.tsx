import { useFilters } from '../../hooks/useFilters';
import { MultiSelect } from '../ui/MultiSelect';
import { Button } from '../ui/Button';
import { SEED_USERS } from '../../data/seed';
import { FilterX } from 'lucide-react';

const STATUS_OPTS = [
  { label: 'To Do', value: 'To Do' },
  { label: 'In Progress', value: 'In Progress' },
  { label: 'In Review', value: 'In Review' },
  { label: 'Done', value: 'Done' }
];

const PRIORITY_OPTS = [
  { label: 'Low', value: 'Low' },
  { label: 'Medium', value: 'Medium' },
  { label: 'High', value: 'High' },
  { label: 'Critical', value: 'Critical' }
];

export function FilterBar() {
  const { filters, setFilter, clearFilters, hasActiveFilters } = useFilters();
  
  const ASSIGNEE_OPTS = SEED_USERS.map(u => ({ label: u.name, value: u.id }));

  return (
    <div className="flex flex-wrap items-center gap-3 px-8 py-3.5 border-b border-zinc-200/80 bg-white shrink-0 relative z-30 shadow-[0_4px_30px_rgba(0,0,0,0.01)]">
      <MultiSelect label="Status" options={STATUS_OPTS} value={filters.status} onChange={(v) => setFilter('status', v)} />
      <MultiSelect label="Priority" options={PRIORITY_OPTS} value={filters.priority} onChange={(v) => setFilter('priority', v)} />
      <MultiSelect label="Assignee" options={ASSIGNEE_OPTS} value={filters.assignee} onChange={(v) => setFilter('assignee', v)} />
      
      {/* Date Range Inputs */}
      <div className="flex items-center gap-2 bg-white border border-zinc-200 hover:border-zinc-300 transition-colors shadow-sm rounded-lg px-3 h-8 text-[13px] font-medium text-zinc-600">
        <span className="text-zinc-400 font-bold tracking-widest uppercase text-[9px]">Due</span>
        <input 
          type="date"
          className="outline-none text-zinc-700 bg-transparent w-[110px] cursor-pointer"
          value={filters.dueDateFrom || ''}
          onChange={(e) => setFilter('dueDateFrom', e.target.value)}
        />
        <span className="text-zinc-300">-</span>
        <input 
          type="date"
          className="outline-none text-zinc-700 bg-transparent w-[110px] cursor-pointer"
          value={filters.dueDateTo || ''}
          onChange={(e) => setFilter('dueDateTo', e.target.value)}
        />
      </div>

      {hasActiveFilters && (
        <Button variant="ghost" size="sm" onClick={clearFilters} className="ml-auto text-zinc-500 hover:text-red-600 hover:bg-red-50 flex items-center gap-1.5 whitespace-nowrap px-3 h-8 text-[11px] uppercase tracking-wide font-bold rounded-lg border-transparent shadow-none hover:border-red-100">
          <FilterX className="w-3.5 h-3.5" />
          Clear all
        </Button>
      )}
    </div>
  );
}
