import { create } from 'zustand';

type Store = {
  filter: any[];
  addFilter: (filter: any[]) => void;
};

export const useFilterStore = create<Store>()((set) => ({
  filter: [],
  addFilter: (filter: any[]) => set({ filter }),
}));
