"use client";

// 2. components
import { EvidenceChip } from "./InsightCard";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";

// 6. utils
import { formatDate } from "@/utils/format";

// 7. constants
import { TASK_PRIORITY_META } from "@/constants/task.constants";

const ITEM_STATUS_BADGE = {
  approved: { label: "Approved", tone: "success" },
  rejected: { label: "Rejected", tone: "danger" },
  draft: { label: "Draft", tone: "warning" },
};

export default function ActionItemRow({
  item,
  memberLookup = {},
  segmentsById = null,
  selected = false,
  onSelectEvidence,
}) {
  const owner =
    item.owner ||
    (item.ownerUserId ? memberLookup[item.ownerUserId] : null);
  const ownerName = owner?.name || item.ownerNameRaw || "";
  const priorityMeta = TASK_PRIORITY_META[item.priority] || TASK_PRIORITY_META.medium;
  const statusMeta = ITEM_STATUS_BADGE[item.status] || ITEM_STATUS_BADGE.draft;

  return (
    <div
      className={`flex flex-col gap-3 rounded-control border px-3.5 py-3 transition-colors sm:flex-row sm:items-center sm:justify-between ${
        selected ? "border-evidence bg-teal-50/40" : "border-line bg-surface"
      }`}
    >
      <div className="min-w-0 space-y-1.5">
        <p
          className={`text-sm font-medium ${
            item.status === "rejected" ? "line-through text-muted" : "text-ink"
          }`}
        >
          {item.title}
        </p>

        <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
          {ownerName ? (
            <span className="inline-flex items-center gap-1.5 text-ink">
              <Avatar name={ownerName} src={owner?.avatarUrl} size="xs" />
              <span>{ownerName}</span>
            </span>
          ) : (
            <Badge tone="warning">Unassigned</Badge>
          )}

          <span className="inline-flex items-center gap-1.5">
            <span className={`h-2 w-2 rounded-full ${priorityMeta.dotClass}`} />
            <span>{priorityMeta.label}</span>
          </span>

          <span className="tabular-nums">
            {item.dueDate ? `Due ${formatDate(item.dueDate)}` : "No due date"}
          </span>

          <Badge tone={statusMeta.tone}>{statusMeta.label}</Badge>
        </div>
      </div>

      <div className="shrink-0">
        <EvidenceChip
          evidence={item.evidence}
          segmentsById={segmentsById}
          onClick={(segId) => onSelectEvidence?.(item, segId)}
        />
      </div>
    </div>
  );
}
