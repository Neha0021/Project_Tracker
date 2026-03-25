import type { Task, Status } from '../../types';
import { TaskCard } from './TaskCard';
import { useDnDStore } from '../../store/useDnDStore';
import { cn } from '../../lib/utils';
import { Layout } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface BoardColumnProps {
  status: Status;
  tasks: Task[];
}

export function BoardColumn({ status, tasks }: BoardColumnProps) {
  const activeDropZone = useDnDStore(state => state.activeDropZone);
  const isHovered = activeDropZone === status;

  const [limit, setLimit] = useState(20);
  const observerTarget = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = observerTarget.current;
    if (!target) return;
    
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          setLimit(prev => Math.min(prev + 20, tasks.length));
        }
      },
      { rootMargin: '200px' }
    );
    
    observer.observe(target);
    return () => observer.disconnect();
  }, [tasks.length]);

  const visibleTasks = tasks.slice(0, limit);

  return (
    <div className="flex flex-col flex-1 min-w-[320px] h-full bg-zinc-100/40 rounded-2xl shrink-0">
      <div className="px-5 py-4 flex items-center justify-between shrink-0">
        <h2 className="font-semibold text-zinc-700 text-sm tracking-tight">{status}</h2>
        <span className="bg-zinc-200/60 text-zinc-500 px-2.5 py-0.5 rounded-full text-[11px] font-bold border border-zinc-200/50 tracking-wide">
          {tasks.length}
        </span>
      </div>
      
      <div 
        className={cn(
          "flex-1 px-3 pb-3 overflow-y-auto overflow-x-hidden flex flex-col gap-3 transition-colors custom-scrollbar",
          isHovered ? "bg-zinc-200/30 rounded-b-2xl shadow-inner" : ""
        )}
        data-dropzone={status}
      >
        {visibleTasks.length > 0 ? (
          <>
            {visibleTasks.map(task => (
              <TaskCard key={task.id} task={task} />
            ))}
            {limit < tasks.length && (
              <div ref={observerTarget} className="h-8 shrink-0 flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-zinc-300 border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center p-6 mt-2 rounded-xl border-2 border-dashed border-zinc-200/70 pointer-events-none bg-transparent">
            <Layout className="w-6 h-6 text-zinc-300 mb-2" />
            <p className="text-xs font-semibold text-zinc-400 text-center">Empty</p>
          </div>
        )}
      </div>
    </div>
  );
}
