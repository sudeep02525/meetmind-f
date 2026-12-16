"use client";

// 1. external libraries
import { Loader2 } from "lucide-react";

// 3. hooks
import useButtonPress from "@/hooks/useButtonPress";

// 6. utils
import { cn } from "@/utils/cn";

const VARIANT_CLASSES = {
  primary:
    "bg-[#0F243D] text-white hover:bg-[#193556] border border-transparent shadow-sm focus-visible:ring-sky-500/40",
  brand:
    "bg-[#0F243D] text-white hover:bg-[#193556] border border-transparent shadow-sm focus-visible:ring-sky-500/40",
  coral:
    "bg-[#E85D2F] text-white hover:bg-[#D54E21] border border-transparent shadow-md focus-visible:ring-[#E85D2F]/50",
  evidence:
    "bg-evidence text-white hover:bg-evidence-dark border border-transparent shadow-sm",
  secondary:
    "bg-white text-slate-900 border border-slate-200 hover:bg-slate-50 shadow-sm",
  ghost:
    "bg-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-transparent",
  danger:
    "bg-transparent text-danger hover:bg-red-50 border border-transparent",
  dangerSolid:
    "bg-danger text-white hover:bg-danger-dark border border-transparent shadow-sm",
};

const SIZE_CLASSES = {
  sm: "min-h-[44px] sm:min-h-0 sm:h-8 px-3.5 text-xs gap-1.5",
  md: "min-h-[44px] sm:min-h-0 sm:h-10 px-4 text-sm gap-2",
  lg: "min-h-[44px] px-5 text-sm gap-2",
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
  onPointerDown,
  onPointerUp,
  onPointerLeave,
  onPointerCancel,
  ...rest
}) {
  const isDisabled = disabled || loading;
  const { ref, motionHandlers } = useButtonPress({ disabled: isDisabled });

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      onPointerDown={(e) => {
        motionHandlers.onPointerDown();
        onPointerDown?.(e);
      }}
      onPointerUp={(e) => {
        motionHandlers.onPointerUp();
        onPointerUp?.(e);
      }}
      onPointerLeave={(e) => {
        motionHandlers.onPointerLeave();
        onPointerLeave?.(e);
      }}
      onPointerCancel={(e) => {
        motionHandlers.onPointerCancel();
        onPointerCancel?.(e);
      }}
      className={cn(
        "inline-flex items-center justify-center rounded-xl font-medium transition-colors duration-120",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-60",
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
        SIZE_CLASSES[size] || SIZE_CLASSES.md,
        fullWidth ? "w-full" : "",
        className
      )}
      {...rest}
    >
      {loading ? (
        <>
          <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
          <span>{loadingText}</span>
        </>
      ) : (
        <>
          {Icon ? <Icon className="h-4 w-4 shrink-0" aria-hidden="true" /> : null}
          {children}
        </>
      )}
    </button>
  );
}
