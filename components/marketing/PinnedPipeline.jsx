"use client";

// 1. external libraries
import { useEffect, useRef, useState } from "react";
import { CheckCircle2, FileCheck, Languages, ListChecks, MessageSquareQuote, Mic } from "lucide-react";

// 2. components
import Reveal from "@/components/ui/Reveal";

const STEPS = [
  {
    key: "record",
    label: "Record or upload",
    line: "A member starts a meeting in the project and records it.",
    icon: Mic,
  },
  {
    key: "transcribe",
    label: "Transcribe",
    line: "Speech becomes text, mixed languages included.",
    icon: Languages,
  },
  {
    key: "review",
    label: "Review with evidence",
    line: "Every decision links to the second it was said.",
    icon: FileCheck,
  },
  {
    key: "tasks",
    label: "Track the tasks",
    line: "Approved items become assigned, dated tasks.",
    icon: ListChecks,
  },
];

function PipelineMock({ step }) {
  if (step === "record") {
    return (
      <div className="rounded-hero border border-white/10 bg-marketing-ink-soft p-6 space-y-5 min-h-[340px] flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs text-marketing-muted">
          <span>Website Development · New meeting</span>
          <span className="font-mono text-marketing-accent tabular-nums">00:42</span>
        </div>
        <div className="flex flex-col items-center justify-center py-6 space-y-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-marketing-brand/20 border border-marketing-brand/50 text-marketing-paper">
            <Mic className="h-7 w-7 text-marketing-brand" />
          </div>
          <p className="text-sm font-medium text-marketing-paper">
            Recording in browser · Consent confirmed
          </p>
        </div>
        <div className="rounded-control border border-white/10 bg-white/[0.03] px-4 py-3 text-xs text-marketing-muted">
          Supports live mic capture or drag-and-drop audio up to 100 MB.
        </div>
      </div>
    );
  }

  if (step === "transcribe") {
    return (
      <div className="rounded-hero border border-white/10 bg-marketing-ink-soft p-6 space-y-4 min-h-[340px]">
        <div className="flex items-center justify-between text-xs text-marketing-muted">
          <span>Transcript · hi-IN codemix</span>
          <span className="font-mono text-marketing-accent">segId indexed</span>
        </div>
        <div className="space-y-3 pt-2">
          <div className="rounded-control border border-white/10 bg-white/[0.03] p-3.5 text-sm">
            <span className="mr-2 font-mono text-xs text-marketing-muted tabular-nums">0:06</span>
            <span className="mr-2 text-xs font-medium text-marketing-brand">Speaker 1</span>
            <span className="text-marketing-paper/90">
              Login page almost complete hai, error banner test baaki hai.
            </span>
          </div>
          <div className="rounded-control border-l-2 border-marketing-accent bg-marketing-accent/10 p-3.5 text-sm">
            <span className="mr-2 font-mono text-xs text-marketing-accent tabular-nums">0:12</span>
            <span className="mr-2 text-xs font-medium text-marketing-accent">Speaker 2</span>
            <span className="text-marketing-paper">
              Riya Wednesday tak finish karegi. Uske baad Aman testing start karega.
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (step === "review") {
    return (
      <div className="rounded-hero border border-white/10 bg-marketing-ink-soft p-6 space-y-4 min-h-[340px]">
        <div className="flex items-center justify-between text-xs text-marketing-muted">
          <span>PM Review · Draft ready</span>
          <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 text-amber-300 font-medium">
            Needs review
          </span>
        </div>
        <div className="rounded-control border border-white/10 bg-white/[0.03] p-4 space-y-2.5">
          <p className="text-sm font-medium text-marketing-paper">
            Complete the login page and push staging build
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs text-marketing-muted">
            <span className="rounded bg-white/10 px-2 py-0.5 text-marketing-paper">Owner: Riya</span>
            <span className="rounded bg-white/10 px-2 py-0.5 text-marketing-paper">Due: Wed</span>
            <span className="inline-flex items-center gap-1 rounded-full border border-marketing-accent/40 bg-marketing-accent/10 px-2.5 py-0.5 text-marketing-accent">
              <MessageSquareQuote className="h-3 w-3" />
              <span>0:12 · s12</span>
            </span>
          </div>
        </div>
        <div className="rounded-control border border-amber-400/30 bg-amber-500/10 p-3.5 text-xs text-amber-200">
          Friday launch item rejected by manager — marked as open question instead.
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-hero border border-white/10 bg-marketing-ink-soft p-6 space-y-4 min-h-[340px]">
      <div className="flex items-center justify-between text-xs text-marketing-muted">
        <span>Project board · WEB</span>
        <span className="inline-flex items-center gap-1 text-marketing-accent">
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>2 tasks created</span>
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-control border border-white/10 bg-white/[0.03] p-3.5 space-y-2">
          <span className="font-mono text-[11px] text-marketing-muted">WEB-15</span>
          <p className="text-xs font-medium text-marketing-paper">
            Complete the login page
          </p>
          <p className="text-[11px] text-marketing-muted">Riya · In progress</p>
        </div>
        <div className="rounded-control border border-white/10 bg-white/[0.03] p-3.5 space-y-2">
          <span className="font-mono text-[11px] text-marketing-muted">WEB-16</span>
          <p className="text-xs font-medium text-marketing-paper">
            Start end-to-end QA testing
          </p>
          <p className="text-[11px] text-marketing-muted">Aman · To do</p>
        </div>
      </div>
      <p className="text-xs text-marketing-muted">
        Every task keeps its link back to the meeting decision and transcript quote.
      </p>
    </div>
  );
}

export default function PinnedPipeline() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const scrollable = rect.height - window.innerHeight;
        if (scrollable <= 0) return;
        const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
        setActive(Math.min(STEPS.length - 1, Math.floor(progress * STEPS.length)));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="how" className="bg-marketing-ink">
      <div className="mx-auto max-w-[1200px] px-6 pt-24 lg:pt-[140px]">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-marketing-muted">
            The pipeline
          </p>
          <h2 className="mt-3 text-[36px] lg:text-[44px] font-semibold leading-[1.08] tracking-[-0.02em] text-marketing-paper max-w-2xl">
            From spoken conversation to tracked work.
          </h2>
        </Reveal>
      </div>

      {/* Desktop pinned scroll pipeline */}
      <div ref={sectionRef} className="relative hidden lg:block h-[320vh]">
        <div className="sticky top-0 mx-auto flex h-screen max-w-[1200px] items-center gap-12 px-6">
          <ol className="w-1/2 space-y-8">
            {STEPS.map((step, i) => {
              const isActive = i === active;
              return (
                <li
                  key={step.key}
                  className={`transition-colors duration-320 ${
                    isActive ? "text-marketing-paper" : "text-marketing-muted/50"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marketing-brand/60 rounded"
                  >
                    <span className="font-mono text-xs tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-2 text-3xl font-semibold tracking-tight">
                      {step.label}
                    </h3>
                    {isActive ? (
                      <p className="mt-2 max-w-sm text-[17px] leading-[28px] text-[#C7CCD8] animate-fadeIn">
                        {step.line}
                      </p>
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="relative w-1/2 min-h-[340px]">
            {STEPS.map((step, i) => (
              <div
                key={step.key}
                className={`transition-opacity duration-320 ${
                  i === active
                    ? "relative opacity-100"
                    : "pointer-events-none absolute inset-0 opacity-0"
                }`}
              >
                <PipelineMock step={step.key} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile & tablet stacked cards */}
      <div className="mx-auto max-w-[1200px] px-6 py-12 space-y-6 lg:hidden">
        {STEPS.map((step, i) => {
          const Icon = step.icon;
          return (
            <Reveal key={step.key} delay={i * 70}>
              <div className="rounded-hero border border-white/10 bg-white/[0.03] p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-control bg-marketing-brand/20 text-marketing-brand">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="font-mono text-xs text-marketing-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-marketing-paper">
                  {step.label}
                </h3>
                <p className="text-sm text-[#C7CCD8] leading-6">{step.line}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
