export const TASK_STATUS = {
  TODO: "todo",
  IN_PROGRESS: "in_progress",
  BLOCKED: "blocked",
  DONE: "done",
};

export const TASK_COLUMNS = [
  { key: "todo", label: "To do", barClass: "bg-slate-400" },
  { key: "in_progress", label: "In progress", barClass: "bg-info" },
  { key: "blocked", label: "Blocked", barClass: "bg-warning" },
  { key: "done", label: "Done", barClass: "bg-success" },
];

export const TASK_STATUS_META = {
  todo: { label: "To do", tone: "muted" },
  in_progress: { label: "In progress", tone: "info" },
  blocked: { label: "Blocked", tone: "warning" },
  done: { label: "Done", tone: "success" },
};

export const TASK_PRIORITY = {
  LOW: "low",
  MEDIUM: "medium",
  HIGH: "high",
};

export const TASK_PRIORITY_META = {
  low: { label: "Low", dotClass: "bg-slate-400", textClass: "text-muted" },
  medium: { label: "Medium", dotClass: "bg-warning", textClass: "text-warning" },
  high: { label: "High", dotClass: "bg-danger", textClass: "text-danger" },
};
