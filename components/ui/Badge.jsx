"use client";

// 6. utils
import { cn } from "@/utils/cn";

const TONE_CLASSES = {
  neutral: "bg-slate-100 text-slate-700 border-slate-200",
  muted: "bg-slate-100 text-muted border-slate-200",
  primary: "bg-primary-soft text-primary-dark border-indigo-200",
  evidence: "bg-teal-50 text-evidence border-teal-200",
  success: "bg-emerald-50 text-success border-emerald-200",
  warning: "bg-amber-50 text-warning border-amber-200",
  danger: "bg-red-50 text-danger border-red-200",
  info: "bg-sky-50 text-info border-sky-200",
};

export default function Badge({ children, tone = "neutral", className = "" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium",
        TONE_CLASSES[tone] || TONE_CLASSES.neutral,
        className
      )}
    >
      {children}
    </span>
  );
}
