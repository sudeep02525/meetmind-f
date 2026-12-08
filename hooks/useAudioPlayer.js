"use client";

// 4. store
import usePlayerStore from "@/store/playerStore";

export default function useAudioPlayer() {
  const {
    currentMs,
    isPlaying,
    durationMs,
    playbackRate,
    setPlaying,
    setPlaybackRate,
    seek,
    resetPlayer,
  } = usePlayerStore();

  const togglePlay = () => setPlaying(!isPlaying);

  return {
    currentMs,
    isPlaying,
    durationMs,
    playbackRate,
    setPlaying,
    togglePlay,
    setPlaybackRate,
    seek,
    resetPlayer,
  };
}
