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
  const playFromHere = () => usePlayerStore.getState().seek(startMs, true);

  return (
    <div
      id={`seg-${segId}`}
      data-start-ms={startMs}
      onClick={playFromHere}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          playFromHere();
        }
      }}
      title={`Play recording from ${formatClock(startMs)}`}
      className={`group flex cursor-pointer gap-3 rounded-xl border-l-2 px-3 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40 ${
        isActive
          ? "border-evidence bg-[#E8F6F3]"
          : "border-transparent hover:bg-sky-50/70"
      }`}
    >
      <span className="shrink-0 pt-1 font-mono text-xs tabular-nums text-muted group-hover:text-[#0F243D]">
        {formatClock(startMs)}
      </span>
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
