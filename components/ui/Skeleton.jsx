"use client";

// 6. utils
import { cn } from "@/utils/cn";

export default function Skeleton({ variant = "line", count = 3, className = "" }) {
  const items = Array.from({ length: count });

  if (variant === "stats") {
    return (
      <div className={cn("grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4", className)}>
        {items.map((_, idx) => (
          <div
            key={idx}
            className="rounded-card border border-slate-200 bg-surface p-5 space-y-3 animate-pulse"
          >
            <div className="flex items-center justify-between">
              <div className="h-3.5 w-24 rounded bg-slate-200" />
              <div className="h-8 w-8 rounded-lg bg-slate-100" />
            </div>
            <div className="h-7 w-16 rounded bg-slate-200" />
            <div className="h-3 w-28 rounded bg-slate-100" />
          </div>
        ))}
      </div>
    );
  }

  if (variant === "card") {
    return (
      <div className={cn("grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3", className)}>
        {items.map((_, idx) => (
          <div
            key={idx}
            className="rounded-card border border-slate-200 bg-surface p-5 space-y-3 animate-pulse"
          >
            <div className="flex items-center justify-between">
              <div className="h-5 w-14 rounded bg-slate-200" />
              <div className="h-5 w-16 rounded-full bg-slate-200" />
            </div>
            <div className="h-5 w-3/4 rounded bg-slate-200" />
            <div className="h-4 w-full rounded bg-slate-100" />
            <div className="h-4 w-2/3 rounded bg-slate-100" />
            <div className="flex items-center justify-between pt-2">
              <div className="h-6 w-20 rounded-full bg-slate-200" />
              <div className="h-4 w-16 rounded bg-slate-200" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (variant === "table-row") {
    return (
      <div className={cn("divide-y divide-slate-200 rounded-card border border-slate-200 bg-surface", className)}>
        {items.map((_, idx) => (
          <div key={idx} className="flex items-center justify-between gap-4 px-5 py-4 animate-pulse">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <div className="h-8 w-8 rounded-full bg-slate-200 shrink-0" />
              <div className="space-y-2 flex-1 max-w-xs">
                <div className="h-4 w-48 rounded bg-slate-200" />
                <div className="h-3 w-32 rounded bg-slate-100" />
              </div>
            </div>
            <div className="h-5 w-20 rounded-full bg-slate-200" />
            <div className="h-4 w-16 rounded bg-slate-200" />
          </div>
        ))}
      </div>
    );
  }

  const widths = ["w-full", "w-11/12", "w-4/5", "w-full", "w-3/4", "w-5/6", "w-2/3", "w-4/5"];
  return (
    <div className={cn("space-y-3 animate-pulse", className)}>
      {items.map((_, idx) => (
        <div
          key={idx}
          className={cn("h-4 rounded bg-slate-200", widths[idx % widths.length])}
        />
      ))}
    </div>
  );
}
