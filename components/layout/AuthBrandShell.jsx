"use client";

// 1. external libraries
import { CheckCircle2, FileCheck, Mic } from "lucide-react";

const BULLETS = [
  "Transcribe mixed Hindi, Marathi and English meetings accurately",
  "Verify every AI decision with one-click transcript evidence links",
  "Turn approved action items into tracked team tasks with due dates",
];

export default function AuthBrandShell({ children, cardWidthClass = "max-w-md" }) {
  return (
    <div className="mx-auto grid w-full max-w-[1100px] items-center gap-8 sm:gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
      <div className="space-y-4 text-center lg:hidden animate-fadeIn">
        <div className="inline-flex items-center gap-2 rounded-full bg-brand px-3.5 py-1.5 text-[11px] font-medium text-white shadow-pill sm:text-[12px]">
          <Mic className="h-3.5 w-3.5" />
          <span>Consent · Evidence · Approved tasks</span>
        </div>
        <h1 className="mx-auto max-w-[20ch] font-display text-[30px] leading-[1.12] text-slateink sm:text-[36px]">
          Turn recorded meetings into decisions and tasks.
        </h1>
      </div>

      <div className="hidden space-y-7 pr-4 lg:block animate-fadeIn">
        <div className="inline-flex items-center gap-2 rounded-full bg-brand px-3.5 py-1.5 text-[12px] font-medium text-white shadow-pill">
          <Mic className="h-3.5 w-3.5" />
          <span>Consent · Evidence · Approved tasks</span>
        </div>

        <div className="space-y-4">
          <h1 className="font-display text-[42px] leading-[1.12] text-slateink xl:text-[46px]">
            Turn recorded meetings into approved decisions and tasks.
          </h1>
          <p className="max-w-[50ch] text-[15px] leading-7 text-slateink/70">
            A meeting must not end with a transcript. It should end with decisions,
            responsible people, and trackable next steps.
          </p>
        </div>

        <ul className="space-y-3">
          {BULLETS.map((text) => (
            <li key={text} className="flex items-start gap-2.5 text-[14px] leading-6 text-slateink/85">
              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-evidence" />
              <span>{text}</span>
            </li>
          ))}
        </ul>

        <div className="glass rounded-[24px] p-4">
          <div className="flex items-center justify-between rounded-[18px] bg-white/90 px-4 py-3 shadow-card">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E8F6F3] text-evidence">
                <FileCheck className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[12px] font-semibold text-slateink">
                  Every decision linked to audio
                </p>
                <p className="text-[11px] text-muted">
                  Hindi · Marathi · English · Project-scoped access
                </p>
              </div>
            </div>
            <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand-dark">
              Private
            </span>
          </div>
        </div>
      </div>

      <div className={`mx-auto w-full ${cardWidthClass} animate-riseIn`}>
        <div className="glass rounded-[30px] p-2.5 sm:p-3">
          <div className="rounded-[22px] bg-white/95 p-6 shadow-card sm:p-7">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
