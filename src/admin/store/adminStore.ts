// Admin Zustand Store
import { create } from 'zustand';
import type { User } from '../types';

interface AdminState {
  currentUser: User | null;
  sidebarOpen: boolean;
  setCurrentUser: (user: User | null) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
}

export const useAdminStore = create<AdminState>((set) => ({
  currentUser: null,
  sidebarOpen: true,
  setCurrentUser: (user) => set({ currentUser: user }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
}));

