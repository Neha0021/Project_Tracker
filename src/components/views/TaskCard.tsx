import React, { useRef, useState } from 'react';
import type { Task } from '../../types';
import { Badge } from '../ui/Badge';
import { Avatar } from '../ui/Avatar';
import { formatOverdue, cn } from '../../lib/utils';
import { useDnDStore } from '../../store/useDnDStore';
import { useBoardStore } from '../../store/useBoardStore';
import { Calendar, AlertCircle } from 'lucide-react';
import { SEED_USERS } from '../../data/seed';

export const TaskCard = React.memo(function TaskCard({ task }: { task: Task }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [rect, setRect] = useState<DOMRect | null>(null);

  const { draggedTaskId, setDraggedTaskId, setActiveDropZone } = useDnDStore();
  const updateTaskStatus = useBoardStore((state) => state.updateTaskStatus);
  const activeUsersArray = useBoardStore((state) => state.activeUsers[task.id]);
  const activeUsersRecord = activeUsersArray || [];

  const overdue = formatOverdue(task.dueDate);
  const isDueToday = overdue === 'Due Today';
  const isOverdue = overdue && !isDueToday;

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest('button')) return;

    if (cardRef.current) {
      e.preventDefault();
      const bcr = cardRef.current.getBoundingClientRect();
      setRect(bcr);
      
      const startX = e.clientX;
      const startY = e.clientY;

      const handlePointerMove = (moveEvent: PointerEvent) => {
        setIsDragging(true);
        setDraggedTaskId(task.id);
        
        const deltaX = moveEvent.clientX - startX;
        const deltaY = moveEvent.clientY - startY;
        setPosition({ x: deltaX, y: deltaY });

        const elementsUnderCursor = document.elementsFromPoint(moveEvent.clientX, moveEvent.clientY);
        const dropZone = elementsUnderCursor.find(el => el.hasAttribute('data-dropzone')) as HTMLElement;
        if (dropZone) {
          setActiveDropZone(dropZone.getAttribute('data-dropzone'));
        } else {
          setActiveDropZone(null);
        }
      };

      const handlePointerUp = (upEvent: PointerEvent) => {
        document.removeEventListener('pointermove', handlePointerMove);
        document.removeEventListener('pointerup', handlePointerUp);
        
        const elementsUnderCursor = document.elementsFromPoint(upEvent.clientX, upEvent.clientY);
        const dropZone = elementsUnderCursor.find(el => el.hasAttribute('data-dropzone')) as HTMLElement;
        
        if (dropZone) {
          const newStatus = dropZone.getAttribute('data-dropzone') as any;
          if (newStatus !== task.status) {
            updateTaskStatus(task.id, newStatus);
          }
        }

        setPosition({ x: 0, y: 0 });
        setIsDragging(false);
        setDraggedTaskId(null);
        setActiveDropZone(null);
      };

      document.addEventListener('pointermove', handlePointerMove);
      document.addEventListener('pointerup', handlePointerUp);
    }
  };

  const isGlobalDragging = draggedTaskId === task.id;
  const showPlaceholder = isDragging || isGlobalDragging;
  const viewingUsers = SEED_USERS.filter(u => activeUsersRecord.includes(u.id));

  const cardContent = (
    <div 
      ref={cardRef}
      onPointerDown={handlePointerDown}
      style={isDragging && rect ? { 
        position: 'fixed', 
        top: rect.top, 
        left: rect.left, 
        width: rect.width, 
        transform: `translate(${position.x}px, ${position.y}px)`,
        zIndex: 50,
      } : {}}
      className={cn(
        "bg-white p-4 rounded-xl border border-zinc-200 shadow-sm cursor-grab active:cursor-grabbing flex flex-col gap-3.5 touch-none select-none transition-all duration-200 hover:border-zinc-300 hover:shadow-md",
        isDragging && "shadow-2xl opacity-90 rotate-2 scale-105 pointer-events-none ring-1 ring-blue-500/20"
      )}
    >
      <div className="flex justify-between items-start gap-3">
        <h3 className="text-[13px] font-semibold text-zinc-800 leading-snug">{task.title}</h3>
        {viewingUsers.length > 0 && (
          <div className="flex -space-x-1.5 shrink-0">
            {viewingUsers.map((u, idx) => {
              if (idx > 1 && viewingUsers.length > 2 && idx === viewingUsers.length - 1) {
                return (
                  <div key="overflow" className="w-5 h-5 rounded-full border border-white ring-1 ring-zinc-200 bg-zinc-50 flex items-center justify-center z-10">
                    <span className="text-[8px] font-bold text-zinc-500">+{viewingUsers.length - 2}</span>
                  </div>
                );
              }
              if (idx > 1 && viewingUsers.length > 2) return null;
              return (
                <div key={u.id} className={cn("w-5 h-5 rounded-full border border-white ring-1 ring-zinc-100 z-10 flex items-center justify-center text-[8px] font-bold text-white", u.color)} title={`${u.name} is viewing`}>
                  {u.avatarInitials}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2 mt-auto pt-1">
        <Badge variant="priority" value={task.priority}>{task.priority}</Badge>
        <span className={cn(
          "text-[11px] font-semibold flex items-center gap-1.5",
          isOverdue ? "text-red-600 bg-red-50 px-1.5 py-0.5 rounded-md" : isDueToday ? "text-amber-600" : "text-zinc-500"
        )}>
          {isOverdue ? <AlertCircle className="w-3 h-3" /> : <Calendar className="w-3 h-3 text-zinc-400" />}
          {overdue || new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        </span>
      </div>

      <div className="flex items-center justify-between border-t border-zinc-100 pt-3 mt-1">
        <div className="flex flex-col">
          <span className="text-[9px] font-bold text-zinc-400 tracking-wider uppercase mb-1">Assignee</span>
          <div className="flex items-center gap-1.5">
            <Avatar initials={task.assignee.avatarInitials} colorClass={task.assignee.color} title={task.assignee.name} className="w-4 h-4 text-[7px]" />
            <span className="text-[11px] font-medium text-zinc-600">{task.assignee.name.split(' ')[0]}</span>
          </div>
        </div>
        <div className="text-[10px] font-medium text-zinc-400 px-2 py-0.5 bg-zinc-50 rounded bg-zinc-100/50">
          {task.id.toUpperCase()}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {showPlaceholder && (
        <div 
          className="rounded-xl border-2 border-dashed border-zinc-200 bg-zinc-50/50"
          style={rect ? { height: rect.height } : { height: 140 }}
        />
      )}
      {!isGlobalDragging && cardContent}
      {isDragging && typeof document !== 'undefined' && document.body && cardContent}
    </>
  );
});
