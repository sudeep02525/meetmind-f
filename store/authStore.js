"use client";

// 1. external libraries
import { create } from "zustand";

const useAuthStore = create((set) => ({
  user: null,
  company: null,
  memberships: [],
  hydrated: false,
  setSession: (payload) =>
    set({
      user: payload?.user || null,
      company: payload?.company || null,
      memberships: payload?.memberships || [],
      hydrated: true,
    }),
  setCompany: (company) => set({ company }),
  clear: () =>
    set({
      user: null,
      company: null,
      memberships: [],
      hydrated: true,
    }),
}));

export default useAuthStore;
