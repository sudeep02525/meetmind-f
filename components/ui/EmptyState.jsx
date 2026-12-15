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
        "rounded-card border border-dashed border-slate-300 bg-white px-6 py-10 text-center shadow-card",
        className
      )}
    >
      {Icon ? (
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary-soft text-primary-dark">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      ) : null}
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      {description ? (
        <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">{description}</p>
      ) : null}
      {action ? <div className="mt-5 flex justify-center">{action}</div> : null}
    </div>
  );
}
