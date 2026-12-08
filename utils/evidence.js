// 4. store
import usePlayerStore from "@/store/playerStore";

export const focusEvidence = (segId, { setTab } = {}) => {
  if (!segId) return;
  setTab?.("transcript");
  const highlight = () => {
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

  requestAnimationFrame(() => {
    if (!highlight()) {
      setTimeout(highlight, 120);
    }
  });
};
