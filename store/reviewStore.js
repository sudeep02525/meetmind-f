"use client";

// 1. external libraries
import { create } from "zustand";

const useReviewStore = create((set) => ({
  draft: null,
  dirty: false,
  lastSavedAt: null,
  init: (insights) =>
    set({
      draft: insights ? structuredClone(insights) : null,
      dirty: false,
    }),
  patchItem: (collection, id, changes) =>
    set((state) => {
      if (!state.draft) return state;
      return {
        draft: {
          ...state.draft,
          [collection]: (state.draft[collection] || []).map((item) =>
            item._id === id ? { ...item, ...changes } : item
          ),
        },
        dirty: true,
      };
    }),
  patchField: (field, value) =>
    set((state) => {
      if (!state.draft) return state;
      return {
        draft: { ...state.draft, [field]: value },
        dirty: true,
      };
    }),
  markSaved: () => set({ dirty: false, lastSavedAt: Date.now() }),
  reset: () => set({ draft: null, dirty: false, lastSavedAt: null }),
}));

export default useReviewStore;
