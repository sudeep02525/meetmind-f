"use client";

// 1. external libraries
import { useEffect, useRef } from "react";
import { Pause, Play, Volume2 } from "lucide-react";

// 4. store
import usePlayerStore from "@/store/playerStore";

// 6. utils
import { formatClock } from "@/utils/format";

export default function AudioPlayer({ src }) {
  const ref = useRef(null);
  const pendingSeekRef = useRef(null);
  const {
    isPlaying,
    playbackRate,
    seekTargetMs,
    setCurrent,
    setPlaying,
    setDuration,
    clearSeek,
  } = usePlayerStore();

  useEffect(() => {
    const audio = ref.current;
    if (!audio) return undefined;

    const onTime = () => setCurrent(Math.floor(audio.currentTime * 1000));
    const onMeta = () => {
      if (Number.isFinite(audio.duration)) {
        setDuration(Math.floor(audio.duration * 1000));
      }
      if (pendingSeekRef.current != null) {
        audio.currentTime = pendingSeekRef.current / 1000;
        pendingSeekRef.current = null;
        audio.play().catch(() => {});
      }
    };
    const onEnded = () => setPlaying(false);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
    };
  }, [setCurrent, setDuration, setPlaying]);

  useEffect(() => {
    if (!ref.current) return;
    ref.current.playbackRate = playbackRate;
  }, [playbackRate]);

  useEffect(() => {
    if (seekTargetMs == null || !ref.current) return;
    const audio = ref.current;
    if (audio.readyState >= 1) {
      audio.currentTime = seekTargetMs / 1000;
      audio.play().catch(() => {});
    } else {
      pendingSeekRef.current = seekTargetMs;
      audio.load();
    }
    setPlaying(true);
    clearSeek();
  }, [seekTargetMs, clearSeek, setPlaying]);

  useEffect(() => {
    if (!ref.current) return;
    if (isPlaying) {
      ref.current.play().catch(() => {});
    } else {
      ref.current.pause();
    }
  }, [isPlaying]);

  if (!src) return null;

  return <audio ref={ref} src={src} preload="metadata" className="hidden" />;
}

export function AudioPlayerBar({ fallbackDurationSec = 0, sticky = true }) {
  const {
    currentMs,
    isPlaying,
    durationMs,
    playbackRate,
    setPlaying,
    setPlaybackRate,
    seek,
  } = usePlayerStore();

  const totalMs = durationMs > 0 ? durationMs : fallbackDurationSec * 1000;
  const stickyClass = sticky ? "sticky top-16 z-10" : "";

  return (
    <div
      className={`${stickyClass} flex flex-wrap items-center gap-3 rounded-card border border-white/90 bg-white/95 px-4 py-3 shadow-card backdrop-blur-md`}
    >
      <button
        type="button"
        onClick={() => setPlaying(!isPlaying)}
        aria-label={isPlaying ? "Pause audio" : "Play audio"}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-white hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
      >
        {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
      </button>

      <div className="flex flex-1 items-center gap-3 min-w-[180px]">
        <span className="font-mono text-xs text-muted tabular-nums w-11">
          {formatClock(currentMs)}
        </span>
        <input
          type="range"
          min={0}
          max={Math.max(totalMs, 1000)}
          value={Math.min(currentMs, Math.max(totalMs, 1000))}
          onChange={(e) => seek(Number(e.target.value))}
          aria-label="Audio playback progress"
          className="h-1.5 w-full cursor-pointer accent-primary"
        />
        <span className="font-mono text-xs text-muted tabular-nums w-11 text-right">
          {formatClock(totalMs)}
        </span>
      </div>

      <div className="flex items-center gap-1">
        <Volume2 className="mr-1 h-4 w-4 text-muted hidden sm:block" />
        {[1, 1.25, 1.5].map((rate) => (
          <button
            key={rate}
            type="button"
            onClick={() => setPlaybackRate(rate)}
            className={`rounded-full px-2.5 py-1 text-xs font-medium tabular-nums transition-colors ${
              playbackRate === rate
                ? "bg-brand-soft text-brand-dark"
                : "text-muted hover:bg-cream hover:text-ink"
            }`}
          >
            {rate}x
          </button>
        ))}
      </div>
    </div>
  );
}
