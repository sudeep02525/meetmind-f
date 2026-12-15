"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import useReducedMotion from "./useReducedMotion";
import { MOTION } from "@/lib/tokens";

export default function useStaggerList({
  selector = "[data-stagger-item]",
  stagger = MOTION.staggerStep,
  duration = MOTION.pageEnterDuration,
  y = MOTION.pageEnterOffsetY,
  enabled = true,
  count = 0,
} = {}) {
  const containerRef = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container || !enabled) return;

      const items = container.querySelectorAll(selector);
      if (!items.length) return;

      if (reduced) {
        gsap.set(items, { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        items,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          stagger: Math.min(stagger, MOTION.staggerStep),
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    },
    { scope: containerRef, dependencies: [enabled, reduced, count, selector, stagger, duration, y] }
  );

  return containerRef;
}
