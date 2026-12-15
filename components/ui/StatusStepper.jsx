"use client";

// 1. external libraries
import { AlertTriangle, CheckCircle2, Circle, Loader2, RefreshCw } from "lucide-react";

// 2. components
import Button from "./Button";
import Card from "./Card";

// 3. hooks
import useStatusPulse from "@/hooks/useStatusPulse";

// 6. utils / lib
import { MEETING_STEPPER_STEPS } from "@/lib/tokens";
import { cn } from "@/utils/cn";

function scaleForProgress(status, progress) {
  if (status === "draft_ready" || status === "in_review" || status === "approved") {
    return 1;
  }
  const numeric = Number(progress);
  if (!Number.isNaN(numeric) && numeric > 0) {
    return Math.min(1, Math.max(0.08, numeric / 100));
  }
  if (status === "analyzing") return 0.72;
  if (status === "transcribing") return 0.42;
  return 0.16;
}

export default function StatusStepper({
  status = "uploaded",
  stageMessage = "",
  progress = 0,
  failureReason = "",
  onReprocess,
  reprocessing = false,
  canReprocess = false,
}) {
  const isProcessing = status === "uploaded" || status === "transcribing" || status === "analyzing";
  const pulseRef = useStatusPulse(isProcessing);

  if (status === "failed") {
    return (
      <Card className="border-red-200 bg-red-50/70">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="shrink-0 rounded-full bg-red-100 p-2 text-danger">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-slate-900">
                Meeting processing failed
              </h3>
              <p className="text-sm text-slate-600">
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

  const normalizedStatus =
    status === "in_review" || status === "approved" ? "draft_ready" : status;
  const foundIdx = MEETING_STEPPER_STEPS.findIndex((s) => s.key === normalizedStatus);
  const activeIndex = foundIdx === -1 ? 0 : foundIdx;
  const isReady = normalizedStatus === "draft_ready";
  const scaleX = scaleForProgress(status, progress);
  const displayMessage = stageMessage || "Processing your meeting...";

  return (
    <Card className="space-y-4">
      <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full w-full origin-left rounded-full bg-primary transition-transform duration-250 ease-enter"
          style={{ transform: `scaleX(${scaleX})` }}
        />
      </div>

      <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {MEETING_STEPPER_STEPS.map((step, idx) => {
          const isDone = idx < activeIndex || (isReady && idx === activeIndex);
          const state = isDone ? "done" : idx === activeIndex ? "active" : "todo";

          return (
            <li
              key={step.key}
              className={cn(
                "flex items-center gap-2 rounded-xl border px-3 py-2",
                state === "active"
                  ? "border-primary/30 bg-primary-soft/70"
                  : state === "done"
                  ? "border-emerald-200 bg-emerald-50/60"
                  : "border-slate-200 bg-slate-50/70"
              )}
            >
              {state === "done" ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
              ) : state === "active" ? (
                <span className="relative flex h-4 w-4 shrink-0 items-center justify-center">
                  <Loader2 className="h-4 w-4 animate-spin text-primary" aria-hidden="true" />
                  <span
                    ref={pulseRef}
                    className="absolute h-1.5 w-1.5 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                </span>
              ) : (
                <Circle className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
              )}
              <span
                className={cn(
                  "text-xs font-medium",
                  state === "todo" ? "text-slate-500" : "text-slate-900"
                )}
              >
                {step.label}
              </span>
            </li>
          );
        })}
      </ol>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <p key={displayMessage} className="animate-fadeIn font-medium text-slate-700">
          {displayMessage}
        </p>
        <p className="text-slate-500">
          You can leave this page, we&apos;ll keep working.
        </p>
      </div>
    </Card>
  );
}
