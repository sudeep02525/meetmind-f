"use client";

// 1. external libraries
import { AlertCircle, CheckCircle2, Clock, Loader2 } from "lucide-react";

// 3. hooks
import useStatusPulse from "@/hooks/useStatusPulse";

// 6. utils
import { cn } from "@/utils/cn";

// 7. constants
import { MEETING_STATUS_META } from "@/constants/meeting.constants";
import { USER_STATUS_META } from "@/constants/roles.constants";
import { TASK_STATUS_META } from "@/constants/task.constants";

const TONE_CLASSES = {
  muted: "bg-slate-100 text-slate-700 border-slate-200",
  info: "bg-indigo-50 text-primary-dark border-primary/20",
  warning: "bg-amber-50 text-amber-800 border-amber-200",
  success: "bg-emerald-50 text-emerald-700 border-emerald-200",
  danger: "bg-red-50 text-red-700 border-red-200",
};

const TONE_ICONS = {
  muted: Clock,
  info: Loader2,
  warning: Clock,
  success: CheckCircle2,
  danger: AlertCircle,
};

export default function StatusPill({
  status,
  kind = "meeting",
  size = "md",
  showIcon = true,
  pulse = false,
  className = "",
}) {
  const pulseRef = useStatusPulse(pulse);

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
  const Icon = TONE_ICONS[tone] || Clock;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border font-medium whitespace-nowrap",
        size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-0.5 text-xs",
        TONE_CLASSES[tone] || TONE_CLASSES.muted,
        className
      )}
    >
      {showIcon ? (
        <span ref={pulse ? pulseRef : undefined} className="inline-flex shrink-0">
          <Icon
            className={cn("h-3 w-3", tone === "info" && pulse ? "animate-spin" : "")}
            aria-hidden="true"
          />
        </span>
      ) : null}
      <span>{label}</span>
    </span>
  );
}
