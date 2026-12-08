"use client";

// 6. utils
import { cn } from "@/utils/cn";

export default function EmptyState({
  icon: Icon,
  title,
  description,
  action = null,
  className = "",
}) {
  return (
    <div
      className={cn(
        "rounded-card border border-dashed border-line bg-surface px-6 py-10 text-center",
        className
      )}
    >
      {Icon ? (
        <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-muted">
          <Icon className="h-5 w-5" />
        </div>
      ) : null}
      <h3 className="text-sm font-semibold text-ink">{title}</h3>
      {description ? (
        <p className="mx-auto mt-1 max-w-md text-sm text-muted">{description}</p>
      ) : null}
      {action ? <div className="mt-4 flex justify-center">{action}</div> : null}
    </div>
  );
}
