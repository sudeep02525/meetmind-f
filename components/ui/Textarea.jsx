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
        <label htmlFor={fieldId} className="block text-sm font-medium text-slate-900">
          {label}
          {required ? <span className="ml-0.5 text-danger">*</span> : null}
        </label>
      ) : null}
      <textarea
        id={fieldId}
        ref={ref}
        rows={rows}
        className={cn(
          "w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
          "disabled:bg-slate-100 disabled:text-slate-500 disabled:cursor-not-allowed",
          error ? "border-danger" : "border-slate-200 focus:border-primary",
          className
        )}
        {...props}
      />
      {error ? (
        <p className="text-xs text-danger">{error}</p>
      ) : hint ? (
        <p className="text-xs text-slate-500">{hint}</p>
      ) : null}
    </div>
  );
});

export default Textarea;
