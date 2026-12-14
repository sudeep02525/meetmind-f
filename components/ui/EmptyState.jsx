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
        "rounded-[24px] border border-dashed border-slateink/15 bg-white/75 px-6 py-10 text-center shadow-card backdrop-blur-sm",
        className
      )}
    >
      {Icon ? (
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand-dark">
          <Icon className="h-5 w-5" />
        </div>
      ) : null}
      <h3 className="font-display text-xl text-slateink">{title}</h3>
      {description ? (
        <p className="mx-auto mt-1.5 max-w-md text-sm text-slateink/70">{description}</p>
      ) : null}
      {action ? <div className="mt-5 flex justify-center">{action}</div> : null}
    </div>
  );
}
