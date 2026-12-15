"use client";

// 1. external libraries
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { CheckCircle2, Globe2, Mic, Play, Quote } from "lucide-react";

// 3. hooks
import useReducedMotion from "@/hooks/useReducedMotion";
import useStatusPulse from "@/hooks/useStatusPulse";

// 6. utils / lib
import { MOTION } from "@/lib/tokens";

const WAVE_BARS = [
  12, 20, 28, 34, 16, 24, 30, 36, 18, 26, 32, 38, 20, 28,
  34, 14, 22, 29, 35, 16, 24, 30, 36, 18, 26, 32, 14, 20,
];

function Frame({ children, bare = false }) {
  const card = (
    <div className="w-full rounded-[20px] border border-slate-200 bg-white p-4 shadow-card sm:rounded-[22px] sm:p-6">
      {children}
    </div>
  );
  if (bare) return card;
  return (
    <div className="rounded-[24px] border border-slate-200 bg-slate-50/80 p-3 shadow-card sm:rounded-[28px] sm:p-5">
      {card}
    </div>
  );
}

export function RecordMock({ bare = false, active = true }) {
  const scopeRef = useRef(null);
  const reduced = useReducedMotion();
  const dotRef = useStatusPulse(active);

  useGSAP(
    () => {
      if (!active || reduced || !scopeRef.current) return undefined;
      const bars = scopeRef.current.querySelectorAll("[data-wave-bar]");
      const caption = scopeRef.current.querySelector("[data-caption]");

      const tween = gsap.to(bars, {
        scaleY: 0.35,
        duration: 0.55,
        stagger: { each: 0.04, from: "center", repeat: -1, yoyo: true },
        ease: "sine.inOut",
      });

      if (caption) {
        gsap.fromTo(
          caption,
          { opacity: 0, y: 6 },
          { opacity: 1, y: 0, duration: MOTION.pageEnterDuration, delay: 0.15, ease: "power2.out" }
        );
      }

      return () => tween.kill();
    },
    { scope: scopeRef, dependencies: [active, reduced] }
  );

  return (
    <Frame bare={bare}>
      <div ref={scopeRef}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <Mic className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[14px] font-semibold text-slate-900">Weekly Website Progress</p>
              <p className="mt-0.5 text-[12px] text-slate-500">Website Development · WEB</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-[11px] font-semibold text-white">
            <span ref={dotRef} className="h-1.5 w-1.5 rounded-full bg-white" />
            Recording 04:12
          </span>
        </div>

        <div
          className="mt-5 flex h-[68px] items-center justify-center gap-1.5 rounded-2xl bg-slate-100/90 px-4"
          aria-hidden="true"
        >
          {WAVE_BARS.map((height, i) => (
            <span
              key={i}
              data-wave-bar
              style={{ height: `${height}px` }}
              className="w-[2.5px] origin-center rounded-full bg-primary/80"
            />
          ))}
        </div>

        <div
          data-caption
          className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-slate-50 px-3.5 py-2.5 border border-slate-200/80"
        >
          <span className="inline-flex items-center gap-1.5 text-[12px] text-slate-700">
            <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />
            Consent confirmed for 4 participants
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
            <Globe2 className="h-3 w-3 text-evidence" aria-hidden="true" /> hi / mr / en
          </span>
        </div>
      </div>
    </Frame>
  );
}

