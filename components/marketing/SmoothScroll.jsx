"use client";

// 1. external libraries
import { useEffect } from "react";

function findScrollableParent(node) {
  let current = node;
  while (current && current !== document.body && current !== document.documentElement) {
    const style = window.getComputedStyle(current);
    const overflowY = style.overflowY;
    if ((overflowY === "auto" || overflowY === "scroll") && current.scrollHeight > current.clientHeight) {
      return current;
    }
    current = current.parentElement;
  }
  return null;
}

/**
 * Adds damped inertia wheel scrolling on desktop marketing pages.
 * Respects prefers-reduced-motion, touch devices, inner scroll containers, and native anchor/key navigation.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointer = window.matchMedia("(pointer: coarse)");
    if (reduceMotion.matches || coarsePointer.matches) return undefined;

    let current = window.scrollY;
    let target = window.scrollY;
    let rafId = 0;
    let animating = false;

    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const stopAnimation = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      animating = false;
      current = window.scrollY;
      target = window.scrollY;
    };

    const tick = () => {
      const diff = target - current;
      if (Math.abs(diff) <= 0.5) {
        window.scrollTo({ top: target, behavior: "instant" });
        animating = false;
        rafId = 0;
        current = target;
        return;
      }
      current += diff * 0.085;
      window.scrollTo({ top: current, behavior: "instant" });
      rafId = requestAnimationFrame(tick);
    };

    const onWheel = (event) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
        return;
      }
      if (reduceMotion.matches) return;
      if (findScrollableParent(event.target)) return;

      // Normalize delta across pixel / line / page modes and soften high-jump mouse wheel steps
      const scale = event.deltaMode === 1 ? 28 : event.deltaMode === 2 ? window.innerHeight * 0.8 : 0.82;
      const delta = event.deltaY * scale;
      if (!delta) return;

      event.preventDefault();
      if (!animating) {
        current = window.scrollY;
        target = window.scrollY;
      }
      target = Math.min(maxScroll(), Math.max(0, target + delta));
      if (!animating) {
        animating = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onKeyDown = (event) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) {
        stopAnimation();
      }
    };

    const onClick = (event) => {
      const trigger = event.target.closest?.('a[href^="#"], [data-scroll-target]');
      if (trigger) stopAnimation();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown, { passive: true });
    window.addEventListener("touchstart", stopAnimation, { passive: true });
    window.addEventListener("pointerdown", stopAnimation, { passive: true });
    window.addEventListener("click", onClick, true);

    return () => {
      stopAnimation();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("touchstart", stopAnimation);
      window.removeEventListener("pointerdown", stopAnimation);
      window.removeEventListener("click", onClick, true);
    };
  }, []);

  return null;
}
