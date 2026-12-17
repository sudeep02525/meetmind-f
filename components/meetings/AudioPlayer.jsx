"use client";

// 1. external libraries
import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2 } from "lucide-react";

// 4. store
import usePlayerStore from "@/store/playerStore";
import { toast } from "@/store/uiStore";

// 6. utils
import { formatClock } from "@/utils/format";

export default function AudioPlayer({ src }) {
  const ref = useRef(null);
  const pendingSeekRef = useRef(null);
  const pendingAutoPlayRef = useRef(true);
  const probingWebmRef = useRef(false);
  const errorNotifiedRef = useRef(false);
  const {
    isPlaying,
    playbackRate,
    seekTargetMs,
    seekAutoPlay,
    setCurrent,
    setPlaying,
    setDuration,
    clearSeek,
  } = usePlayerStore();

  useEffect(() => {
    const audio = ref.current;
    if (!audio) return undefined;
    probingWebmRef.current = false;
    pendingSeekRef.current = null;
    errorNotifiedRef.current = false;

    const syncDuration = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(Math.floor(audio.duration * 1000));
        return true;
      }
      if (audio.seekable && audio.seekable.length > 0) {
        const endSec = audio.seekable.end(audio.seekable.length - 1);
        if (Number.isFinite(endSec) && endSec > 0) {
          setDuration(Math.floor(endSec * 1000));
          return true;
        }
      }
      return false;
    };

    const onTime = () => {
      if (probingWebmRef.current) {
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          probingWebmRef.current = false;
          syncDuration();
          const resumeMs = pendingSeekRef.current ?? 0;
          pendingSeekRef.current = null;
          audio.currentTime = resumeMs / 1000;
          if (pendingAutoPlayRef.current && usePlayerStore.getState().isPlaying) {
            audio.play().catch(() => {});
          }
        }
        return;
      }

      const curMs = Math.floor(audio.currentTime * 1000);
      setCurrent(curMs);
      if (usePlayerStore.getState().durationMs <= 0) {
        syncDuration();
      }
    };

    const onMeta = () => {
      if (syncDuration()) {
        if (pendingSeekRef.current != null) {
          audio.currentTime = pendingSeekRef.current / 1000;
          pendingSeekRef.current = null;
          if (pendingAutoPlayRef.current) {
            audio.play().catch(() => {});
          }
        }
        return;
      }

      // Chrome MediaRecorder .webm files report Infinity duration until seeked once
      if (audio.duration === Infinity && !probingWebmRef.current) {
        probingWebmRef.current = true;
        audio.currentTime = 1e101;
      }
    };

    const onDurationChange = () => {
      syncDuration();
    };
    const onEnded = () => setPlaying(false);
    const onPlay = () => setPlaying(true);
    const onPause = () => {
      if (!probingWebmRef.current) setPlaying(false);
    };
    const onError = () => {
      probingWebmRef.current = false;
      setPlaying(false);
      if (!errorNotifiedRef.current) {
        errorNotifiedRef.current = true;
        toast.error(
          "Audio recording not found on this server (it may have been uploaded from another machine)."
        );
      }
    };

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("durationchange", onDurationChange);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("error", onError);

    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("durationchange", onDurationChange);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("error", onError);
    };
  }, [src, setCurrent, setDuration, setPlaying]);

  useEffect(() => {
    if (!ref.current) return;
    ref.current.playbackRate = playbackRate;
  }, [src, playbackRate]);

  useEffect(() => {
    if (seekTargetMs == null || !ref.current) return;
    const audio = ref.current;
    pendingAutoPlayRef.current = seekAutoPlay;

    if (audio.readyState >= 1) {
      probingWebmRef.current = false;
      audio.currentTime = seekTargetMs / 1000;
      setCurrent(seekTargetMs);
      if (seekAutoPlay) {
        audio.play().catch(() => {});
        setPlaying(true);
      }
    } else {
      pendingSeekRef.current = seekTargetMs;
      audio.load();
      if (seekAutoPlay) setPlaying(true);
    }
    clearSeek();
  }, [seekTargetMs, seekAutoPlay, clearSeek, setCurrent, setPlaying]);

  useEffect(() => {
    if (!ref.current || !src || probingWebmRef.current) return;
    if (isPlaying) {
      ref.current.play().catch(() => setPlaying(false));
    } else {
      ref.current.pause();
    }
  }, [src, isPlaying, setPlaying]);

  return <audio ref={ref} src={src || undefined} preload="metadata" className="hidden" />;
}

const WAVE_BARS = [
  32, 54, 42, 76, 60, 88, 46, 68, 94, 52, 38, 72, 84, 48, 62, 92,
  56, 40, 74, 86, 50, 66, 90, 44, 58, 78, 42, 70, 96, 54, 36, 64,
  82, 48, 72, 88, 52, 44, 68, 80, 46, 60, 74, 50, 64, 40, 52, 34,
];

