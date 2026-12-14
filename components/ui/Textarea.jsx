"use client";

// 1. external libraries
import { forwardRef, useId } from "react";

// 6. utils
import { cn } from "@/utils/cn";

const Textarea = forwardRef(function Textarea(
  { label, error, hint, required = false, id, rows = 3, className = "", ...props },
  ref
) {
  const autoId = useId();
  const fieldId = id || autoId;

  return (
    <div className="space-y-1.5">
      {label ? (
        <label htmlFor={fieldId} className="block text-sm font-medium text-ink">
          {label}
          {required ? <span className="ml-0.5 text-danger">*</span> : null}
        </label>
      ) : null}
      <textarea
        id={fieldId}
        ref={ref}
        rows={rows}
        className={cn(
          "w-full rounded-xl border bg-white/95 px-3.5 py-2 text-sm text-ink placeholder:text-muted/70 transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
          "disabled:bg-cream/60 disabled:text-muted disabled:cursor-not-allowed",
          error ? "border-danger" : "border-slateink/15 focus:border-brand",
          className
        )}
        {...props}
      />
      {error ? (
        <p className="text-xs text-danger">{error}</p>
      ) : hint ? (
        <p className="text-xs text-muted">{hint}</p>
      ) : null}
    </div>
  );
});

export default Textarea;
