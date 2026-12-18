"use client";

// 2. components
import { EvidenceChip } from "./InsightCard";
import Badge from "@/components/ui/Badge";

// 6. utils
import { formatDateInput } from "@/utils/format";

export function DecisionEditorRow({
  decision,
  disabled = false,
  segmentsById = null,
  onPatch,
  onBlurSave,
  onOpenEvidence,
}) {
  return (
    <div className="rounded-control border border-line bg-surface p-3.5 space-y-3">
      <textarea
        rows={2}
        disabled={disabled}
        value={decision.text || ""}
        onChange={(e) => onPatch(decision._id, { text: e.target.value })}
        onBlur={onBlurSave}
        aria-label="Decision text"
        className="w-full rounded-control border border-line bg-surface px-3 py-2 text-sm text-ink focus:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:bg-slate-50"
      />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={disabled}
            onClick={() => {
              onPatch(decision._id, { status: "confirmed" });
              onBlurSave();
            }}
            className={`rounded-control border px-3 py-1 text-xs font-medium transition-colors ${
              decision.status === "confirmed"
                ? "border-emerald-300 bg-emerald-50 text-success"
                : "border-line bg-surface text-muted hover:text-ink"
            }`}
          >
            Confirm
          </button>
          <button
            type="button"
            disabled={disabled}
            onClick={() => {
              onPatch(decision._id, { status: "rejected" });
              onBlurSave();
            }}
            className={`rounded-control border px-3 py-1 text-xs font-medium transition-colors ${
              decision.status === "rejected"
                ? "border-red-300 bg-red-50 text-danger"
                : "border-line bg-surface text-muted hover:text-ink"
            }`}
          >
            Reject
          </button>
        </div>

        <EvidenceChip
          evidence={decision.evidence}
          segmentsById={segmentsById}
          onClick={() => onOpenEvidence(decision)}
        />
      </div>
    </div>
  );
}

export function ActionItemEditorRow({
  item,
  members = [],
  disabled = false,
  segmentsById = null,
  onPatch,
  onBlurSave,
  onOpenEvidence,
}) {
  const needsOwner = item.status !== "rejected" && !item.ownerUserId;
  const willCreateTask = item.status !== "rejected" && Boolean(item.ownerUserId);

  return (
    <div
      className={`rounded-control border p-4 space-y-3 ${
        needsOwner
          ? "border-amber-300 bg-amber-50/40"
          : "border-line bg-surface"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        {needsOwner ? (
          <Badge tone="warning">Needs an owner before it can become a task</Badge>
        ) : willCreateTask ? (
          <Badge tone="success">Will create task</Badge>
        ) : item.status === "rejected" ? (
          <Badge tone="danger">Rejected</Badge>
        ) : (
          <Badge tone="muted">Draft</Badge>
        )}

        <EvidenceChip
          evidence={item.evidence}
          segmentsById={segmentsById}
          onClick={() => onOpenEvidence(item)}
        />
      </div>

      <input
        type="text"
        disabled={disabled}
        value={item.title || ""}
        onChange={(e) => onPatch(item._id, { title: e.target.value })}
        onBlur={onBlurSave}
        aria-label="Action item title"
        className="w-full rounded-control border border-line bg-surface px-3 py-2 text-sm font-medium text-ink focus:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:bg-slate-50"
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-muted">
            Owner{" "}
            {item.ownerNameRaw && !item.ownerUserId
              ? `(heard "${item.ownerNameRaw}")`
              : ""}
          </label>
          <select
            disabled={disabled}
            value={item.ownerUserId || ""}
            onChange={(e) => {
              const nextOwnerId = e.target.value || null;
              const nextPatch = { ownerUserId: nextOwnerId };
              if (nextOwnerId && item.status === "draft") {
                nextPatch.status = "approved";
              } else if (!nextOwnerId && item.status === "approved") {
                nextPatch.status = "draft";
              }
              onPatch(item._id, nextPatch);
              onBlurSave();
            }}
            className="w-full rounded-control border border-line bg-surface px-2.5 py-2 text-xs text-ink focus:border-primary focus-visible:outline-none"
          >
            <option value="">Unassigned</option>
            {members.map((m) => {
              const u = m.user || m;
              return (
                <option key={u._id} value={u._id}>
                  {u.name}
                </option>
              );
            })}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-muted">Due date</label>
          <input
            type="date"
            disabled={disabled}
            value={item.dueDate ? formatDateInput(item.dueDate) : ""}
            onChange={(e) => {
              const iso = e.target.value
                ? new Date(`${e.target.value}T18:00:00+05:30`).toISOString()
                : null;
              onPatch(item._id, { dueDate: iso });
              onBlurSave();
            }}
            className="w-full rounded-control border border-line bg-surface px-2.5 py-2 text-xs text-ink focus:border-primary focus-visible:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-muted">Priority</label>
          <select
            disabled={disabled}
            value={item.priority || "medium"}
            onChange={(e) => {
              onPatch(item._id, { priority: e.target.value });
              onBlurSave();
            }}
            className="w-full rounded-control border border-line bg-surface px-2.5 py-2 text-xs text-ink focus:border-primary focus-visible:outline-none"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      <div className="flex items-center gap-2 pt-1">
        <button
          type="button"
          disabled={disabled}
          onClick={() => {
            onPatch(item._id, { status: "approved" });
            onBlurSave();
          }}
          className={`rounded-control border px-3 py-1 text-xs font-medium transition-colors ${
            item.status === "approved"
              ? "border-emerald-300 bg-emerald-50 text-success"
              : "border-line bg-surface text-muted hover:text-ink"
          }`}
        >
          Approve
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={() => {
            onPatch(item._id, { status: "rejected" });
            onBlurSave();
          }}
          className={`rounded-control border px-3 py-1 text-xs font-medium transition-colors ${
            item.status === "rejected"
              ? "border-red-300 bg-red-50 text-danger"
              : "border-line bg-surface text-muted hover:text-ink"
          }`}
        >
          Reject
        </button>
      </div>
    </div>
  );
}
