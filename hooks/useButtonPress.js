"use client";

import { useCallback, useRef } from "react";

import useReducedMotion from "./useReducedMotion";
import { MOTION } from "@/lib/tokens";

export default function useButtonPress({ disabled = false } = {}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const onPointerDown = useCallback(() => {
    if (disabled || reduced || !ref.current) return;
    ref.current.style.transition = "transform 100ms cubic-bezier(0.22, 1, 0.36, 1)";
    ref.current.style.transform = `scale(${MOTION.pressScale})`;
  }, [disabled, reduced]);

  const onPointerRelease = useCallback(() => {
    if (reduced || !ref.current) return;
    ref.current.style.transition = "transform 160ms cubic-bezier(0.22, 1, 0.36, 1)";
    ref.current.style.transform = "scale(1)";
  }, [reduced]);

  return {
    ref,
    motionHandlers: {
      onPointerDown,
      onPointerUp: onPointerRelease,
      onPointerLeave: onPointerRelease,
      onPointerCancel: onPointerRelease,
    },
  };
}
