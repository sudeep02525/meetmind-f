"use client";

// 6. utils
import { cn } from "@/utils/cn";

// 7. constants
import { MEETING_STATUS_META } from "@/constants/meeting.constants";
import { USER_STATUS_META } from "@/constants/roles.constants";
import { TASK_STATUS_META } from "@/constants/task.constants";

const TONE_CLASSES = {
  muted: "bg-slate-100 text-muted border-slate-200",
  info: "bg-sky-50 text-info border-sky-200",
  warning: "bg-amber-50 text-warning border-amber-200",
  success: "bg-emerald-50 text-success border-emerald-200",
  danger: "bg-red-50 text-danger border-red-200",
};

const DOT_CLASSES = {
  muted: "bg-slate-400",
  info: "bg-info",
  warning: "bg-warning",
  success: "bg-success",
  danger: "bg-danger",
};

export default function StatusPill({
  status,
  kind = "meeting",
  size = "md",
  showDot = true,
  pulse = false,
  className = "",
}) {
  let meta = null;
  if (kind === "task") {
    meta = TASK_STATUS_META[status];
  } else if (kind === "user") {
    meta = USER_STATUS_META[status];
  } else {
    meta = MEETING_STATUS_META[status] || TASK_STATUS_META[status] || USER_STATUS_META[status];
  }

  const label = meta?.label || status || "Unknown";
  const tone = meta?.tone || "muted";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border font-medium whitespace-nowrap",
        size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-0.5 text-xs",
        TONE_CLASSES[tone] || TONE_CLASSES.muted,
        className
      )}
    >
      {showDot ? (
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-full shrink-0",
            DOT_CLASSES[tone] || DOT_CLASSES.muted,
            pulse ? "animate-pulse" : ""
          )}
        />
      ) : null}
      <span>{label}</span>
    </span>
  );
}
