/**
 * Shared 3D perspective tilt + cursor sheen pointer handlers for marketing cards.
 * Automatically no-ops when reduced-motion or coarse touch pointers are active.
 */

export function apply3DTilt(event, maxDeg = 5) {
  if (
    typeof window !== "undefined" &&
    (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(pointer: coarse)").matches)
  ) {
    return;
  }
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  const rx = ((rect.height / 2 - y) / rect.height) * maxDeg;
  const ry = ((x - rect.width / 2) / rect.width) * maxDeg;
  el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
  el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
  el.style.setProperty("--card-mx", `${x.toFixed(0)}px`);
  el.style.setProperty("--card-my", `${y.toFixed(0)}px`);
}

export function reset3DTilt(event) {
  const el = event.currentTarget;
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
}
