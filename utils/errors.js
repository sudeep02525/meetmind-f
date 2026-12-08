export const ERROR_MESSAGES = {
  VALIDATION_ERROR: "Please check the highlighted fields.",
  UNAUTHENTICATED: "Please sign in again.",
  TOKEN_EXPIRED: "Your session expired. Please sign in again.",
  FORBIDDEN: "You do not have permission to do that.",
  NOT_FOUND: "This item no longer exists, or you do not have access to it.",
  DUPLICATE: "That already exists.",
  INVALID_STATE: "This action is not possible right now.",
  PROJECT_ACCESS_DENIED: "You are not a member of this project.",
  NOT_PROJECT_MEMBER: "Pick someone who is on this project.",
  AUDIO_REQUIRED: "Attach a recording before creating the meeting.",
  AUDIO_TOO_LARGE: "That file is too large. Try a shorter recording.",
  TRANSCRIPTION_FAILED: "We could not transcribe this audio. Try reprocessing.",
  AI_EXTRACTION_FAILED: "We could not analyse this transcript. Try reprocessing.",
  RATE_LIMITED: "Too many attempts. Wait a moment and try again.",
  INTERNAL_ERROR: "Something went wrong on our side. Try again.",
  NETWORK_ERROR: "Cannot reach the server. Is the backend running?",
};

export const messageFor = (error) =>
  ERROR_MESSAGES[error?.code] || error?.message || ERROR_MESSAGES.INTERNAL_ERROR;

export const applyFieldErrors = (error, setError) => {
  if (!error?.details || !Array.isArray(error.details) || typeof setError !== "function") {
    return false;
  }
  let applied = false;
  for (const item of error.details) {
    if (item?.field && item?.message) {
      setError(item.field, { type: "server", message: item.message });
      applied = true;
    }
  }
  return applied;
};