export function TranscribeMock({ bare = false, active = true }) {
  const scopeRef = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (!active || !scopeRef.current) return;
      const rows = scopeRef.current.querySelectorAll("[data-seg-row]");
      const hotRow = scopeRef.current.querySelector("[data-seg-hot]");

      if (reduced) {
        gsap.set(rows, { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        rows,
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: MOTION.pageEnterDuration,
          stagger: 0.04,
          ease: "power2.out",
          clearProps: "transform",
        }
      );

      if (hotRow) {
        gsap.fromTo(
          hotRow,
          { opacity: 0.72, scale: 0.985 },
          {
            opacity: 1,
            scale: 1,
            duration: 1.6,
            delay: 0.25,
            ease: "power2.out",
            clearProps: "transform",
          }
        );
      }
    },
    { scope: scopeRef, dependencies: [active, reduced] }
  );

  return (
    <Frame bare={bare}>
      <div ref={scopeRef}>
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
            Code-mixed transcript
          </span>
          <span className="rounded-full border border-evidence/25 bg-evidence-soft px-2.5 py-0.5 text-[11px] font-medium text-evidence-dark">
            saaras:v4 · Auto-detect
          </span>
        </div>
        <div className="space-y-2.5">
          {[
            { t: "03:02", s: "Speaker 1", text: "Login page almost complete hai, Riya Wednesday tak finish karegi.", hot: true },
            { t: "03:11", s: "Speaker 2", text: "Theek hai, uske baad main testing start karunga." },
            { t: "03:20", s: "Speaker 1", text: "Friday launch confirm nahi hai, testing ke baad dekhenge." },
          ].map((row) => (
            <div
              key={row.t}
              data-seg-row
              data-seg-hot={row.hot ? "true" : undefined}
              className={`flex gap-3 rounded-2xl px-3.5 py-2.5 ${
                row.hot
                  ? "border border-evidence/30 bg-evidence-soft/75"
                  : "border border-slate-200/70 bg-slate-50"
              }`}
            >
              <span className="pt-0.5 font-mono text-[11px] text-slate-500 tabular-nums">{row.t}</span>
              <div>
                <span className="mr-2 text-[11px] font-semibold text-evidence-dark">{row.s}</span>
                <span className="text-[13px] leading-6 text-slate-900">{row.text}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

export function ReviewMock({ bare = false, active = true }) {
  const scopeRef = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (!active || !scopeRef.current) return;
      const cards = scopeRef.current.querySelectorAll("[data-review-card]");
      const badge = scopeRef.current.querySelector("[data-confirmed-badge]");
      const chip = scopeRef.current.querySelector("[data-evidence-chip]");

      if (reduced) {
        gsap.set(cards, { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        cards,
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: MOTION.pageEnterDuration,
          stagger: 0.04,
          ease: "power2.out",
          clearProps: "transform",
        }
      );

      if (badge) {
        gsap.fromTo(
          badge,
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1, duration: 0.25, delay: 0.22, ease: "back.out(1.8)" }
        );
      }

      if (chip) {
        gsap.fromTo(
          chip,
          { x: -4, opacity: 0.8 },
          { x: 0, opacity: 1, duration: 0.35, delay: 0.32, ease: "power2.out" }
        );
      }
    },
    { scope: scopeRef, dependencies: [active, reduced] }
  );

  return (
    <Frame bare={bare}>
      <div ref={scopeRef} className="space-y-3">
        <div data-review-card className="rounded-2xl border border-slate-200 bg-white p-3.5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">Decision</p>
              <p className="mt-1 text-[14px] font-medium text-slate-900">
                Riya completes the login page by Wednesday
              </p>
            </div>
            <span
              data-confirmed-badge
              className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700"
            >
              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              Confirmed
            </span>
          </div>
          <span
            data-evidence-chip
            className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-evidence/30 bg-evidence-soft px-3 py-1 text-[11px] font-medium text-evidence-dark"
          >
            <Play className="h-3 w-3 text-evidence" aria-hidden="true" /> 03:02 · jump to audio
          </span>
        </div>
        <div
          data-review-card
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3.5"
        >
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">Action item</p>
            <p className="mt-1 text-[14px] font-medium text-slate-900">Complete the login page</p>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-slate-600">
            <span className="rounded-full bg-primary-soft px-2.5 py-0.5 font-semibold text-primary-dark">Riya</span>
            <span>Due Wed</span>
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function TrackMock({ bare = false, active = true }) {
  const scopeRef = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (!active || !scopeRef.current) return;
      const cols = scopeRef.current.querySelectorAll("[data-board-col]");
      const activeTask = scopeRef.current.querySelector("[data-moving-task]");
      const banner = scopeRef.current.querySelector("[data-approved-banner]");

      if (reduced) {
        gsap.set(cols, { opacity: 1, y: 0 });
        if (activeTask) gsap.set(activeTask, { opacity: 1, x: 0 });
        if (banner) gsap.set(banner, { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        cols,
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: MOTION.pageEnterDuration,
          stagger: 0.04,
          ease: "power2.out",
          clearProps: "transform",
        }
      );

      if (activeTask) {
        gsap.fromTo(
          activeTask,
          { x: -16, opacity: 0.6 },
          { x: 0, opacity: 1, duration: 0.45, delay: 0.25, ease: "power2.out", clearProps: "transform" }
        );
      }

      if (banner) {
        gsap.fromTo(
          banner,
          { opacity: 0, y: 6 },
          { opacity: 1, y: 0, duration: 0.25, delay: 0.35, ease: "power2.out", clearProps: "transform" }
        );
      }
    },
    { scope: scopeRef, dependencies: [active, reduced] }
  );

  return (
    <Frame bare={bare}>
      <div ref={scopeRef}>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {[
            { col: "To do", item: "WEB-16 Start testing", owner: "Aman" },
            { col: "In progress", item: "WEB-15 Complete login page", owner: "Riya", moving: true },
            { col: "Done", item: "WEB-14 Fix cart total", owner: "Neha" },
          ].map((column) => (
            <div key={column.col} data-board-col className="rounded-2xl border border-slate-200/80 bg-slate-50 p-2.5">
              <p className="mb-2 px-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                {column.col}
              </p>
              <div
                data-moving-task={column.moving ? "true" : undefined}
                className={`rounded-xl border bg-white p-2.5 shadow-sm ${
                  column.moving ? "border-primary/40 ring-1 ring-primary/15" : "border-slate-200"
                }`}
              >
                <p className="text-[12px] font-medium leading-5 text-slate-900">{column.item}</p>
                <div className="mt-2.5 flex items-center gap-1.5">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-primary-soft text-[9px] font-semibold text-primary-dark">
                    {column.owner[0]}
                  </span>
                  <span className="text-[11px] text-slate-500">{column.owner}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div
          data-approved-banner
          className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-evidence/25 bg-evidence-soft px-3.5 py-2.5 text-[12px] font-medium text-evidence-dark"
        >
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-evidence" aria-hidden="true" /> 2 tasks created from this meeting
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] text-evidence-dark/85">
            <Quote className="h-3 w-3" aria-hidden="true" /> Evidence linked
          </span>
        </div>
      </div>
    </Frame>
  );
}
