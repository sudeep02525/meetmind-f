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
      <Card className="space-y-2.5 border-sky-200/80 bg-gradient-to-br from-[#F2F8FD] to-white">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E6F1FA] text-[#0284C7]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <h2 className="font-editorial text-[21px] font-normal leading-tight text-slate-900">
            Meeting summary
          </h2>
        </div>
        <p className="text-sm leading-6 text-slate-700">
          {summary || "No summary has been generated for this meeting yet."}
        </p>
      </Card>

      {highlights.length > 0 ? (
        <Card className="space-y-3">
          <h2 className="font-editorial text-[21px] font-normal leading-tight text-slate-900">
            Key highlights
          </h2>
          <ul className="space-y-2.5">
            {highlights.map((item, idx) => (
              <li
                key={item._id || idx}
                className="flex flex-col gap-1.5 rounded-xl border border-slate-200/80 bg-[#F8FBFE] px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between"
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
