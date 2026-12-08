"use client";

// 1. external libraries
import { MessageSquareQuote, Play, X } from "lucide-react";

// 2. components
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Skeleton from "@/components/ui/Skeleton";

// 6. utils
import { formatClock, speakerLabel } from "@/utils/format";

export default function EvidencePanel({
  selectedItem,
  segmentsById = {},
  speakers = {},
  isLoading = false,
  onClose,
  onJumpToSegment,
}) {
  const evidenceList = selectedItem?.evidence || [];
  const resolved = evidenceList
    .map((ev) => ({
      ...ev,
      segment: segmentsById[ev.segId] || null,
    }))
    .filter((ev) => ev.segment || ev.quote);

  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between gap-2 border-b border-line pb-3">
        <div className="flex items-center gap-2">
          <MessageSquareQuote className="h-4 w-4 text-evidence" />
          <h3 className="text-sm font-semibold text-ink">Transcript evidence</h3>
        </div>
        {selectedItem ? (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close evidence panel"
            className="rounded-control p-1 text-muted hover:bg-slate-100 hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      {isLoading ? (
        <Skeleton variant="line" count={3} />
      ) : !selectedItem ? (
        <p className="py-8 text-center text-sm text-muted">
          Click any decision or task to see where it was said.
        </p>
      ) : resolved.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted">
          No transcript link available for this item.
        </p>
      ) : (
        <div className="space-y-4">
          <div className="rounded-control bg-slate-50 px-3 py-2">
            <p className="text-xs font-medium text-muted">Selected item</p>
            <p className="mt-0.5 text-sm font-medium text-ink">
              {selectedItem.title || selectedItem.text}
            </p>
          </div>

          <div className="space-y-3">
            {resolved.map((ev, idx) => {
              const seg = ev.segment;
              const startMs = seg?.startMs ?? ev.startMs;
              const speaker = seg?.speaker ?? ev.speaker;
              const displaySpeaker = speakers?.[speaker] || speakerLabel(speaker);
              const quoteText = seg?.text || ev.quote;

              return (
                <div
                  key={`${ev.segId}-${idx}`}
                  className="rounded-control border border-teal-200 bg-teal-50/50 p-3.5 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-evidence">
                      {displaySpeaker}
                    </span>
                    {startMs != null ? (
                      <span className="font-mono text-muted tabular-nums">
                        {formatClock(startMs)}
                      </span>
                    ) : null}
                  </div>

                  <p className="text-sm leading-6 text-ink">
                    &ldquo;{quoteText}&rdquo;
                  </p>

                  {seg ? (
                    <Button
                      variant="secondary"
                      size="sm"
                      icon={Play}
                      onClick={() => onJumpToSegment?.(ev.segId)}
                    >
                      Play from {formatClock(seg.startMs)}
                    </Button>
                  ) : (
                    <span className="inline-block text-xs text-muted">
                      Segment unavailable
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </Card>
  );
}
