"use client";

// 1. external libraries
import { Loader2 } from "lucide-react";

// 6. utils
import { cn } from "@/utils/cn";

const VARIANT_CLASSES = {
  primary:
    "bg-primary text-white hover:bg-primary-dark border border-transparent shadow-sm",
  brand:
    "rounded-full bg-brand text-white hover:bg-brand-dark border border-transparent shadow-pill focus-visible:ring-brand/40",
  secondary:
    "bg-surface text-ink border border-line hover:bg-slate-50",
  ghost:
    "bg-transparent text-muted hover:text-ink hover:bg-slate-100 border border-transparent",
  danger:
    "bg-transparent text-danger hover:bg-red-50 border border-transparent",
  dangerSolid:
    "bg-danger text-white hover:bg-red-700 border border-transparent shadow-sm",
};

const SIZE_CLASSES = {
  sm: "h-8 px-3 text-xs gap-1.5",
  md: "h-10 px-4 text-sm gap-2",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  loadingText = "Saving...",
  icon: Icon,
  fullWidth = false,
  disabled = false,
  type = "button",
  className = "",
  ...rest
}) {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      className={cn(
        "inline-flex items-center justify-center rounded-control font-medium transition-all duration-120 active:scale-[0.98]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
        "disabled:cursor-not-allowed disabled:opacity-60 disabled:active:scale-100",
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
        SIZE_CLASSES[size] || SIZE_CLASSES.md,
        fullWidth ? "w-full" : "",
        className
      )}
      {...rest}
    >
      {loading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin shrink-0" />
          <span>{loadingText}</span>
        </>
      ) : (
        <>
          {Icon ? <Icon className="h-4 w-4 shrink-0" /> : null}
          {children}
        </>
      )}
    </button>
  );
}
