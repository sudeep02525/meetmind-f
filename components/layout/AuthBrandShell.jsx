"use client";

// 1. external libraries
import { CheckCircle2, FileCheck, Mic } from "lucide-react";

// 3. hooks
import useFadeIn from "@/hooks/useFadeIn";

const BULLETS = [
  "Transcribe mixed Hindi, Marathi and English meetings accurately",
  "Verify every AI decision with one-click transcript evidence links",
  "Turn approved action items into tracked team tasks with due dates",
];

export default function AuthBrandShell({ children, hero = null, cardWidthClass = "max-w-md" }) {
  const leftRef = useFadeIn();
  const cardRef = useFadeIn({ delay: 0.04 });

  return (
    <div className="mx-auto grid w-full max-w-[1100px] items-center gap-8 sm:gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
      <div className="space-y-4 text-center lg:hidden">
        <div className="inline-flex items-center gap-2 rounded-full bg-primary px-3.5 py-1.5 text-[11px] font-medium text-white shadow-sm sm:text-xs">
          <Mic className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Consent · Evidence · Approved tasks</span>
        </div>
        <h1 className="mx-auto max-w-[20ch] text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          Turn recorded meetings into decisions and tasks.
        </h1>
      </div>

      <div ref={leftRef} className="hidden space-y-6 pr-4 lg:block">
        <div className="inline-flex items-center gap-2 rounded-full bg-primary px-3.5 py-1.5 text-xs font-medium text-white shadow-sm">
          <Mic className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Consent · Evidence · Approved tasks</span>
        </div>

        <div className="space-y-3">
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-slate-900">
            Turn recorded meetings into approved decisions and tasks.
          </h1>
          <p className="max-w-[50ch] text-[15px] leading-7 text-slate-600">
            A meeting must not end with a transcript. It should end with decisions,
            responsible people, and trackable next steps.
          </p>
        </div>

        {hero}

        <ul className="space-y-3">
          {BULLETS.map((text) => (
            <li key={text} className="flex items-start gap-2.5 text-sm leading-6 text-slate-700">
              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-evidence" aria-hidden="true" />
              <span>{text}</span>
            </li>
          ))}
        </ul>

        <div className="rounded-card border border-slate-200 bg-white p-4 shadow-card">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-evidence-soft text-evidence-dark">
                <FileCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-900">
                  Every decision linked to audio
                </p>
                <p className="text-[11px] text-slate-500">
                  Hindi · Marathi · English · Project-scoped access
                </p>
              </div>
            </div>
            <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-[11px] font-semibold text-primary-dark">
              Private
            </span>
          </div>
        </div>
      </div>

      <div ref={cardRef} className={`mx-auto w-full ${cardWidthClass}`}>
        <div className="rounded-hero border border-slate-200 bg-white p-6 shadow-glass sm:p-7">
          {children}
        </div>
      </div>
    </div>
  );
}
