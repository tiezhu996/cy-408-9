import { create } from 'zustand';
import { Activity } from '../../../shared/types/entities';
import { invokeIPC } from '../api/ipc';

interface ActivityState {
  activities: Activity[];
  load: (types?: string[]) => Promise<void>;
}

export const useActivityStore = create<ActivityState>((set) => ({
  activities: [],
  load: async (types?) => set({ activities: await invokeIPC<Activity[]>('activities:list', types) })
}));
