"use client";

// 1. external libraries
import { CheckCircle2, Save } from "lucide-react";

// 2. components
import Button from "@/components/ui/Button";

// 6. utils
import { formatRelativeTime } from "@/utils/format";

export default function ReviewToolbar({
  dirty = false,
  saving = false,
  lastSavedAt = null,
  disabled = false,
  onSaveDraft,
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {saving ? (
        <span className="text-xs text-muted">Saving draft...</span>
      ) : dirty ? (
        <span className="text-xs font-medium text-warning">Unsaved changes</span>
      ) : lastSavedAt ? (
        <span className="inline-flex items-center gap-1 text-xs text-success">
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>Saved {formatRelativeTime(lastSavedAt)}</span>
        </span>
      ) : null}

      <Button
        variant="secondary"
        size="sm"
        icon={Save}
        loading={saving}
        loadingText="Saving..."
        disabled={disabled || (!dirty && !saving)}
        onClick={onSaveDraft}
      >
        Save draft
      </Button>
    </div>
  );
}
