"use client";

// 1. external libraries
import { create } from "zustand";

export function clearSessionCookie() {
  if (typeof document !== "undefined") {
    document.cookie = "mm_session=; Path=/; Max-Age=0; SameSite=Lax";
  }
}

const useAuthStore = create((set) => ({
  user: null,
  company: null,
  memberships: [],
  hydrated: false,
  signingOut: false,
  setSigningOut: (signingOut) => set({ signingOut: Boolean(signingOut) }),
  setSession: (payload) =>
    set({
      user: payload?.user || null,
      company: payload?.company || null,
      memberships: payload?.memberships || [],
      hydrated: true,
      signingOut: false,
    }),
  setCompany: (company) => set({ company }),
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
