"use client";

// 1. external libraries
import { Link2Off, MessageSquareQuote } from "lucide-react";

// 3. hooks
import useButtonPress from "@/hooks/useButtonPress";

// 6. utils
import { cn } from "@/utils/cn";

export default function EvidenceChip({
  evidence = [],
  segmentsById = null,
  onClick,
  label = "Where was this said?",
  className = "",
}) {
  const { ref, motionHandlers } = useButtonPress();
  const hasSegmentsMap = segmentsById && Object.keys(segmentsById).length > 0;
  const validRefs = hasSegmentsMap
    ? evidence.filter((ev) => ev?.segId && Boolean(segmentsById[ev.segId]))
    : evidence.filter((ev) => Boolean(ev?.segId));

  if (validRefs.length === 0) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-500",
          className
        )}
      >
        <Link2Off className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span>No transcript link</span>
      </span>
    );
  }

  return (
    <button
      ref={ref}
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick?.(validRefs[0].segId);
      }}
      {...motionHandlers}
      className={cn(
        "inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 rounded-full border border-evidence/30 bg-evidence-soft px-3 py-1 text-xs font-medium text-evidence-dark",
        "transition-colors duration-120 hover:bg-teal-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-evidence/50 focus-visible:ring-offset-1",
        className
      )}
    >
      <MessageSquareQuote className="h-3.5 w-3.5 shrink-0 text-evidence" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
