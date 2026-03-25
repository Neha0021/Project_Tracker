import { useMemo } from 'react';
import type { Task } from '../../types';
import { cn } from '../../lib/utils';
import { Avatar } from '../ui/Avatar';

interface TimelineViewProps {
  tasks: Task[];
}

export function TimelineView({ tasks }: TimelineViewProps) {
  const { daysInMonth, currentDate, startOfMonth, monthName, year } = useMemo(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const days = new Date(year, month + 1, 0).getDate();
    return {
      daysInMonth: Array.from({ length: days }, (_, i) => i + 1),
      currentDate: now.getDate(),
      startOfMonth: new Date(year, month, 1).getTime(),
      monthName: now.toLocaleString('en-US', { month: 'long' }),
      year
    };
  }, []);

  const DAY_WIDTH = 48;

  const getTaskStyle = (task: Task) => {
    const start = task.startDate ? new Date(task.startDate) : new Date(task.dueDate);
    const end = new Date(task.dueDate);
    
    start.setHours(0,0,0,0);
    end.setHours(0,0,0,0);

    const startDayIdx = Math.floor((start.getTime() - startOfMonth) / (1000 * 60 * 60 * 24));
    const endDayIdx = Math.floor((end.getTime() - startOfMonth) / (1000 * 60 * 60 * 24));

    const left = startDayIdx * DAY_WIDTH;
    const duration = Math.max(1, endDayIdx - startDayIdx + 1);
    const width = duration * DAY_WIDTH;

    return { left, width };
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Critical': return 'bg-red-500 hover:bg-red-600';
      case 'High': return 'bg-amber-500 hover:bg-amber-600';
      case 'Medium': return 'bg-sky-500 hover:bg-sky-600';
      case 'Low': return 'bg-zinc-400 hover:bg-zinc-500';
      default: return 'bg-blue-500 text-white';
    }
  };

  return (
    <div className="h-full flex flex-col bg-transparent px-8 pb-8 pt-4">
      <div className="bg-white rounded-2xl border border-zinc-200/80 shadow-sm flex flex-col h-full overflow-hidden">
        <div className="px-6 py-4 border-b border-zinc-200 bg-zinc-50/50 shrink-0">
          <h2 className="font-bold text-zinc-800 text-[13px] tracking-tight">{monthName} {year}</h2>
        </div>

        <div className="flex-1 overflow-auto custom-scrollbar relative bg-white outline-none" tabIndex={0}>
          <div style={{ minWidth: daysInMonth.length * DAY_WIDTH + 240 }} className="pb-10">
            
            <div className="flex border-b border-zinc-200/80 sticky top-0 bg-white/95 backdrop-blur-md z-30">
              <div className="w-[240px] shrink-0 border-r border-zinc-200/80 px-6 py-2 text-[10px] font-bold uppercase tracking-widest text-zinc-400 sticky left-0 z-40 bg-zinc-50/95 backdrop-blur-md shadow-[1px_0_4px_rgba(0,0,0,0.02)] flex items-center">
                Task
              </div>
              {daysInMonth.map(day => (
                <div 
                  key={day} 
                  className={cn(
                    "shrink-0 flex items-center justify-center text-[11px] font-bold border-r border-zinc-100 py-2.5 transition-colors",
                    day === currentDate ? "bg-zinc-900 text-white rounded-b mx-[1px]" : "text-zinc-400"
                  )}
                  style={{ width: day === currentDate ? DAY_WIDTH - 2 : DAY_WIDTH }}
                >
                  {day}
                </div>
              ))}
            </div>

            <div 
              className="absolute top-0 bottom-0 border-l border-dashed border-zinc-900/20 z-10 pointer-events-none"
              style={{ left: 240 + (currentDate - 1) * DAY_WIDTH + Math.floor(DAY_WIDTH/2) }}
            />

            <div className="relative isolate pt-2">
              {tasks.map(task => {
                const { left, width } = getTaskStyle(task);
                
                const isVisibleInMonth = (left + width) > 0 && left < (daysInMonth.length * DAY_WIDTH);
                if (!isVisibleInMonth) return null;

                const safeLeft = Math.max(0, left);
                const clippedWidth = left < 0 ? width + left : width;

                return (
                  <div key={task.id} className="flex border-b border-zinc-50/80 hover:bg-zinc-50/50 group transition-colors">
                    <div className="w-[240px] shrink-0 border-r border-zinc-100 bg-white group-hover:bg-zinc-50/50 px-6 py-2.5 flex items-center gap-3 sticky left-0 z-20 transition-colors">
                      <Avatar initials={task.assignee.avatarInitials} colorClass={task.assignee.color} title={task.assignee.name} className="w-5 h-5 text-[9px]" />
                      <span className="text-[12px] font-semibold text-zinc-700 truncate" title={task.title}>{task.title}</span>
                    </div>
                    <div className="flex-1 relative h-10 flex items-center">
                      <div 
                        className={cn(
                          "absolute h-5 rounded shadow-[0_1px_2px_rgba(0,0,0,0.1)] flex items-center px-2 cursor-pointer transition-all overflow-hidden opacity-90 hover:opacity-100",
                          getPriorityColor(task.priority)
                        )}
                        style={{ left: safeLeft, width: clippedWidth }}
                        title={`${task.title} (${task.priority})`}
                      >
                        {clippedWidth > 60 && <span className="text-[10px] font-bold text-white/90 truncate tracking-wide">{task.title}</span>}
                      </div>
                    </div>
                  </div>
                )
              })}
              
              {tasks.length === 0 && (
                <div className="p-12 text-center text-zinc-400 text-sm font-medium">
                  No tasks available for timeline.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
