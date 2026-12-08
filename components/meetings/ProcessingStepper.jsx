"use client";

// 1. external libraries
import { AlertTriangle, Check, RefreshCw } from "lucide-react";

// 2. components
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

const STEPS = [
  { key: "uploaded", label: "Uploaded" },
  { key: "transcribing", label: "Transcribing" },
  { key: "analyzing", label: "Understanding" },
  { key: "draft_ready", label: "Ready for review" },
];

function widthClassForProgress(progress) {
  const p = Number(progress) || 0;
  if (p >= 95) return "w-full";
  if (p >= 80) return "w-4/5";
  if (p >= 60) return "w-2/3";
  if (p >= 45) return "w-1/2";
  if (p >= 25) return "w-1/3";
  if (p >= 10) return "w-1/6";
  return "w-[6%]";
}

export default function ProcessingStepper({
  status,
  stageMessage,
  progress = 0,
  failureReason = "",
  onReprocess,
  reprocessing = false,
  canReprocess = false,
}) {
  if (status === "failed") {
    return (
      <Card className="border-red-200 bg-red-50/60">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="rounded-full bg-red-100 p-2 text-danger shrink-0">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-ink">
                Meeting processing failed
              </h3>
              <p className="text-sm text-muted">
                {failureReason ||
                  "We could not complete transcription or extraction for this recording."}
              </p>
            </div>
          </div>

          {canReprocess ? (
            <Button
              variant="secondary"
              icon={RefreshCw}
              loading={reprocessing}
              loadingText="Retrying..."
              onClick={onReprocess}
            >
              Try again
            </Button>
          ) : null}
        </div>
      </Card>
    );
  }

  const foundIdx = STEPS.findIndex((s) => s.key === status);
  const activeIndex = foundIdx === -1 ? 0 : foundIdx;
  const isReady = status === "draft_ready";
  const displayMessage = stageMessage || "Processing your meeting...";

  return (
    <div className="rounded-card border border-line bg-surface p-6 shadow-card">
      <div className="relative mb-6 h-px w-full bg-line overflow-hidden">
        <div
          className={`absolute inset-y-0 left-0 bg-primary transition-[width] duration-700 ease-enter ${widthClassForProgress(
            progress
          )}`}
        />
      </div>

      <ol className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {STEPS.map((step, i) => {
          const isStepDone = i < activeIndex || (isReady && i === activeIndex);
          const state = isStepDone ? "done" : i === activeIndex ? "active" : "todo";
          return (
            <li key={step.key} className="flex items-start gap-2">
              {state === "done" && isReady && i === activeIndex ? (
                <Check className="mt-0.5 h-3.5 w-3.5 text-success shrink-0" />
              ) : (
                <span
                  className={
                    state === "active"
                      ? "mt-1 h-2 w-2 animate-pulse rounded-full bg-primary shrink-0"
                      : state === "done"
                      ? "mt-1 h-2 w-2 rounded-full bg-success shrink-0"
                      : "mt-1 h-2 w-2 rounded-full bg-line shrink-0"
                  }
                />
              )}
              <span
                className={
                  state === "todo"
                    ? "text-xs text-muted"
                    : "text-xs font-medium text-ink"
                }
              >
                {step.label}
              </span>
            </li>
          );
        })}
      </ol>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p key={displayMessage} className="animate-fadeIn text-sm text-muted">
          {displayMessage}
        </p>
        <p className="text-xs text-muted">
          You can leave this page, we&apos;ll keep working.
        </p>
      </div>
    </div>
  );
}
