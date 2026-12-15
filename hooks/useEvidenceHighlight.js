"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import useReducedMotion from "./useReducedMotion";
import { MOTION } from "@/lib/tokens";

export default function useEvidenceHighlight(active) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || !active) return;

      if (reduced) {
        gsap.set(el, { opacity: 1, scale: 1 });
        return;
      }

      gsap.fromTo(
        el,
        { opacity: 0.92, scale: 0.99 },
        {
          opacity: 1,
          scale: 1,
          duration: MOTION.evidenceFadeDuration,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    },
    { scope: ref, dependencies: [active, reduced] }
  );

  return ref;
}
