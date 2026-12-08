"use client";

// 1. external libraries
import { AlertTriangle, CheckCircle2, Loader2, RefreshCw } from "lucide-react";

// 2. components
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

// 7. constants
import { PROCESSING_STEPS } from "@/constants/meeting.constants";

function stepIndexForStatus(status) {
  if (status === "uploaded" || status === "draft") return 0;
  if (status === "transcribing") return 1;
  if (status === "analyzing") return 2;
  return 3;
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

  const activeIdx = stepIndexForStatus(status);

  return (
    <Card className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-base font-semibold text-ink">
            {stageMessage || "Processing your meeting..."}
          </h3>
          <p className="mt-1 text-xs text-muted">
            You can leave this page, we&apos;ll keep working.
          </p>
        </div>
        <span className="font-mono text-sm font-semibold text-primary tabular-nums">
          {Math.min(100, Math.max(0, Number(progress) || 0))}%
        </span>
      </div>

      <progress
        value={Math.min(100, Math.max(0, Number(progress) || 0))}
        max={100}
        className="h-2 w-full overflow-hidden rounded-full accent-primary"
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
        {PROCESSING_STEPS.map((step, idx) => {
          const done = idx < activeIdx;
          const active = idx === activeIdx;
          return (
            <div
              key={step.key}
              className={`flex items-center gap-2.5 rounded-control border px-3 py-2.5 text-xs font-medium ${
                done
                  ? "border-emerald-200 bg-emerald-50/60 text-success"
                  : active
                  ? "border-indigo-200 bg-primary-soft/60 text-primary-dark"
                  : "border-line bg-slate-50/50 text-muted"
              }`}
            >
              {done ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
              ) : active ? (
                <Loader2 className="h-4 w-4 shrink-0 animate-spin text-primary" />
              ) : (
                <span className="h-2 w-2 rounded-full bg-slate-300 shrink-0 ml-1 mr-1" />
              )}
              <span>{step.label}</span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
