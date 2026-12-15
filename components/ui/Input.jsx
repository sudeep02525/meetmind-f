"use client";

// 1. external libraries
import { forwardRef, useId } from "react";

// 6. utils
import { cn } from "@/utils/cn";

const Input = forwardRef(function Input(
  {
    label,
    error,
    hint,
    required = false,
    id,
    className = "",
    rightElement = null,
    ...inputProps
  },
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
      <div className="relative">
        <input
          id={fieldId}
          ref={ref}
          className={cn(
            "min-h-[44px] sm:min-h-0 sm:h-10 w-full rounded-xl border bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition-colors",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
            "disabled:bg-slate-100 disabled:text-slate-500 disabled:cursor-not-allowed",
            error ? "border-danger" : "border-slate-200 focus:border-primary",
            rightElement ? "pr-11" : "",
            className
          )}
          {...inputProps}
        />
        {rightElement ? (
          <div className="absolute inset-y-0 right-0 flex items-center pr-2.5">
            {rightElement}
          </div>
        ) : null}
      </div>
      {error ? (
        <p className="text-xs text-danger">{error}</p>
      ) : hint ? (
        <p className="text-xs text-slate-500">{hint}</p>
      ) : null}
    </div>
  );
});

export default Input;
