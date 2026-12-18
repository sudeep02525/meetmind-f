"use client";

// 1. external libraries
import { create } from "zustand";

export function setSessionCookie(persistent = true) {
  if (typeof document !== "undefined") {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    const age = persistent ? `; Max-Age=${7 * 24 * 60 * 60}` : "";
    document.cookie = `mm_session=1; Path=/${age}; SameSite=Lax${secure}`;
  }
}

export function clearSessionCookie() {
  if (typeof document !== "undefined") {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `mm_session=; Path=/; Max-Age=0; SameSite=Lax${secure}`;
  }
}

const useAuthStore = create((set) => ({
  user: null,
  company: null,
  memberships: [],
  hydrated: false,
  signingOut: false,
  setSigningOut: (signingOut) => set({ signingOut: Boolean(signingOut) }),
  setSession: (payload, options = {}) => {
    if (payload?.user) {
      setSessionCookie(options.rememberMe !== false);
    }
    set({
      user: payload?.user || null,
      company: payload?.company || null,
      memberships: payload?.memberships || [],
      hydrated: true,
      signingOut: false,
    });
  },
  setCompany: (company) => set({ company }),
  addMembership: (membership) =>
    set((state) => {
      if (!membership?.projectId) return state;
      const exists = state.memberships.some((m) => m.projectId === membership.projectId);
      if (exists) return state;
      return { memberships: [...state.memberships, membership] };
    }),
  clear: () => {
    clearSessionCookie();
    set({
      user: null,
      company: null,
      memberships: [],
      hydrated: true,
    });
  },
}));

export default useAuthStore;
