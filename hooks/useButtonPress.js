"use client";

import { useCallback, useRef } from "react";
import gsap from "gsap";

import useReducedMotion from "./useReducedMotion";
import { MOTION } from "@/lib/tokens";

export default function useButtonPress({ disabled = false } = {}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const onPointerDown = useCallback(() => {
    if (disabled || reduced || !ref.current) return;
    gsap.to(ref.current, {
      scale: MOTION.pressScale,
      duration: 0.1,
      ease: "power2.out",
      overwrite: "auto",
    });
  }, [disabled, reduced]);

  const onPointerRelease = useCallback(() => {
    if (reduced || !ref.current) return;
    gsap.to(ref.current, {
      scale: 1,
      duration: 0.16,
      ease: "power2.out",
      overwrite: "auto",
    });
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
