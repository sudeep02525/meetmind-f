"use client";

// 6. utils
import { cn } from "@/utils/cn";

export default function Tabs({ items = [], value, onChange, className = "" }) {
  return (
    <div className={cn("border-b border-slate-200", className)} role="tablist">
      <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:gap-3">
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
                "relative inline-flex min-h-[44px] sm:min-h-0 items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2 text-sm font-medium transition-colors duration-200",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40",
                active
                  ? "bg-[#0F243D] text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900"
              )}
            >
              <span>{item.label}</span>
              {typeof item.count === "number" ? (
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-xs tabular-nums",
                    active ? "bg-white/20 text-white" : "bg-white text-slate-700"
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
