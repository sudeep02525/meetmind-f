"use client";

// 2. components
import TaskCard from "./TaskCard";

export default function TaskColumn({
  column,
  tasks = [],
  showProjectBadge = false,
  onOpenTask,
  onStatusChange,
}) {
  return (
    <div className="flex flex-col rounded-card border border-line bg-slate-50/70 p-3 space-y-3 min-h-[260px]">
      <div className="space-y-2 px-1">
        <div className={`h-1 w-full rounded-full ${column.barClass}`} />
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-ink">{column.label}</h3>
          <span className="rounded-full bg-surface border border-line px-2 py-0.5 text-xs font-medium text-muted tabular-nums">
            {tasks.length}
          </span>
        </div>
      </div>

      {tasks.length === 0 ? (
        <div className="flex flex-1 items-center justify-center rounded-control border border-dashed border-line bg-surface/50 px-4 py-8 text-center">
          <p className="text-xs text-muted">Nothing here</p>
        </div>
      ) : (
        <div className="space-y-3">
          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              showProjectBadge={showProjectBadge}
              onOpen={onOpenTask}
              onStatusChange={onStatusChange}
            />
          ))}
        </div>
      )}
    </div>
  );
}
