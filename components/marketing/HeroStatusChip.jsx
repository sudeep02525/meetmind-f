"use client";

// 1. external libraries
import { useEffect, useState } from "react";

const STATES = ["Listening…", "Transcribing…", "Draft ready"];

export default function HeroStatusChip() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % STATES.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  const label = STATES[index];
  const isReady = label === "Draft ready";

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-marketing-paper backdrop-blur-[2px]">
      <span
        className={`h-2 w-2 rounded-full ${
          isReady ? "bg-marketing-accent" : "bg-marketing-brand animate-pulse"
        }`}
      />
      <span key={label} className="animate-fadeIn tabular-nums">
        {label}
      </span>
    </div>
  );
}
