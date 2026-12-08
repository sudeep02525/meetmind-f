"use client";

// 1. external libraries
import { useEffect, useState } from "react";
import { Mic } from "lucide-react";

const STAGES = ["Listening", "Transcribing", "Finding decisions", "Draft ready"];

const BAR_CLASSES = [
  "h-[10px] [animation-delay:0ms]",
  "h-[16px] [animation-delay:90ms]",
  "h-[8px] [animation-delay:180ms]",
  "h-[20px] [animation-delay:270ms]",
  "h-[12px] [animation-delay:360ms]",
  "h-[18px] [animation-delay:450ms]",
  "h-[7px] [animation-delay:540ms]",
  "h-[14px] [animation-delay:630ms]",
  "h-[9px] [animation-delay:720ms]",
  "h-[17px] [animation-delay:810ms]",
];

export default function HeroStatusChip() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % STAGES.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="inline-flex items-center gap-2.5 rounded-full bg-brand px-4 py-2 text-white shadow-pill">
      <Mic className="h-3.5 w-3.5" />
      <span className="text-[13px] font-medium">{STAGES[index]}…</span>
      <span className="flex h-4 items-center gap-[3px]" aria-hidden="true">
        {BAR_CLASSES.map((barClass, i) => (
          <span key={i} className={`wave-bar ${barClass}`} />
        ))}
      </span>
    </div>
  );
}
