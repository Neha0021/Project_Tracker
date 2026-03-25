import { useState, useRef, useMemo } from 'react';
import type { Task, Priority, Status } from '../../types';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { useBoardStore } from '../../store/useBoardStore';
import { cn, formatOverdue } from '../../lib/utils';
import { Button } from '../ui/Button';
import { useFilters } from '../../hooks/useFilters';

interface ListViewProps {
  tasks: Task[];
}

type SortField = 'title' | 'priority' | 'dueDate' | null;
type SortDirection = 'asc' | 'desc';

const PRIORITY_WEIGHT: Record<Priority, number> = {
  'Critical': 4,
  'High': 3,
  'Medium': 2,
  'Low': 1
};

const ROW_HEIGHT = 64; // Height of each table row
const BUFFER = 5; // Buffer rows

export function ListView({ tasks }: ListViewProps) {
  const [sortField, setSortField] = useState<SortField>(null);
  const [sortDir, setSortDir] = useState<SortDirection>('asc');
  
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const updateTaskStatus = useBoardStore(state => state.updateTaskStatus);
  const { clearFilters, hasActiveFilters } = useFilters();

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  };

  const sortedTasks = useMemo(() => {
    if (!sortField) return tasks;
    return [...tasks].sort((a, b) => {
      let comparison = 0;
      if (sortField === 'title') {
        comparison = a.title.localeCompare(b.title);
      } else if (sortField === 'priority') {
        comparison = PRIORITY_WEIGHT[a.priority] - PRIORITY_WEIGHT[b.priority];
      } else if (sortField === 'dueDate') {
        comparison = new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      }
      return sortDir === 'asc' ? comparison : -comparison;
    });
  }, [tasks, sortField, sortDir]);

  // Virtual Scrolling calculation
  const containerHeight = containerRef.current?.clientHeight || 800;
  
  const startIndex = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - BUFFER);
  const endIndex = Math.min(sortedTasks.length, Math.ceil((scrollTop + containerHeight) / ROW_HEIGHT) + BUFFER);
  
  const visibleTasks = sortedTasks.slice(startIndex, endIndex);

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ArrowUpDown className="w-3 h-3 text-zinc-300 transition-colors group-hover:text-zinc-400" />;
    return sortDir === 'asc' ? <ArrowUp className="w-3.5 h-3.5 text-zinc-800" /> : <ArrowDown className="w-3.5 h-3.5 text-zinc-800" />;
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  };

  return (
    <div className="h-full flex flex-col bg-transparent px-8 pb-8 pt-4">
      <div className="bg-white rounded-2xl border border-zinc-200/80 shadow-sm flex flex-col h-full overflow-hidden">
        {/* Table Header */}
        <div className="flex items-center px-6 py-3.5 border-b border-zinc-200 bg-zinc-50/50 text-[11px] font-bold uppercase tracking-wider text-zinc-500 shrink-0">
          <div className="w-[30%] min-w-[200px] cursor-pointer flex items-center gap-2 hover:text-zinc-900 group transition-colors" onClick={() => handleSort('title')}>
            Title <span className="opacity-0 group-hover:opacity-100 transition-opacity"><SortIcon field="title" /></span>
          </div>
          <div className="w-[20%] min-w-[120px]">Assignee</div>
          <div className="w-[15%] min-w-[100px] cursor-pointer flex items-center gap-2 hover:text-zinc-900 group transition-colors" onClick={() => handleSort('priority')}>
            Priority <span className="opacity-0 group-hover:opacity-100 transition-opacity"><SortIcon field="priority" /></span>
          </div>
          <div className="w-[15%] min-w-[120px] cursor-pointer flex items-center gap-2 hover:text-zinc-900 group transition-colors" onClick={() => handleSort('dueDate')}>
            Due Date <span className="opacity-0 group-hover:opacity-100 transition-opacity"><SortIcon field="dueDate" /></span>
          </div>
          <div className="w-[20%] min-w-[140px]">Status</div>
        </div>

        {/* Virtual Scroll Container */}
        <div 
          ref={containerRef}
          className="flex-1 overflow-y-auto custom-scrollbar relative bg-white"
          onScroll={handleScroll}
        >
          <div style={{ height: sortedTasks.length * ROW_HEIGHT, position: 'relative' }}>
            {visibleTasks.map((task, idx) => {
              const actualIndex = startIndex + idx;
              const overdue = formatOverdue(task.dueDate);
              const isDueToday = overdue === 'Due Today';
              const isOverdue = overdue && !isDueToday;

              return (
                <div 
                  key={task.id}
                  className="absolute w-full px-6 flex items-center border-b border-zinc-100/80 hover:bg-zinc-50/80 transition-colors"
                  style={{ height: ROW_HEIGHT, top: actualIndex * ROW_HEIGHT }}
                >
                  <div className="w-[30%] min-w-[200px] pr-4">
                    <p className="font-semibold text-[13px] text-zinc-800 truncate">{task.title}</p>
                    <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider mt-0.5">{task.id}</p>
                  </div>
                  <div className="w-[20%] min-w-[120px] flex items-center gap-2.5 pr-4">
                    <Avatar initials={task.assignee.avatarInitials} colorClass={task.assignee.color} title={task.assignee.name} className="w-6 h-6 text-[9px]" />
                    <span className="text-[12px] font-medium text-zinc-600 truncate">{task.assignee.name}</span>
                  </div>
                  <div className="w-[15%] min-w-[100px] pr-4 flex items-center">
                    <Badge variant="priority" value={task.priority}>{task.priority}</Badge>
                  </div>
                  <div className="w-[15%] min-w-[120px] pr-4">
                    <span className={cn(
                      "text-xs font-semibold px-2 py-0.5 rounded-md",
                      isOverdue ? "text-red-700 bg-red-50" : isDueToday ? "text-amber-700 bg-amber-50" : "text-zinc-500 bg-zinc-50"
                    )}>
                      {overdue || new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                  <div className="w-[20%] min-w-[140px] pr-6">
                    <select 
                      value={task.status}
                      onChange={(e) => updateTaskStatus(task.id, e.target.value as Status)}
                      className="h-8 rounded border border-zinc-200 bg-white text-xs font-semibold text-zinc-700 px-2 py-1 outline-none focus:ring-2 focus:ring-zinc-900/10 cursor-pointer w-full max-w-[140px] shadow-sm hover:border-zinc-300 transition-colors"
                    >
                      <option value="To Do">To Do</option>
                      <option value="In Progress">In Progress</option>
                      <option value="In Review">In Review</option>
                      <option value="Done">Done</option>
                    </select>
                  </div>
                </div>
              );
            })}
            
            {sortedTasks.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full pt-28 text-zinc-400 gap-4 w-full">
                <div className="text-center">
                  <p className="font-semibold text-base text-zinc-800">No tasks found</p>
                  <p className="text-xs mt-1 text-zinc-500">Adjust or clear your filters to see more results.</p>
                </div>
                {hasActiveFilters && (
                  <Button onClick={clearFilters} variant="outline" className="text-xs h-8 px-4 rounded-full border-zinc-200 shadow-sm">
                    Clear Filters
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
