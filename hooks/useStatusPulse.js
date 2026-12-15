"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import useReducedMotion from "./useReducedMotion";
import { MOTION } from "@/lib/tokens";

export default function useStatusPulse(active = true) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return undefined;

      if (!active || reduced) {
        gsap.set(el, { opacity: 1, scale: 1 });
        return undefined;
      }

      const tween = gsap.fromTo(
        el,
        { opacity: 0.45, scale: 0.85 },
        {
          opacity: 1,
          scale: 1.25,
          duration: MOTION.pulseDuration,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        }
      );

      const handleVisibility = () => {
        if (document.hidden) tween.pause();
        else tween.resume();
      };

      document.addEventListener("visibilitychange", handleVisibility);
      return () => {
        document.removeEventListener("visibilitychange", handleVisibility);
        tween.kill();
      };
    },
    { scope: ref, dependencies: [active, reduced] }
  );

  return ref;
}
