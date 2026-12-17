// 7. constants
import { API_URL, MAX_UPLOAD_MB } from "@/constants/api.constants";

export const ACCEPTED_AUDIO_ACCEPT =
  "audio/*,video/mp4,.webm,.wav,.mp3,.m4a,.ogg,.flac";

const ALLOWED_EXTENSIONS = new Set([
  "webm",
  "wav",
  "mp3",
  "m4a",
  "ogg",
  "flac",
  "mp4",
  "aac",
  "mpeg",
  "opus",
]);

export function validateAudioFile(file) {
  if (!file) return "Attach a recording before creating the meeting.";
  if (file.size < 512) {
    return "This file is too small or empty to be a valid audio recording.";
  }
  const maxBytes = MAX_UPLOAD_MB * 1024 * 1024;
  if (file.size > maxBytes) {
    return `File exceeds the ${MAX_UPLOAD_MB} MB limit. Try a shorter recording.`;
  }
  const ext = file.name?.split(".").pop()?.toLowerCase() || "";
  const isAudioMime = file.type?.startsWith("audio/") || file.type === "video/mp4";
  if (!isAudioMime && !ALLOWED_EXTENSIONS.has(ext)) {
    return "Unsupported file format. Use webm, wav, mp3, m4a, ogg, flac, or mp4.";
  }
  return "";
}

export async function probeAudioFile(file) {
  const basicError = validateAudioFile(file);
  if (basicError) return basicError;
  if (typeof file.slice !== "function") return "";

  try {
    const headText = await file.slice(0, 64).text();
    const trimmed = headText.trimStart().toLowerCase();
    if (
      trimmed.startsWith("<!doctype") ||
      trimmed.startsWith("<html") ||
      trimmed.startsWith("<?xml") ||
      trimmed.startsWith("{")
    ) {
      return "This file is not valid audio (it looks like a webpage or text download rather than an audio recording).";
    }
  } catch {
    // Allow upload if File.slice().text() is unavailable
  }
  return "";
}

export function getMeetingAudioUrl(meetingId) {
  if (!meetingId) return "";
  const base = API_URL.replace(/\/+$/, "");
  return `${base}/meetings/${meetingId}/audio`;
}

const SPEAKER_COLORS = [
  "text-sky-700",
  "text-evidence",
  "text-[#0F243D]",
  "text-info",
  "text-success",
];

export function speakerColorClass(speaker = "") {
  let hash = 0;
  for (let i = 0; i < speaker.length; i += 1) {
    hash = (hash * 31 + speaker.charCodeAt(i)) >>> 0;
  }
  return SPEAKER_COLORS[hash % SPEAKER_COLORS.length];
}
