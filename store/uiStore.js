"use client";

// 1. external libraries
import { create } from "zustand";

let toastSeq = 0;

const useUiStore = create((set, get) => ({
  sidebarOpen: false,
  toasts: [],
  openSidebar: () => set({ sidebarOpen: true }),
  closeSidebar: () => set({ sidebarOpen: false }),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  addToast: ({ type = "success", message }) => {
    if (!message) return;
    toastSeq += 1;
    const id = `toast-${Date.now()}-${toastSeq}`;
    set((s) => ({
      toasts: [...s.toasts.slice(-4), { id, type, message }],
    }));
    setTimeout(() => {
      get().removeToast(id);
    }, 4000);
  },
  removeToast: (id) =>
    set((s) => ({
      toasts: s.toasts.filter((t) => t.id !== id),
    })),
}));

export const toast = {
  success: (message) => useUiStore.getState().addToast({ type: "success", message }),
  error: (message) => useUiStore.getState().addToast({ type: "error", message }),
};

export function useToast() {
  const addToast = useUiStore((s) => s.addToast);
  return {
    success: (message) => addToast({ type: "success", message }),
    error: (message) => addToast({ type: "error", message }),
  };
}

export default useUiStore;
