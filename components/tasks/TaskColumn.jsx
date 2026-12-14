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
    <div className="flex min-h-[260px] flex-col space-y-3 rounded-card border border-white/85 bg-cream/80 p-3.5 shadow-card backdrop-blur-sm">
      <div className="space-y-2 px-1">
        <div className={`h-1 w-full rounded-full ${column.barClass}`} />
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-ink">{column.label}</h3>
          <span className="rounded-full border border-slateink/10 bg-white/90 px-2.5 py-0.5 text-xs font-medium text-muted tabular-nums">
            {tasks.length}
          </span>
        </div>
      </div>

      {tasks.length === 0 ? (
        <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-slateink/15 bg-white/60 px-4 py-8 text-center">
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
