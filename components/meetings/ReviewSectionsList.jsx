"use client";

// 2. components
import {
  ActionItemEditorRow,
  DecisionEditorRow,
} from "@/components/meetings/ReviewItemEditors";
import Card from "@/components/ui/Card";

export default function ReviewSectionsList({
  draft,
  members,
  segmentsById,
  disabled,
  onPatchField,
  onPatchItem,
  onBlurSave,
  onOpenEvidence,
}) {
  const decisions = draft.decisions || [];
  const openQuestions = draft.openQuestions || [];
  const actionItems = draft.actionItems || [];

  return (
    <div className="lg:col-span-8 space-y-5">
      <Card className="space-y-2.5">
        <h2 className="font-display text-xl text-slateink">Summary</h2>
        <textarea
          rows={4}
          disabled={disabled}
          value={draft.summary || ""}
          onChange={(e) => onPatchField("summary", e.target.value)}
          onBlur={onBlurSave}
          aria-label="Meeting summary"
          className="w-full rounded-xl border border-slateink/15 bg-white px-3.5 py-2.5 text-sm leading-6 text-ink focus:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 disabled:bg-cream/60"
        />
      </Card>

      <Card className="space-y-3">
        <h2 className="font-display text-xl text-slateink">Decisions</h2>
        {decisions.length === 0 ? (
          <p className="text-sm text-muted">No decisions extracted.</p>
        ) : (
          <div className="space-y-3">
            {decisions.map((d) => (
              <DecisionEditorRow
                key={d._id}
                decision={d}
                disabled={disabled}
                segmentsById={segmentsById}
                onPatch={(id, changes) => onPatchItem("decisions", id, changes)}
                onBlurSave={onBlurSave}
                onOpenEvidence={onOpenEvidence}
              />
            ))}
          </div>
        )}
      </Card>

      {openQuestions.length > 0 ? (
        <Card className="space-y-3">
          <h2 className="font-display text-xl text-slateink">Open questions</h2>
          <div className="space-y-2.5">
            {openQuestions.map((q) => (
              <div
                key={q._id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-cream/65 p-3"
              >
                <p className="text-sm text-ink">{q.text}</p>
                {q.evidence?.[0]?.segId && segmentsById[q.evidence[0].segId] ? (
                  <button
                    type="button"
                    onClick={() => onOpenEvidence({ ...q, title: q.text })}
                    className="rounded-full border border-evidence/25 bg-[#E8F6F3] px-2.5 py-0.5 text-xs font-medium text-evidence hover:bg-[#D5EFE9]"
                  >
                    Where was this said?
                  </button>
                ) : (
                  <span className="text-xs text-muted">No transcript link</span>
                )}
              </div>
            ))}
          </div>
        </Card>
      ) : null}

      <Card className="space-y-3">
        <h2 className="text-base font-semibold text-ink">Action items</h2>
        {actionItems.length === 0 ? (
          <p className="text-sm text-muted">No action items extracted.</p>
        ) : (
          <div className="space-y-3">
            {actionItems.map((item) => (
              <ActionItemEditorRow
                key={item._id}
                item={item}
                members={members}
                disabled={disabled}
                segmentsById={segmentsById}
                onPatch={(id, changes) => onPatchItem("actionItems", id, changes)}
                onBlurSave={onBlurSave}
                onOpenEvidence={onOpenEvidence}
              />
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
