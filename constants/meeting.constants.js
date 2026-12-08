export const MEETING_STATUS = {
  DRAFT: "draft",
  UPLOADED: "uploaded",
  TRANSCRIBING: "transcribing",
  ANALYZING: "analyzing",
  DRAFT_READY: "draft_ready",
  IN_REVIEW: "in_review",
  APPROVED: "approved",
  FAILED: "failed",
};

export const MEETING_TERMINAL_STATUSES = [
  MEETING_STATUS.DRAFT_READY,
  MEETING_STATUS.IN_REVIEW,
  MEETING_STATUS.APPROVED,
  MEETING_STATUS.FAILED,
];

export const MEETING_PROCESSING_STATUSES = [
  MEETING_STATUS.UPLOADED,
  MEETING_STATUS.TRANSCRIBING,
  MEETING_STATUS.ANALYZING,
];

export const MEETING_STATUS_META = {
  draft: { label: "Draft", tone: "muted" },
  uploaded: { label: "Queued", tone: "info" },
  transcribing: { label: "Transcribing", tone: "info" },
  analyzing: { label: "Analysing", tone: "info" },
  draft_ready: { label: "Needs review", tone: "warning" },
  in_review: { label: "In review", tone: "warning" },
  approved: { label: "Approved", tone: "success" },
  failed: { label: "Failed", tone: "danger" },
};

export const DECISION_STATUS = {
  DRAFT: "draft",
  CONFIRMED: "confirmed",
  REJECTED: "rejected",
};

export const ACTION_ITEM_STATUS = {
  DRAFT: "draft",
  APPROVED: "approved",
  REJECTED: "rejected",
};

export const LANGUAGE_HINTS = [
  { value: "", label: "Auto-detect (Hinglish / Marathi / English)" },
  { value: "hi-IN", label: "Hindi / Hinglish (hi-IN)" },
  { value: "mr-IN", label: "Marathi (mr-IN)" },
  { value: "en-IN", label: "Indian English (en-IN)" },
];

export const PROCESSING_STEPS = [
  { key: "uploaded", label: "Audio uploaded" },
  { key: "transcribing", label: "Transcribing speech" },
  { key: "analyzing", label: "Extracting decisions & tasks" },
  { key: "draft_ready", label: "Draft ready for review" },
];
