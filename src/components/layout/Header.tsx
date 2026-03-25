import { LayoutPanelLeft } from 'lucide-react';
import { useBoardStore } from '../../store/useBoardStore';
import { SEED_USERS } from '../../data/seed';
import { Avatar } from '../ui/Avatar';

export function Header() {
  const activeUsersRecord = useBoardStore((state) => state.activeUsers);
  
  const activeUserIds = new Set<string>();
  Object.values(activeUsersRecord).forEach((userIds) => {
    userIds.forEach(id => activeUserIds.add(id));
  });
  
  const viewingUsers = SEED_USERS.filter(u => activeUserIds.has(u.id));

  return (
    <header className="bg-white px-8 py-4 flex items-center justify-between shrink-0 z-50 relative border-b border-zinc-200">
      <div className="flex items-center gap-3">
        <div className="h-8 w-8 bg-zinc-900 rounded-lg flex items-center justify-center shadow-sm">
          <LayoutPanelLeft className="w-4 h-4 text-white" />
        </div>
        <div>
          <h1 className="text-base font-bold text-zinc-900 tracking-tight leading-none">Velozity</h1>
          <p className="text-[10px] font-bold text-zinc-400 tracking-widest uppercase mt-0.5 leading-none">Tracker</p>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        {viewingUsers.length > 0 && (
          <div className="flex items-center gap-3 bg-zinc-50 px-3 py-1.5 rounded-full border border-zinc-200 transition-all duration-300">
            <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-wide flex items-center gap-2">
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </div>
              {viewingUsers.length} online
            </span>
            <div className="flex -space-x-1.5">
              {viewingUsers.map(u => (
                <Avatar key={u.id} initials={u.avatarInitials} colorClass={u.color} className="ring-2 ring-white w-5 h-5 text-[8px] shadow-sm" title={u.name} />
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
