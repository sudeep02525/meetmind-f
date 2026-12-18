"use client";

// 1. external libraries
import { AlertCircle, AlertTriangle, CheckCircle2, Info, Sparkles } from "lucide-react";

// 6. utils
import { cn } from "@/utils/cn";

const TONE_CLASSES = {
  neutral: "bg-slate-100 text-slate-700 border-slate-200",
  muted: "bg-slate-50 text-slate-600 border-slate-200",
  primary: "bg-sky-50 text-sky-800 border-sky-200",
  evidence: "bg-evidence-soft text-evidence-dark border-evidence/25",
  success: "bg-emerald-50 text-emerald-700 border-emerald-200",
  warning: "bg-amber-50 text-amber-800 border-amber-200",
  danger: "bg-red-50 text-red-700 border-red-200",
  info: "bg-sky-50 text-sky-700 border-sky-200",
};

const DEFAULT_ICONS = {
  primary: Sparkles,
  evidence: Sparkles,
  success: CheckCircle2,
  warning: AlertTriangle,
  danger: AlertCircle,
  info: Info,
};

export default function Badge({
  children,
  tone = "neutral",
  icon: CustomIcon = null,
  showIcon = false,
  className = "",
  title,
}) {
  const Icon = CustomIcon || (showIcon ? DEFAULT_ICONS[tone] : null);

  return (
    <span
      title={title}
      className={cn(
        "inline-flex max-w-full items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        TONE_CLASSES[tone] || TONE_CLASSES.neutral,
        className
      )}
    >
      {Icon ? <Icon className="h-3 w-3 shrink-0" aria-hidden="true" /> : null}
      <span className="truncate">{children}</span>
    </span>
  );
}
