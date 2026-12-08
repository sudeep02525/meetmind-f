"use client";

// 1. external libraries
import { AlertCircle, CheckCircle2, X } from "lucide-react";

// 4. store
import useUiStore from "@/store/uiStore";

// 6. utils
import { cn } from "@/utils/cn";

export default function Toaster() {
  const { toasts, removeToast } = useUiStore();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 w-full max-w-sm px-4 sm:px-0 pointer-events-none"
      aria-live="polite"
    >
      {toasts.map((item) => {
        const isError = item.type === "error";
        return (
          <div
            key={item.id}
            className={cn(
              "pointer-events-auto flex items-start gap-2.5 rounded-control border bg-surface px-4 py-3 shadow-lg text-sm animate-fadeIn",
              isError ? "border-red-200 text-ink" : "border-emerald-200 text-ink"
            )}
          >
            {isError ? (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
            ) : (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
            )}
            <p className="flex-1 text-sm text-ink">{item.message}</p>
            <button
              type="button"
              onClick={() => removeToast(item.id)}
              aria-label="Dismiss notification"
              className="text-muted hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
