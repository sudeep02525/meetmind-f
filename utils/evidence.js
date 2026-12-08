// 4. store
import usePlayerStore from "@/store/playerStore";

export const focusEvidence = (segId, { setTab } = {}) => {
  if (!segId) return;
  setTab?.("transcript");

  const tryHighlight = () => {
    const el = document.getElementById(`seg-${segId}`);
    if (!el) return false;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.add("ring-2", "ring-evidence", "bg-teal-50");
    setTimeout(() => el.classList.remove("ring-2", "ring-evidence", "bg-teal-50"), 2200);
    const startMs = Number(el.dataset.startMs);
    if (!Number.isNaN(startMs)) {
      usePlayerStore.getState().seek(startMs);
    }
    return true;
  };

  let attempts = 0;
  const maxAttempts = 6;
  const poll = () => {
    if (tryHighlight()) return;
    attempts += 1;
    if (attempts < maxAttempts) {
      setTimeout(poll, 100);
    }
  };

  requestAnimationFrame(poll);
};
