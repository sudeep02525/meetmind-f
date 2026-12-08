"use client";

// 7. constants
import { TASK_COLUMNS } from "@/constants/task.constants";

export default function TaskStatusSelect({
  value,
  onChange,
  disabled = false,
  size = "sm",
  ariaLabel = "Task status",
}) {
  return (
    <select
      aria-label={ariaLabel}
      value={value}
      disabled={disabled}
      onChange={(e) => onChange?.(e.target.value)}
      onClick={(e) => e.stopPropagation()}
      className={`rounded-control border border-line bg-surface font-medium text-ink focus:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-muted ${
        size === "sm" ? "px-2 py-1 text-xs" : "px-3 py-2 text-sm"
      }`}
    >
      {TASK_COLUMNS.map((col) => (
        <option key={col.key} value={col.key}>
          {col.label}
        </option>
      ))}
    </select>
  );
}
