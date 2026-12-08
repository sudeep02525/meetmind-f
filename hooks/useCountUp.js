"use client";

// 1. external libraries
import { useEffect, useRef, useState } from "react";

export default function useCountUp(to, { duration = 900, start = true } = {}) {
  const target = Number(to) || 0;
  const [value, setValue] = useState(target);
  const animatedRef = useRef(false);

  useEffect(() => {
    if (!start || target <= 0) {
      setValue(target);
      return undefined;
    }

    if (animatedRef.current) {
      setValue(target);
      return undefined;
    }

    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      animatedRef.current = true;
      setValue(target);
      return undefined;
    }

    animatedRef.current = true;
    const t0 = performance.now();
    let raf = 0;

    const tick = (now) => {
      const p = Math.min(1, (now - t0) / duration);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start]);

  return value;
}