function WaveformScrubber({ currentMs, maxMs, isPlaying, onSeek }) {
  const trackRef = useRef(null);
  const draggingRef = useRef(false);
  const [hoverRatio, setHoverRatio] = useState(null);

  const safeMax = Math.max(maxMs, 1000);
  const progressRatio = Math.max(0, Math.min(1, currentMs / safeMax));
  const activeIdx = Math.min(
    WAVE_BARS.length - 1,
    Math.floor(progressRatio * WAVE_BARS.length)
  );

  const ratioFromClientX = (clientX) => {
    const el = trackRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    if (!rect.width) return 0;
    return Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
  };

  const handlePointerDown = (e) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const ratio = ratioFromClientX(e.clientX);
    onSeek(Math.round(ratio * safeMax));
  };

  const handlePointerMove = (e) => {
    const ratio = ratioFromClientX(e.clientX);
    setHoverRatio(ratio);
    if (draggingRef.current) {
      onSeek(Math.round(ratio * safeMax));
    }
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      onSeek(Math.min(safeMax, currentMs + 5000));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      onSeek(Math.max(0, currentMs - 5000));
    }
  };

  return (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={0}
      aria-label="Audio playback progress"
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuenow={Math.min(currentMs, safeMax)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={() => {
        draggingRef.current = false;
        setHoverRatio(null);
      }}
      onKeyDown={handleKeyDown}
      className="group relative flex h-8 flex-1 cursor-pointer select-none items-center gap-[2px] rounded-lg px-0.5 touch-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40 sm:gap-[3px]"
    >
      {hoverRatio != null ? (
        <span
          style={{ left: `${hoverRatio * 100}%` }}
          className="pointer-events-none absolute -top-7 hidden -translate-x-1/2 rounded-md bg-[#0F243D] px-1.5 py-0.5 font-mono text-[10px] font-medium text-white shadow-sm tabular-nums sm:block"
        >
          {formatClock(Math.round(hoverRatio * safeMax))}
        </span>
      ) : null}

      {WAVE_BARS.map((pct, idx) => {
        const barRatio = (idx + 0.5) / WAVE_BARS.length;
        const isPlayed = barRatio <= progressRatio;
        const isHead = idx === activeIdx;
        const isNearHead = Math.abs(idx - activeIdx) <= 2;
        const isHoveredPreview =
          hoverRatio != null && !isPlayed && barRatio <= hoverRatio;

        let colorClass = "bg-slate-300/80";
        if (isHead) {
          colorClass = "bg-[#0284C7]";
        } else if (isPlayed) {
          colorClass = "bg-[#0F243D]";
        } else if (isHoveredPreview) {
          colorClass = "bg-sky-300";
        }

        return (
          <span
            key={idx}
            aria-hidden="true"
            style={{
              height: `${pct}%`,
              animationDelay: `${(idx % 5) * 110}ms`,
            }}
            className={`flex-1 rounded-full transition-colors duration-150 ${colorClass} ${
              isPlaying && isNearHead ? "animate-wave" : ""
            }`}
          />
        );
      })}
    </div>
  );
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

  const totalMs = durationMs > 0 ? durationMs : Math.max(0, fallbackDurationSec * 1000);
  const effectiveMax = totalMs > 0 ? totalMs : Math.max(currentMs * 1.25, 1000);
  const stickyClass = sticky ? "sticky top-16 z-10" : "";

  return (
    <div
      className={`${stickyClass} flex flex-wrap items-center gap-3 rounded-[20px] border border-slate-200/85 bg-white/95 px-4 py-3 shadow-[0_8px_24px_-10px_rgba(15,38,66,0.12)] backdrop-blur-xl`}
    >
      <button
        type="button"
        onClick={() => setPlaying(!isPlaying)}
        aria-label={isPlaying ? "Pause audio" : "Play audio"}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0F243D] text-white shadow-sm transition-colors hover:bg-[#193556] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40"
      >
        {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
      </button>

      <div className="flex min-w-[180px] flex-1 items-center gap-3">
        <span className="w-11 font-mono text-xs text-slate-600 tabular-nums">
          {formatClock(currentMs)}
        </span>
        <WaveformScrubber
          currentMs={currentMs}
          maxMs={effectiveMax}
          isPlaying={isPlaying}
          onSeek={(ms) => seek(ms, isPlaying)}
        />
        <span className="w-11 text-right font-mono text-xs text-slate-500 tabular-nums">
          {totalMs > 0 ? formatClock(totalMs) : "--:--"}
        </span>
      </div>

      <div className="flex items-center gap-1">
        <Volume2 className="mr-1 hidden h-4 w-4 text-slate-400 sm:block" />
        {[1, 1.25, 1.5].map((rate) => (
          <button
            key={rate}
            type="button"
            onClick={() => setPlaybackRate(rate)}
            className={`rounded-full px-2.5 py-1 text-xs font-semibold tabular-nums transition-colors ${
              playbackRate === rate
                ? "bg-[#E6F1FA] text-[#0F243D]"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            {rate}x
          </button>
        ))}
      </div>
    </div>
  );
}
