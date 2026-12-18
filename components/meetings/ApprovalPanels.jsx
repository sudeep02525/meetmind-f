"use client";

// 1. external libraries
import Link from "next/link";
import { CheckCircle2, ShieldCheck } from "lucide-react";

// 2. components
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

// 6. utils
import { formatCount, formatDate } from "@/utils/format";

export function buildReviewDiffPayload(baseline, draft) {
  if (!draft) return {};
  const payload = {};
  if (!baseline || baseline.summary !== draft.summary) payload.summary = draft.summary;

  const changedDecisions = (draft.decisions || []).filter((d) => {
    const orig = baseline?.decisions?.find((b) => b._id === d._id);
    return !orig || orig.text !== d.text || orig.status !== d.status;
  });
  if (changedDecisions.length > 0) {
    payload.decisions = changedDecisions.map((d) => ({
      _id: d._id,
      text: d.text,
      status: d.status,
    }));
  }

  const changedActions = (draft.actionItems || []).filter((a) => {
    const orig = baseline?.actionItems?.find((b) => b._id === a._id);
    return (
      !orig ||
      orig.title !== a.title ||
      orig.ownerUserId !== a.ownerUserId ||
      orig.dueDate !== a.dueDate ||
      orig.priority !== a.priority ||
      orig.status !== a.status
    );
  });
  if (changedActions.length > 0) {
    payload.actionItems = changedActions.map((a) => ({
      _id: a._id,
      title: a.title,
      ownerUserId: a.ownerUserId || null,
      dueDate: a.dueDate || null,
      priority: a.priority || "medium",
      status: a.status,
    }));
  }
  return payload;
}

export function ApprovalSummaryCard({
  tasksToCreate = [],
  skippedCount = 0,
  memberLookup = {},
  disabled = false,
  loading = false,
  onOpenConfirm,
}) {
  return (
    <Card className="space-y-4">
      <div className="flex items-center gap-2">
        <ShieldCheck className="h-4 w-4 text-primary" />
        <h2 className="text-base font-semibold text-ink">Approval summary</h2>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-muted">Tasks to create</span>
          <span className="font-semibold text-ink tabular-nums">
            {tasksToCreate.length}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted">Skipped (unassigned / rejected)</span>
          <span className="font-semibold text-muted tabular-nums">{skippedCount}</span>
        </div>
      </div>

      {tasksToCreate.length > 0 ? (
        <div className="border-t border-line pt-3 space-y-2">
          {tasksToCreate.map((t) => (
            <div key={t._id} className="text-xs">
              <p className="font-medium text-ink line-clamp-1">{t.title}</p>
              <p className="text-muted">
                {memberLookup[t.ownerUserId]?.name || "Owner"} ·{" "}
                {t.dueDate ? formatDate(t.dueDate) : "No due date"}
              </p>
            </div>
          ))}
        </div>
      ) : null}

      <Button
        fullWidth
        icon={ShieldCheck}
        disabled={disabled || loading}
        loading={loading}
        loadingText="Approving..."
        onClick={onOpenConfirm}
      >
        Approve minutes
      </Button>
    </Card>
  );
}

export function ApprovalResultBanner({ result, projectId }) {
  if (!result) return null;

  return (
    <Card className="border-emerald-200 bg-emerald-50/60 space-y-4">
      <div className="flex items-start gap-3">
        <CheckCircle2 className="mt-0.5 h-5 w-5 text-success shrink-0" />
        <div className="space-y-1">
          <h2 className="text-base font-semibold text-ink">
            Approved. {formatCount(result.tasks?.length ?? 0, "task")} created
          </h2>
          <p className="text-xs text-muted">
            Assignees have been notified and tasks are now live on the project board.
          </p>
        </div>
      </div>

      {result.tasks?.length > 0 ? (
        <div className="divide-y divide-emerald-200/70 rounded-control border border-emerald-200 bg-surface">
          {result.tasks.map((t) => (
            <Link
              key={t._id}
              href={projectId ? `/projects/${projectId}/tasks` : "/tasks"}
              className="flex items-center justify-between px-4 py-2.5 text-sm hover:bg-slate-50"
            >
              <span>
                <span className="mr-2 font-mono text-xs text-muted">{t.code}</span>
                <span className="font-medium text-ink">{t.title}</span>
              </span>
              <span className="text-xs text-muted">{t.assignee?.name || ""}</span>
            </Link>
          ))}
        </div>
      ) : null}

      {result.skipped?.length > 0 ? (
        <div className="space-y-1">
          <p className="text-xs font-medium text-muted">Skipped items:</p>
          <ul className="space-y-1 text-xs text-muted">
            {result.skipped.map((s, idx) => (
              <li key={s._id || idx}>• {s.reason || "Not approved"}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {projectId ? (
        <div>
          <Link href={`/projects/${projectId}/tasks`}>
            <Button>View project tasks</Button>
          </Link>
        </div>
      ) : null}
    </Card>
  );
}
