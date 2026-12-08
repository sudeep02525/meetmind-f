"use client";

// 1. external libraries
import { CheckCircle2 } from "lucide-react";

const BULLETS = [
  "Transcribe mixed Hindi, Marathi and English meetings accurately",
  "Verify every AI decision with one-click transcript evidence links",
  "Turn approved action items into tracked team tasks with due dates",
];

export default function AuthBrandShell({ children, cardWidthClass = "max-w-sm" }) {
  return (
    <div className="mx-auto grid w-full max-w-5xl items-center gap-10 lg:grid-cols-2">
      <div className="hidden lg:block space-y-6 pr-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-control bg-primary text-base font-bold text-white shadow-sm">
            M
          </div>
          <span className="text-xl font-semibold tracking-tight text-ink">MeetMind</span>
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight text-ink leading-tight">
            Turn recorded meetings into approved decisions and tasks.
          </h1>
          <p className="text-sm text-muted leading-6">
            A meeting must not end with a transcript. It should end with decisions,
            responsible people and trackable next steps.
          </p>
        </div>

        <ul className="space-y-3">
          {BULLETS.map((text) => (
            <li key={text} className="flex items-start gap-2.5 text-sm text-ink">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-evidence" />
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={`mx-auto w-full ${cardWidthClass}`}>
        <div className="mb-6 flex items-center justify-center gap-2.5 lg:hidden">
          <div className="flex h-9 w-9 items-center justify-center rounded-control bg-primary text-sm font-bold text-white">
            M
          </div>
          <span className="text-lg font-semibold text-ink">MeetMind</span>
        </div>
        {children}
      </div>
    </div>
  );
}
