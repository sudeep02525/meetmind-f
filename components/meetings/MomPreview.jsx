"use client";

// 2. components
import ActionItemRow from "./ActionItemRow";
import DecisionRow from "./DecisionRow";
import InsightCard, { EvidenceChip } from "./InsightCard";
import Card from "@/components/ui/Card";

// 6. utils
import { formatClock, speakerLabel } from "@/utils/format";

export default function MomPreview({
  insights,
  memberLookup = {},
  segmentsById = null,
  selectedItemId = null,
  onSelectEvidence,
}) {
  const summary = insights?.summary || "";
  const highlights = insights?.highlights || [];
  const decisions = insights?.decisions || [];
  const openQuestions = insights?.openQuestions || [];
  const actionItems = insights?.actionItems || [];

  return (
    <div className="space-y-5">
      <InsightCard
        summary={summary}
        highlights={highlights}
        segmentsById={segmentsById}
        onSelectEvidence={onSelectEvidence}
      />

      <Card className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-editorial text-[21px] font-normal leading-tight text-slate-900">
            Decisions
          </h2>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 tabular-nums">
            {decisions.length}
          </span>
        </div>
        {decisions.length === 0 ? (
          <p className="text-sm text-muted">No decisions extracted from this meeting.</p>
        ) : (
          <div className="space-y-2.5">
            {decisions.map((decision, idx) => (
              <DecisionRow
                key={decision._id || idx}
                decision={decision}
                segmentsById={segmentsById}
                selected={selectedItemId === decision._id}
                onSelectEvidence={onSelectEvidence}
              />
            ))}
          </div>
        )}
      </Card>

      <Card className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-editorial text-[21px] font-normal leading-tight text-slate-900">
            Open questions
          </h2>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 tabular-nums">
            {openQuestions.length}
          </span>
        </div>
        {openQuestions.length === 0 ? (
          <p className="text-sm text-muted">No open questions recorded.</p>
        ) : (
          <div className="space-y-2.5">
            {openQuestions.map((q, idx) => (
              <div
                key={q._id || idx}
                className="flex flex-col gap-2 rounded-control border border-line px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <p className="text-sm text-ink">{q.text}</p>
                <EvidenceChip
                  evidence={q.evidence}
                  segmentsById={segmentsById}
                  onClick={(segId) => onSelectEvidence?.(q, segId)}
                />
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-editorial text-[21px] font-normal leading-tight text-slate-900">
            Action items
          </h2>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 tabular-nums">
            {actionItems.length}
          </span>
        </div>
        {actionItems.length === 0 ? (
          <p className="text-sm text-muted">No action items extracted from this meeting.</p>
        ) : (
          <div className="space-y-2.5">
            {actionItems.map((item, idx) => (
              <ActionItemRow
                key={item._id || idx}
                item={item}
                memberLookup={memberLookup}
                segmentsById={segmentsById}
                selected={selectedItemId === item._id}
                onSelectEvidence={onSelectEvidence}
              />
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

export function EvidenceMapList({
  insights,
  segmentsById = {},
  speakers = {},
  onJumpToSegment,
}) {
  const rows = [
    ...(insights?.decisions || []).map((d) => ({
      id: d._id,
      kind: "Decision",
      label: d.text,
      evidence: d.evidence || [],
    })),
    ...(insights?.openQuestions || []).map((q) => ({
      id: q._id,
      kind: "Question",
      label: q.text,
      evidence: q.evidence || [],
    })),
    ...(insights?.actionItems || []).map((a) => ({
      id: a._id,
      kind: "Action item",
      label: a.title,
      evidence: a.evidence || [],
    })),
  ];

  if (rows.length === 0) {
    return (
      <Card>
        <p className="py-6 text-center text-sm text-muted">
          No extracted items to map yet.
        </p>
      </Card>
    );
  }

  return (
    <Card className="divide-y divide-line p-0 overflow-hidden">
      {rows.map((row, idx) => (
        <div key={row.id || idx} className="p-4 space-y-2">
          <div className="flex items-start gap-2">
            <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-muted shrink-0">
              {row.kind}
            </span>
            <p className="text-sm font-medium text-ink">{row.label}</p>
          </div>

          <div className="pl-6 space-y-1.5">
            {row.evidence.length === 0 ? (
              <p className="text-xs text-muted">No transcript link</p>
            ) : (
              row.evidence.map((ev, eIdx) => {
                const seg = segmentsById[ev.segId];
                const startMs = seg?.startMs ?? ev.startMs;
                const speaker = seg?.speaker ?? ev.speaker;
                return (
                  <button
                    key={`${ev.segId}-${eIdx}`}
                    type="button"
                    disabled={!seg}
                    onClick={() => onJumpToSegment?.(ev.segId)}
                    className="flex w-full items-start gap-2 rounded-control border border-teal-200/80 bg-teal-50/40 px-3 py-2 text-left text-xs hover:bg-teal-50 disabled:opacity-60 disabled:cursor-default"
                  >
                    <span className="font-mono text-evidence tabular-nums shrink-0">
                      {startMs != null ? formatClock(startMs) : ev.segId}
                    </span>
                    <span className="font-medium text-ink shrink-0">
                      {speaker ? `${speakers?.[speaker] || speakerLabel(speaker)}:` : ""}
                    </span>
                    <span className="text-muted line-clamp-2">
                      &ldquo;{seg?.text || ev.quote}&rdquo;
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      ))}
    </Card>
  );
}
