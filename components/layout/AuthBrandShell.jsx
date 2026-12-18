// 1. external libraries
import { CheckCircle2, FileCheck, Mic, Play } from "lucide-react";

const BULLETS = [
  "Transcribe mixed Hindi, Marathi and English meetings naturally",
  "Verify every AI decision with one-click audio timestamp proof",
  "Turn manager-approved action items into tracked project tasks",
];

export default function AuthBrandShell({ children, hero = null, cardWidthClass = "max-w-md" }) {
  return (
    <div className="mx-auto w-full max-w-[1160px]">
      <div className="grid w-full items-center gap-8 sm:gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14">
        {/* Compact mobile heading */}
        <div className="animate-fadeIn space-y-3 text-center lg:hidden">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/85 px-3.5 py-1.5 text-[11px] font-semibold text-slate-800 shadow-sm backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#E85D2F]" aria-hidden="true" />
            <Mic className="h-3.5 w-3.5 text-[#E85D2F]" aria-hidden="true" />
            <span>Listening · Hindi, Marathi & English</span>
          </div>
          <h1 className="font-editorial mx-auto max-w-[20ch] text-[30px] font-normal leading-[1.1] text-[#0F243D] sm:text-[36px]">
            Meetings should end with{" "}
            <span className="text-[#f28c28]">decisions,</span> not{" "}
            <span className="text-[#1e6fd9]">notes.</span>
          </h1>
        </div>

        {/* Desktop left editorial panel */}
        <div className="animate-fadeIn hidden space-y-6 pr-2 lg:block">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-slate-800 shadow-sm backdrop-blur-md">
            <span className="relative flex h-2 w-2 items-center justify-center" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E85D2F]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E85D2F]" />
            </span>
            <Mic className="h-3.5 w-3.5 text-[#E85D2F]" aria-hidden="true" />
            <span>Listening · Hindi, Marathi & English</span>
          </div>

          <div className="space-y-3">
            <h1 className="font-editorial text-[44px] font-normal leading-[1.06] tracking-[-0.02em] text-[#0F243D]">
              Meetings should end with{" "}
              <span className="text-[#f28c28]">decisions,</span> not{" "}
              <span className="text-[#1e6fd9]">notes.</span>
            </h1>
            <p className="max-w-[46ch] text-[15px] leading-7 text-slate-700">
              Speak naturally in Hindi, Marathi, or English. Every commitment stays linked to the
              exact spoken timestamp before tasks go to the project board.
            </p>
          </div>

          {hero}

          <ul className="space-y-2.5">
            {BULLETS.map((text) => (
              <li
                key={text}
                className="flex items-start gap-2.5 rounded-xl border border-white/75 bg-white/60 px-3.5 py-2.5 text-[13.5px] leading-6 text-slate-800 backdrop-blur-md"
              >
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
                <span>{text}</span>
              </li>
            ))}
          </ul>

          {/* Frosted proof preview card matching the light sky palette */}
          <div className="rounded-[22px] border border-white/90 bg-white/90 p-4 shadow-[0_14px_34px_-16px_rgba(15,36,61,0.16)] backdrop-blur-xl">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#f28c28]/25 bg-[#FFF4EB] text-[#E85D2F]">
                  <FileCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold text-[#0F243D]">
                    Every decision linked to audio
                  </p>
                  <p className="text-[11px] text-slate-600">
                    Hindi · Marathi · English · Project-scoped access
                  </p>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-200/80 bg-[#ECFDF5] px-2.5 py-1 font-mono text-[10.5px] font-semibold text-[#047857]">
                <Play className="h-2.5 w-2.5 fill-current" /> 03:02
              </span>
            </div>
          </div>
        </div>

        {/* Right frosted glass form card */}
        <div className={`animate-riseIn mx-auto w-full ${cardWidthClass}`}>
          <div className="rounded-[28px] border border-white/90 bg-white/95 p-6 shadow-[0_24px_60px_-18px_rgba(15,36,61,0.18)] backdrop-blur-2xl sm:rounded-[30px] sm:p-7">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
