import { useState } from 'react';
import { Header } from './components/layout/Header';
import { FilterBar } from './components/layout/FilterBar';
import { BoardView } from './components/views/BoardView';
import { ListView } from './components/views/ListView';
import { TimelineView } from './components/views/TimelineView';
import { useFilteredTasks } from './hooks/useFilteredTasks';
import { useCollaborationSimulation } from './hooks/useCollaborationSimulation';

export type ViewMode = 'board' | 'list' | 'timeline';

function App() {
  const [view, setView] = useState<ViewMode>('board');
  const { filteredTasks } = useFilteredTasks();

  useCollaborationSimulation();

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#FAFAFA] text-zinc-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      <Header />
      <div className="flex-1 flex flex-col min-h-0 overflow-hidden relative z-10">
        <FilterBar />
        
        {/* Tabs & Meta */}
        <div className="px-8 py-2.5 bg-white border-b border-zinc-200 flex flex-wrap items-center justify-between shrink-0 z-20 sticky top-0">
          <div className="flex gap-1 p-1 bg-zinc-100/80 rounded-lg border border-zinc-200/80">
            {(['board', 'list', 'timeline'] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-4 py-1.5 text-[13px] font-semibold rounded-md capitalize transition-all duration-200 tracking-wide ${
                  view === v 
                    ? 'bg-white text-zinc-900 shadow-sm ring-1 ring-zinc-200/50' 
                    : 'text-zinc-500 hover:text-zinc-800 hover:bg-zinc-200/50'
                }`}
              >
                {v}
              </button>
            ))}
          </div>
          <div className="text-[11px] px-3 py-1 bg-zinc-100 text-zinc-500 rounded-md font-bold uppercase tracking-widest border border-zinc-200/60">
            {filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'}
          </div>
        </div>
        
        {/* Main Content Area */}
        <main className="flex-1 overflow-hidden relative">
          {view === 'board' && <BoardView tasks={filteredTasks} />}
          {view === 'list' && <ListView tasks={filteredTasks} />}
          {view === 'timeline' && <TimelineView tasks={filteredTasks} />}
        </main>
      </div>
    </div>
  );
}

export default App;
