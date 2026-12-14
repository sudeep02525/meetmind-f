"use client";

// 6. utils
import { cn } from "@/utils/cn";

const TONE_CLASSES = {
  neutral: "bg-cream text-slateink/80 border-slateink/10",
  muted: "bg-cream/80 text-muted border-slateink/10",
  primary: "bg-brand-soft text-brand-dark border-brand/20",
  evidence: "bg-[#E8F6F3] text-evidence border-evidence/20",
  success: "bg-emerald-50 text-success border-emerald-200",
  warning: "bg-amber-50 text-warning border-amber-200",
  danger: "bg-red-50 text-danger border-red-200",
  info: "bg-skysoft/70 text-info border-info/20",
};

export default function Badge({ children, tone = "neutral", className = "" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        TONE_CLASSES[tone] || TONE_CLASSES.neutral,
        className
      )}
    >
      {children}
    </span>
  );
}
