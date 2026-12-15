"use client";

// 1. external libraries
import { AlertTriangle, RefreshCw } from "lucide-react";

// 2. components
import Button from "./Button";

export default function ErrorState({
  message = "Something went wrong loading this view.",
  onRetry,
  className = "",
}) {
  return (
    <div
      className={`rounded-card border border-red-200 bg-red-50/70 px-6 py-8 text-center ${className}`}
    >
      <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-red-100 text-danger">
        <AlertTriangle className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="text-sm font-semibold text-slate-900">Could not load data</h3>
      <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">{message}</p>
      {onRetry ? (
        <div className="mt-4 flex justify-center">
          <Button variant="secondary" size="sm" icon={RefreshCw} onClick={onRetry}>
            Try again
          </Button>
        </div>
      ) : null}
    </div>
  );
}
