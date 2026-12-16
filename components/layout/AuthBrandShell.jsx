// 1. external libraries
import Link from "next/link";
import { ArrowLeft, CheckCircle2, FileCheck, Mic, Play } from "lucide-react";

const BULLETS = [
  "Transcribe mixed Hindi, Marathi and English meetings naturally",
  "Verify every AI decision with one-click audio timestamp proof",
  "Turn manager-approved action items into tracked project tasks",
];

export default function AuthBrandShell({ children, hero = null, cardWidthClass = "max-w-md" }) {
  return (
    <div className="mx-auto w-full max-w-[1240px]">
      <div className="mb-5 sm:mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/85 px-3.5 py-1.5 text-[12.5px] font-medium text-slate-800 shadow-sm backdrop-blur-md transition-all duration-200 hover:bg-white active:scale-[0.98]"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#E85D2F]" />
          <span>Back to home</span>
        </Link>
      </div>

      <div className="grid w-full items-center gap-6 sm:gap-10 lg:grid-cols-[1.02fr_1fr] lg:gap-12">
      {/* Compact mobile heading */}
      <div className="animate-fadeIn space-y-3 text-center lg:hidden">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/80 px-3.5 py-1.5 text-[11px] font-semibold text-slate-800 shadow-sm backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-[#E85D2F]" aria-hidden="true" />
          <Mic className="h-3.5 w-3.5 text-[#E85D2F]" aria-hidden="true" />
          <span>Consent · Evidence · Approved tasks</span>
        </div>
        <h1 className="font-editorial mx-auto max-w-[20ch] text-[30px] font-normal leading-[1.1] text-slate-900 sm:text-[36px]">
          Meetings should end with decisions, not notes.
        </h1>
      </div>

      {/* Desktop left editorial panel */}
      <div className="animate-fadeIn hidden space-y-6 pr-2 lg:block">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-slate-800 shadow-sm backdrop-blur-md">
          <span className="relative flex h-2 w-2 items-center justify-center" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E85D2F]" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E85D2F]" />
          </span>
          <Mic className="h-3.5 w-3.5 text-[#E85D2F]" aria-hidden="true" />
          <span>Consent · Evidence · Approved tasks</span>
        </div>

        <div className="space-y-3">
          <h1 className="font-editorial text-[42px] font-normal leading-[1.08] tracking-[-0.02em] text-slate-900">
            Turn team calls into verified decisions and tasks.
          </h1>
          <p className="max-w-[48ch] text-[15px] leading-7 text-slate-800/85">
            Speak naturally in Hindi, Marathi, or English. Every commitment stays linked to the
            exact spoken timestamp before tasks go to the project board.
          </p>
        </div>

        {hero}

        <ul className="space-y-2.5">
          {BULLETS.map((text) => (
            <li key={text} className="flex items-start gap-2.5 text-[14px] leading-6 text-slate-800">
              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
              <span>{text}</span>
            </li>
          ))}
        </ul>

        {/* Mini dark proof preview card matching ScrollMorphStage visual */}
        <div className="rounded-[22px] border border-white/25 bg-[#0F243D]/90 p-4 text-white shadow-[0_18px_40px_-16px_rgba(9,24,44,0.45)] backdrop-blur-md">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E85D2F]/20 text-[#FDBA74]">
                <FileCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[13px] font-semibold text-white">
                  Every decision linked to audio
                </p>
                <p className="text-[11px] text-white/65">
                  Hindi · Marathi · English · Project-scoped access
                </p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-400/20 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-emerald-200">
              <Play className="h-2.5 w-2.5 fill-current" /> 03:02
            </span>
          </div>
        </div>
      </div>

      {/* Right frosted glass form card */}
      <div className={`animate-riseIn mx-auto w-full ${cardWidthClass}`}>
        <div className="rounded-[26px] border border-white/85 bg-white/95 p-5 shadow-[0_24px_60px_-18px_rgba(11,30,54,0.3)] backdrop-blur-xl sm:rounded-[30px] sm:p-8">
          {children}
        </div>
      </div>
      </div>
    </div>
  );
}
