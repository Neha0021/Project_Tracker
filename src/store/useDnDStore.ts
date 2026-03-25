import { create } from 'zustand';

interface DnDState {
  draggedTaskId: string | null;
  activeDropZone: string | null; // e.g. status name like 'In Progress'
  setDraggedTaskId: (id: string | null) => void;
  setActiveDropZone: (zoneId: string | null) => void;
}

export const useDnDStore = create<DnDState>((set) => ({
  draggedTaskId: null,
  activeDropZone: null,
  setDraggedTaskId: (id) => set({ draggedTaskId: id }),
  setActiveDropZone: (zoneId) => set({ activeDropZone: zoneId }),
}));
