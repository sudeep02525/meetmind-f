"use client";

// 2. components
import { EvidenceChip } from "./InsightCard";
import Badge from "@/components/ui/Badge";

const STATUS_BADGE = {
  confirmed: { label: "Confirmed", tone: "success" },
  rejected: { label: "Rejected", tone: "danger" },
  draft: { label: "Draft", tone: "warning" },
};

export default function DecisionRow({
  decision,
  segmentsById = null,
  selected = false,
  onSelectEvidence,
}) {
  const statusMeta = STATUS_BADGE[decision.status] || STATUS_BADGE.draft;

  return (
    <div
      className={`flex flex-col gap-2 rounded-control border px-3.5 py-3 transition-colors sm:flex-row sm:items-center sm:justify-between ${
        selected ? "border-evidence bg-teal-50/40" : "border-line bg-surface"
      }`}
    >
      <div className="min-w-0 space-y-1">
        <p
          className={`text-sm font-medium ${
            decision.status === "rejected" ? "line-through text-muted" : "text-ink"
          }`}
        >
          {decision.text}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={statusMeta.tone}>{statusMeta.label}</Badge>
          {typeof decision.confidence === "number" ? (
            <span className="text-[11px] text-muted tabular-nums">
              Confidence {Math.round(decision.confidence * 100)}%
            </span>
          ) : null}
        </div>
      </div>

      <div className="shrink-0">
        <EvidenceChip
          evidence={decision.evidence}
          segmentsById={segmentsById}
          onClick={(segId) => onSelectEvidence?.(decision, segId)}
        />
      </div>
    </div>
  );
}
