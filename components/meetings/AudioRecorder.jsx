"use client";

// 1. external libraries
import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, Check, Mic, MonitorSpeaker, Pause, Play, RotateCcw, Square } from "lucide-react";

// 2. components
import Button from "@/components/ui/Button";

// 3. hooks
import useMediaRecorder from "@/hooks/useMediaRecorder";

// 6. utils
import { formatRecordingClock } from "@/utils/format";

export default function AudioRecorder({ attachedBlob, onAttachRecording, onClearRecording }) {
  const { state, seconds, blob, error, start, pause, resume, stop, reset } =
    useMediaRecorder();
  const [source, setSource] = useState("mic");

  const previewUrl = useMemo(() => {
    const activeBlob = blob || attachedBlob;
    if (!activeBlob) return "";
    return URL.createObjectURL(activeBlob);
  }, [blob, attachedBlob]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const isLongRecording = seconds >= 45 * 60;
  const isAttached = Boolean(attachedBlob && blob && attachedBlob === blob);

  return (
    <div className="space-y-4">
      {error ? (
        <div className="rounded-control border border-red-200 bg-red-50 px-4 py-3 text-xs text-danger">
          {error}
        </div>
      ) : null}

      {isLongRecording && (state === "recording" || state === "paused") ? (
        <div className="flex items-center gap-2 rounded-control border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-warning">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          <span>Long recordings take longer to process.</span>
        </div>
      ) : null}

      {state === "idle" || state === "requesting" || state === "error" ? (
        <div className="flex flex-col items-center justify-center rounded-card border border-dashed border-slateink/15 bg-cream/70 px-6 py-10 text-center">
          <div className="mb-5 flex w-full max-w-xs items-center gap-1 rounded-full bg-white p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setSource("mic")}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-full py-1.5 text-[11px] font-medium transition-colors ${
                source === "mic" ? "bg-[#0F243D] text-white" : "text-muted hover:text-ink"
              }`}
            >
              <Mic className="h-3 w-3" />
              <span>Room / mic</span>
            </button>
            <button
              type="button"
              onClick={() => setSource("tab")}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-full py-1.5 text-[11px] font-medium transition-colors ${
                source === "tab" ? "bg-[#0F243D] text-white" : "text-muted hover:text-ink"
              }`}
            >
              <MonitorSpeaker className="h-3 w-3" />
              <span>Meeting audio</span>
            </button>
          </div>

          <button
            type="button"
            disabled={state === "requesting"}
            onClick={() => start({ mode: source })}
            aria-label="Start recording"
            className="flex h-20 w-20 items-center justify-center rounded-full bg-[#0F243D] text-white shadow-md transition-colors hover:bg-[#193556] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500/30 disabled:opacity-60"
          >
            <Mic className="h-8 w-8" />
          </button>
          <p className="mt-4 text-sm font-medium text-ink">
            {state === "requesting"
              ? source === "tab"
                ? "Pick the meeting tab and tick 'Share tab audio'..."
                : "Waiting for microphone permission..."
              : source === "tab"
                ? "Click to record the meeting tab"
                : "Click to start recording"}
          </p>
          <p className="mt-1 text-xs text-muted">
            {source === "tab"
              ? "Chrome/Edge on a laptop. Choose the meeting tab and tick 'Share tab audio'."
              : "Supports Hindi, Marathi, English and mixed-language meetings."}
          </p>
        </div>
      ) : null}

      {state === "recording" || state === "paused" ? (
        <div className="flex flex-col items-center justify-center space-y-5 rounded-card border border-line bg-cream/75 px-6 py-8 text-center">
          <div className="flex items-center gap-2.5">
            <span
              className={`h-3 w-3 rounded-full ${
                state === "recording" ? "bg-danger animate-pulse" : "bg-warning"
              }`}
            />
            <span className="text-xs font-semibold uppercase tracking-wide text-muted">
              {state === "recording" ? "Recording" : "Paused"}
            </span>
          </div>

          <p className="font-mono text-3xl font-semibold text-ink tabular-nums">
            {formatRecordingClock(seconds)}
          </p>

          <div className="flex h-8 items-center gap-1" aria-hidden="true">
            {["h-3", "h-6", "h-4", "h-7", "h-5", "h-8", "h-4", "h-6", "h-3"].map(
              (heightClass, idx) => (
                <span
                  key={idx}
                  className={`w-1.5 rounded-full bg-[#0284C7]/75 ${heightClass} ${
                    state === "recording" ? "animate-pulse" : "opacity-40"
                  }`}
                />
              )
            )}
          </div>

          <div className="flex items-center gap-3">
            {state === "recording" ? (
              <Button variant="secondary" icon={Pause} onClick={pause}>
                Pause
              </Button>
            ) : (
              <Button variant="secondary" icon={Play} onClick={resume}>
                Resume
              </Button>
            )}
            <Button variant="dangerSolid" icon={Square} onClick={stop}>
              Stop
            </Button>
          </div>
        </div>
      ) : null}

      {state === "stopped" && blob ? (
        <div className="space-y-4 rounded-card border border-line bg-cream/75 p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-ink">Recorded audio</span>
            <span className="font-mono text-xs text-muted tabular-nums">
              {formatRecordingClock(seconds)}
            </span>
          </div>

          {previewUrl ? (
            <audio controls src={previewUrl} className="w-full" />
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <Button
              variant="secondary"
              size="sm"
              icon={RotateCcw}
              onClick={() => {
                onClearRecording?.();
                reset();
              }}
            >
              Re-record
            </Button>

            <Button
              variant={isAttached ? "secondary" : "primary"}
              size="sm"
              icon={Check}
              onClick={() => onAttachRecording?.(blob, seconds)}
            >
              {isAttached ? "Recording attached" : "Use this recording"}
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
