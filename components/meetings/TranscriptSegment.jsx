"use client";

// 1. external libraries
import { memo } from "react";

// 4. store
import usePlayerStore from "@/store/playerStore";

// 6. utils
import { speakerColorClass } from "@/utils/audio";
import { formatClock, speakerLabel } from "@/utils/format";

const TranscriptSegment = memo(function TranscriptSegment({
  segment,
  isActive,
  speakers,
}) {
  const { segId, startMs, speaker, text } = segment;
  const displaySpeaker = speakers?.[speaker] || speakerLabel(speaker);

  return (
    <div
      id={`seg-${segId}`}
      data-start-ms={startMs}
      className={`group flex gap-3 rounded-control border-l-2 px-3 py-2.5 transition-colors ${
        isActive
          ? "border-evidence bg-teal-50/70"
          : "border-transparent hover:bg-slate-50"
      }`}
    >
      <button
        type="button"
        onClick={() => usePlayerStore.getState().seek(startMs)}
        className="shrink-0 pt-1 font-mono text-xs tabular-nums text-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded"
        title="Play from here"
      >
        {formatClock(startMs)}
      </button>
      <div className="min-w-0 flex-1">
        <span className={`mr-2 text-xs font-semibold ${speakerColorClass(speaker)}`}>
          {displaySpeaker}
        </span>
        <span className="text-[15px] leading-7 text-ink">{text}</span>
      </div>
    </div>
  );
});

export default TranscriptSegment;
