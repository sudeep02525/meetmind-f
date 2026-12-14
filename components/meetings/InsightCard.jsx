"use client";

// 1. external libraries
import { MessageSquareQuote, Sparkles } from "lucide-react";

// 2. components
import Card from "@/components/ui/Card";

export function EvidenceChip({
  evidence = [],
  segmentsById = null,
  onClick,
  label = "Where was this said?",
}) {
  const hasSegmentsMap = segmentsById && Object.keys(segmentsById).length > 0;
  const validRefs = hasSegmentsMap
    ? evidence.filter((ev) => ev?.segId && Boolean(segmentsById[ev.segId]))
    : evidence.filter((ev) => Boolean(ev?.segId));

  if (validRefs.length === 0) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-line bg-cream/80 px-2.5 py-0.5 text-[11px] font-medium text-muted">
        No transcript link
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick?.(validRefs[0].segId);
      }}
      className="inline-flex items-center gap-1 rounded-full border border-evidence/25 bg-[#E8F6F3] px-2.5 py-0.5 text-[11px] font-medium text-evidence transition-colors hover:bg-[#D5EFE9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-evidence/40"
    >
      <MessageSquareQuote className="h-3 w-3" />
      <span>{label}</span>
    </button>
  );
}

export default function InsightCard({
  summary = "",
  highlights = [],
  segmentsById = null,
  onSelectEvidence,
}) {
  return (
    <div className="space-y-4">
      <Card className="space-y-2.5">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <h2 className="text-base font-semibold text-ink">Meeting summary</h2>
        </div>
        <p className="text-sm leading-6 text-ink">
          {summary || "No summary has been generated for this meeting yet."}
        </p>
      </Card>

      {highlights.length > 0 ? (
        <Card className="space-y-3">
          <h2 className="text-base font-semibold text-ink">Key highlights</h2>
          <ul className="space-y-2.5">
            {highlights.map((item, idx) => (
              <li
                key={item._id || idx}
                className="flex flex-col gap-1.5 rounded-control border border-line bg-slate-50/50 px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="text-sm text-ink">{item.text}</span>
                <EvidenceChip
                  evidence={item.evidence}
                  segmentsById={segmentsById}
                  onClick={(segId) => onSelectEvidence?.(item, segId)}
                />
              </li>
            ))}
          </ul>
        </Card>
      ) : null}
    </div>
  );
}
