"use client";

// 1. external libraries
import { useEffect, useRef, useState } from "react";
import { Mic } from "lucide-react";

// 3. hooks
import useReducedMotion from "@/hooks/useReducedMotion";

const STAGES = [
  "Listening · Hindi, Marathi & English",
  "Diarizing Speakers",
  "Linking Evidence Timestamps",
  "Draft Minutes Ready",
];

function FlowingAudioWave({ reduced }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const w = 48;
    const h = 18;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let raf = 0;
    const start = performance.now();

    const drawWave = (timeSec) => {
      ctx.clearRect(0, 0, w, h);
      const midY = h / 2;

      const strands = [
        {
          freq: 3.1,
          speed: 5.2,
          amp: 6.4,
          color: "#E85D2F",
          width: 1.75,
          phase: 0,
        },
        {
          freq: 2.3,
          speed: -3.8,
          amp: 4.5,
          color: "rgba(13, 148, 136, 0.72)",
          width: 1.25,
          phase: 1.4,
        },
      ];

      for (const s of strands) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 1) {
          const norm = x / w;
          const env = Math.pow(Math.sin(Math.PI * norm), 1.45);
          const y =
            midY +
            Math.sin(norm * Math.PI * s.freq + timeSec * s.speed + s.phase) *
              s.amp *
              env;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.width;
        ctx.lineCap = "round";
        ctx.stroke();
      }
    };

    if (reduced) {
      drawWave(0.6);
      return undefined;
    }

    const tick = (now) => {
      if (!document.hidden) {
        drawWave((now - start) / 1000);
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="h-[18px] w-[48px] shrink-0"
    />
  );
}

export default function HeroStatusChip() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % STAGES.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/70 bg-white/75 px-3 py-1.5 text-slate-900 shadow-sm backdrop-blur-md sm:gap-2.5 sm:px-4">
      <span
        className="relative flex h-2 w-2 shrink-0 items-center justify-center"
        aria-hidden="true"
      >
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E85D2F]" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E85D2F]" />
      </span>
      <Mic className="h-3.5 w-3.5 shrink-0 text-[#E85D2F]" aria-hidden="true" />
      <span
        key={STAGES[index]}
        className="animate-fadeIn truncate text-[11px] font-medium text-slate-800 sm:text-[12px]"
      >
        {STAGES[index]}…
      </span>
      <FlowingAudioWave reduced={reduced} />
    </div>
  );
}
