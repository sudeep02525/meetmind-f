"use client";

// 1. external libraries
import { useEffect, useRef } from "react";

export default function ParticleField({ mouseRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dots = [];
    let raf = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(115, Math.round((width * height) / 10000));
      dots = Array.from({ length: count }).map((_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1 + Math.random() * 1.8,
        vx: (Math.random() - 0.5) * 0.45,
        vy: -0.18 - Math.random() * 0.35,
        phase: index * 0.6,
        warm: Math.random() > 0.5,
      }));
    };

    const paint = (time) => {
      context.clearRect(0, 0, width, height);
      const pointer = mouseRef?.current;

      for (let i = 0; i < dots.length; i += 1) {
        const dot = dots[i];
        if (!reduce) {
          if (pointer && pointer.active) {
            const dx = dot.x - pointer.x;
            const dy = dot.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 1 && dist < 130) {
              const force = ((130 - dist) / 130) * 0.6;
              dot.x += (dx / dist) * force;
              dot.y += (dy / dist) * force;
            }
          }

          dot.x += dot.vx;
          dot.y += dot.vy;
          if (dot.x < -10) dot.x = width + 10;
          if (dot.x > width + 10) dot.x = -10;
          if (dot.y < -10) dot.y = height + 10;
        }

        const nearPointer = pointer && pointer.active && Math.hypot(dot.x - pointer.x, dot.y - pointer.y) < 150;
        const pulse = reduce
          ? 0.65
          : (nearPointer ? 0.85 : 0.45) + 0.3 * Math.sin(time * 0.002 + dot.phase);

        context.beginPath();
        context.arc(dot.x, dot.y, nearPointer ? dot.r * 1.45 : dot.r, 0, Math.PI * 2);
        context.fillStyle = dot.warm
          ? `rgba(239, 106, 61, ${Math.min(1, pulse).toFixed(2)})`
          : `rgba(196, 224, 248, ${Math.min(1, pulse).toFixed(2)})`;
        context.fill();

        if (!reduce && pointer && pointer.active) {
          const pdx = dot.x - pointer.x;
          const pdy = dot.y - pointer.y;
          const pdistSq = pdx * pdx + pdy * pdy;
          if (pdistSq < 21000) {
            const pAlpha = (1 - pdistSq / 21000) * 0.18;
            context.beginPath();
            context.moveTo(dot.x, dot.y);
            context.lineTo(pointer.x, pointer.y);
            context.strokeStyle = dot.warm
              ? `rgba(239, 106, 61, ${pAlpha.toFixed(3)})`
              : `rgba(196, 224, 248, ${pAlpha.toFixed(3)})`;
            context.lineWidth = 0.9;
            context.stroke();
          }
        }
      }

      if (!reduce) {
        raf = requestAnimationFrame(paint);
      }
    };

    resize();
    if (reduce) {
      paint(0);
    } else {
      raf = requestAnimationFrame(paint);
    }

    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [mouseRef]);

  return <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />;
}
