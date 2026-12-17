export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";
export const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || "MeetMind";
export const MAX_UPLOAD_MB = Number(process.env.NEXT_PUBLIC_MAX_UPLOAD_MB || 100);
export const POLL_INTERVAL_MS = Number(process.env.NEXT_PUBLIC_POLL_INTERVAL_MS || 3000);
export const NOTIFICATION_POLL_MS = 30 * 1000;
export const IST_TIMEZONE = "Asia/Kolkata";
