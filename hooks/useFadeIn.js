"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import useReducedMotion from "./useReducedMotion";
import { MOTION } from "@/lib/tokens";

export default function useFadeIn({
  y = MOTION.pageEnterOffsetY,
  duration = MOTION.pageEnterDuration,
  delay = 0,
  enabled = true,
  triggerKey = null,
} = {}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || !enabled) return;

      if (reduced) {
        gsap.set(el, { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        el,
        { opacity: 0, y },
        { opacity: 1, y: 0, duration, delay, ease: "power2.out", clearProps: "transform" }
      );
    },
    { scope: ref, dependencies: [enabled, reduced, y, duration, delay, triggerKey] }
  );

  return ref;
}
