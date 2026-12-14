"use client";

// 6. utils
import { cn } from "@/utils/cn";

export default function Tabs({ items = [], value, onChange, className = "" }) {
  return (
    <div className={cn("border-b border-slateink/10", className)} role="tablist">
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
                "relative inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all duration-200",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
                active
                  ? "bg-brand text-white shadow-sm"
                  : "bg-white/60 text-slateink/70 hover:bg-white hover:text-slateink"
              )}
            >
              <span>{item.label}</span>
              {typeof item.count === "number" ? (
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-xs tabular-nums",
                    active
                      ? "bg-white/20 text-white"
                      : "bg-cream text-slateink/70"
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
