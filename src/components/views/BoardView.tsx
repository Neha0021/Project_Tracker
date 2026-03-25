import type { Task, Status } from '../../types';
import { BoardColumn } from './BoardColumn';

interface BoardViewProps {
  tasks: Task[];
}

const STATUSES: Status[] = ['To Do', 'In Progress', 'In Review', 'Done'];

export function BoardView({ tasks }: BoardViewProps) {
  return (
    <div className="h-full p-6 overflow-x-auto overflow-y-hidden bg-white custom-scrollbar w-full">
      <div className="flex gap-6 h-full items-start h-full">
        {STATUSES.map(status => (
          <BoardColumn 
            key={status} 
            status={status} 
            tasks={tasks.filter(t => t.status === status)} 
          />
        ))}
        {/* Spacer for right margin padding since flex doesn't apply it automatically to overflow items cleanly */}
        <div className="w-1 shrink-0"></div>
      </div>
    </div>
  );
}
