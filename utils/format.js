// 1. external libraries
import { format, formatDistanceToNow } from "date-fns";

// 7. constants
import { IST_TIMEZONE } from "@/constants/api.constants";

function toIstWallClockDate(input) {
  if (!input) return null;
  const date = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(date.getTime())) return null;
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: IST_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(date);

  const map = {};
  for (const part of parts) {
    if (part.type !== "literal") map[part.type] = part.value;
  }
  const hour = map.hour === "24" ? "00" : map.hour;
  return new Date(
    Number(map.year),
    Number(map.month) - 1,
    Number(map.day),
    Number(hour),
    Number(map.minute),
    Number(map.second)
  );
}

function getIstDayKey(input) {
  const ist = toIstWallClockDate(input);
  if (!ist) return "";
  return format(ist, "yyyy-MM-dd");
}

export function formatDate(input, fallback = "—") {
  const ist = toIstWallClockDate(input);
  if (!ist) return fallback;
  return format(ist, "dd MMM yyyy");
}

export function formatDateInput(input) {
  const ist = toIstWallClockDate(input);
  if (!ist) return "";
  return format(ist, "yyyy-MM-dd");
}

export function formatDateTime(input, fallback = "—") {
  const ist = toIstWallClockDate(input);
  if (!ist) return fallback;
  return format(ist, "dd MMM yyyy, HH:mm");
}

export function formatFeedTime(input, fallback = "—") {
  if (!input) return fallback;
  const date = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(date.getTime())) return fallback;
  const ist = toIstWallClockDate(date);
  const todayKey = getIstDayKey(new Date());
  const itemKey = getIstDayKey(date);
  if (ist && todayKey === itemKey) {
    return `Today ${format(ist, "HH:mm")}`;
  }
  return formatDistanceToNow(date, { addSuffix: true });
}

export function formatRelativeTime(input, fallback = "—") {
  if (!input) return fallback;
  const date = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(date.getTime())) return fallback;
  return formatDistanceToNow(date, { addSuffix: true });
}

export function isTodayIst(input) {
  if (!input) return false;
  return getIstDayKey(input) === getIstDayKey(new Date());
}

export function formatGreetingDate() {
  const ist = toIstWallClockDate(new Date());
  if (!ist) return "";
  return format(ist, "EEEE, dd MMM yyyy");
}

export function getGreetingWord() {
  const ist = toIstWallClockDate(new Date());
  const hour = ist ? ist.getHours() : 9;
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export function formatDuration(seconds) {
  const total = Math.max(0, Math.round(Number(seconds) || 0));
  if (total === 0) return "0m 00s";
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}m ${String(secs).padStart(2, "0")}s`;
}

export function formatClock(ms) {
  const totalSeconds = Math.max(0, Math.floor((Number(ms) || 0) / 1000));
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

export function formatRecordingClock(seconds) {
  const total = Math.max(0, Math.floor(Number(seconds) || 0));
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function formatCount(count, singular, plural) {
  const num = Number(count) || 0;
  const word = num === 1 ? singular : plural || `${singular}s`;
  return `${num} ${word}`;
}

export function formatBytes(bytes) {
  const value = Number(bytes) || 0;
  if (value < 1024) return `${value} B`;
  if (value < 1024 * 1024) return `${(value / 1024).toFixed(1)} KB`;
  return `${(value / (1024 * 1024)).toFixed(1)} MB`;
}

export function speakerLabel(speaker) {
  if (!speaker) return "Speaker";
  const match = /^SPEAKER_(\d+)$/i.exec(speaker);
  if (match) return `Speaker ${Number(match[1]) + 1}`;
  return speaker;
}

export function isTaskOverdue(task) {
  if (!task?.dueDate || task?.status === "done") return false;
  const due = new Date(task.dueDate);
  if (Number.isNaN(due.getTime())) return false;
  return due.getTime() < Date.now();
}

export function formatDueText(dueDate, isDone = false) {
  if (!dueDate) return "No due date";
  const date = new Date(dueDate);
  if (Number.isNaN(date.getTime())) return "No due date";
  if (!isDone && date.getTime() < Date.now()) {
    return `Due ${formatDistanceToNow(date, { addSuffix: true })}`;
  }
  return `Due ${formatDate(date)}`;
}

export function suggestProjectKey(name = "") {
  const cleaned = name
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9\s]/g, "");
  if (!cleaned) return "";
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return words
      .slice(0, 4)
      .map((w) => w[0])
      .join("")
      .slice(0, 6);
  }
  return cleaned.replace(/\s+/g, "").slice(0, 4);
}
