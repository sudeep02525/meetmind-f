"use client";

// 6. utils
import { cn } from "@/utils/cn";

export default function Tabs({ items = [], value, onChange, className = "" }) {
  return (
    <div className={cn("border-b border-line", className)} role="tablist">
      <div className="flex items-center gap-6 overflow-x-auto">
        {items.map((item) => {
          const active = item.key === value;
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange?.(item.key)}
              className={cn(
                "relative inline-flex items-center gap-2 whitespace-nowrap py-3 text-sm font-medium transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                active
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted hover:text-ink border-b-2 border-transparent"
              )}
            >
              <span>{item.label}</span>
              {typeof item.count === "number" ? (
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-xs tabular-nums",
                    active
                      ? "bg-primary-soft text-primary-dark"
                      : "bg-slate-100 text-muted"
                  )}
                >
                  {item.count}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
