"use client";

// 2. components
import SearchInput from "@/components/ui/SearchInput";

const MINE_SEGMENTS = [
  { key: "all", label: "All" },
  { key: "todo", label: "To do" },
  { key: "in_progress", label: "In progress" },
  { key: "done", label: "Done" },
  { key: "overdue", label: "Overdue" },
];

export default function TaskFilters({
  mode = "project",
  search = "",
  onSearchChange,
  assigneeId = "",
  onAssigneeChange,
  priority = "",
  onPriorityChange,
  overdueOnly = false,
  onOverdueChange,
  mineSegment = "all",
  onMineSegmentChange,
  members = [],
  loading = false,
}) {
  if (mode === "mine") {
    return (
      <div className="flex w-full flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="inline-flex w-fit max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-full border border-slateink/10 bg-white/85 p-1 shadow-sm">
          {MINE_SEGMENTS.map((seg) => {
            const active = mineSegment === seg.key;
            return (
              <button
                key={seg.key}
                type="button"
                onClick={() => onMineSegmentChange?.(seg.key)}
                className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-brand text-white shadow-sm"
                    : "text-muted hover:text-ink"
                }`}
              >
                {seg.label}
              </button>
            );
          })}
        </div>

        <SearchInput
          value={search}
          onChange={onSearchChange}
          placeholder="Search my tasks..."
          loading={loading}
          className="w-full md:w-72 shrink-0"
          ariaLabel="Search my tasks"
        />
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <SearchInput
        value={search}
        onChange={onSearchChange}
        placeholder="Search tasks by title or code..."
        loading={loading}
        className="w-full sm:w-64"
        ariaLabel="Search project tasks"
      />

      <select
        aria-label="Filter by assignee"
        value={assigneeId}
        onChange={(e) => onAssigneeChange?.(e.target.value)}
        className="h-10 rounded-full border border-slateink/15 bg-white/90 px-4 text-sm text-ink focus:border-brand focus-visible:outline-none"
      >
        <option value="">All assignees</option>
        {members.map((m) => {
          const u = m.user || m;
          return (
            <option key={u._id} value={u._id}>
              {u.name}
            </option>
          );
        })}
      </select>

      <select
        aria-label="Filter by priority"
        value={priority}
        onChange={(e) => onPriorityChange?.(e.target.value)}
        className="h-10 rounded-full border border-slateink/15 bg-white/90 px-4 text-sm text-ink focus:border-brand focus-visible:outline-none"
      >
        <option value="">All priorities</option>
        <option value="high">High priority</option>
        <option value="medium">Medium priority</option>
        <option value="low">Low priority</option>
      </select>

      <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-slateink/15 bg-white/90 px-4 text-sm text-ink">
        <input
          type="checkbox"
          checked={overdueOnly}
          onChange={(e) => onOverdueChange?.(e.target.checked)}
          className="h-4 w-4 rounded border-line accent-brand focus:ring-brand/40"
        />
        <span>Overdue only</span>
      </label>
    </div>
  );
}
