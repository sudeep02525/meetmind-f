"use client";

// 1. external libraries
import { Sparkles } from "lucide-react";

// 2. components
import Card from "@/components/ui/Card";
import EvidenceChip from "@/components/ui/EvidenceChip";

export { EvidenceChip };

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
                className="flex flex-col gap-1.5 rounded-control border border-line bg-slate-50/70 px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between"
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
