"use client";

// 1. external libraries
import { create } from "zustand";

const usePlayerStore = create((set) => ({
  currentMs: 0,
  isPlaying: false,
  durationMs: 0,
  playbackRate: 1,
  seekTargetMs: null,
  setCurrent: (currentMs) => set({ currentMs }),
  setPlaying: (isPlaying) => set({ isPlaying }),
  setDuration: (durationMs) => set({ durationMs }),
  setPlaybackRate: (playbackRate) => set({ playbackRate }),
  seek: (ms) => set({ seekTargetMs: ms }),
  clearSeek: () => set({ seekTargetMs: null }),
  resetPlayer: () =>
    set({
      currentMs: 0,
      isPlaying: false,
      durationMs: 0,
      playbackRate: 1,
      seekTargetMs: null,
    }),
}));

export default usePlayerStore;
