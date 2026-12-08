// 1. external libraries
import { CheckCircle2, Globe2, Mic, Play, Quote } from "lucide-react";

const WAVE_BARS = [
  "h-[12px] [animation-delay:0ms]",
  "h-[20px] [animation-delay:60ms]",
  "h-[28px] [animation-delay:120ms]",
  "h-[34px] [animation-delay:180ms]",
  "h-[16px] [animation-delay:240ms]",
  "h-[24px] [animation-delay:300ms]",
  "h-[30px] [animation-delay:360ms]",
  "h-[36px] [animation-delay:420ms]",
  "h-[18px] [animation-delay:480ms]",
  "h-[26px] [animation-delay:540ms]",
  "h-[32px] [animation-delay:600ms]",
  "h-[38px] [animation-delay:660ms]",
  "h-[20px] [animation-delay:720ms]",
  "h-[28px] [animation-delay:780ms]",
  "h-[34px] [animation-delay:840ms]",
  "h-[14px] [animation-delay:900ms]",
  "h-[22px] [animation-delay:960ms]",
  "h-[29px] [animation-delay:1020ms]",
  "h-[35px] [animation-delay:1080ms]",
  "h-[16px] [animation-delay:1140ms]",
  "h-[24px] [animation-delay:1200ms]",
  "h-[30px] [animation-delay:1260ms]",
  "h-[36px] [animation-delay:1320ms]",
  "h-[18px] [animation-delay:1380ms]",
  "h-[26px] [animation-delay:1440ms]",
  "h-[32px] [animation-delay:1500ms]",
  "h-[14px] [animation-delay:1560ms]",
  "h-[20px] [animation-delay:1620ms]",
];

function Frame({ children, bare = false }) {
  const card = (
    <div className="w-full rounded-[20px] border border-white/90 bg-white/95 p-4 shadow-card sm:rounded-[22px] sm:p-6">
      {children}
    </div>
  );
  if (bare) return card;
  return <div className="glass rounded-[24px] p-3 sm:rounded-[28px] sm:p-6">{card}</div>;
}

export function RecordMock({ bare = false }) {
  return (
    <Frame bare={bare}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-soft text-brand-dark">
            <Mic className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[14px] font-semibold text-slateink">Weekly Website Progress</p>
            <p className="mt-0.5 text-[12px] text-muted">Website Development · WEB</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1 text-[11px] font-semibold text-white">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
          Recording 04:12
        </span>
      </div>

      <div className="mt-5 flex items-center justify-center gap-1.5 rounded-2xl bg-cream/65 px-4 py-5" aria-hidden="true">
        {WAVE_BARS.map((barClass, i) => (
          <span key={i} className={`wave-bar bg-brand/75 ${barClass}`} />
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-cream px-3.5 py-2.5">
        <span className="inline-flex items-center gap-1.5 text-[12px] text-slateink/75">
          <CheckCircle2 className="h-4 w-4 text-success" />
          Consent confirmed for 4 participants
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-muted">
          <Globe2 className="h-3 w-3" /> hi / mr / en
        </span>
      </div>
    </Frame>
  );
}

export function TranscribeMock({ bare = false }) {
  return (
    <Frame bare={bare}>
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
          Code-mixed transcript
        </span>
        <span className="rounded-full bg-[#E8F6F3] px-2.5 py-0.5 text-[11px] font-medium text-evidence">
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
            className={`flex gap-3 rounded-2xl px-3.5 py-2.5 ${
              row.hot ? "bg-[#E8F6F3] ring-1 ring-evidence/30" : "bg-cream/70"
            }`}
          >
            <span className="pt-0.5 font-mono text-[11px] text-muted">{row.t}</span>
            <div>
              <span className="mr-2 text-[11px] font-semibold text-evidence">{row.s}</span>
              <span className="text-[13px] leading-6 text-slateink">{row.text}</span>
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function ReviewMock({ bare = false }) {
  return (
    <Frame bare={bare}>
      <div className="space-y-3">
        <div className="rounded-2xl border border-line bg-white p-3.5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">Decision</p>
              <p className="mt-1 text-[14px] font-medium text-slateink">
                Riya completes the login page by Wednesday
              </p>
            </div>
            <span className="rounded-full bg-success/10 px-2.5 py-0.5 text-[11px] font-semibold text-success">
              Confirmed
            </span>
          </div>
          <button
            type="button"
            className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#E8F6F3] px-3 py-1 text-[11px] font-medium text-evidence"
          >
            <Play className="h-3 w-3" /> 03:02 · jump to audio
          </button>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-cream/40 p-3.5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">Action item</p>
            <p className="mt-1 text-[14px] font-medium text-slateink">Complete the login page</p>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-muted">
            <span className="rounded-full bg-brand-soft px-2.5 py-0.5 font-semibold text-brand-dark">Riya</span>
            <span>Due Wed</span>
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function TrackMock({ bare = false }) {
  return (
    <Frame bare={bare}>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        {[
          { col: "To do", item: "WEB-16 Start testing", owner: "Aman" },
          { col: "In progress", item: "WEB-15 Complete login page", owner: "Riya" },
          { col: "Done", item: "WEB-14 Fix cart total", owner: "Neha" },
        ].map((column) => (
          <div key={column.col} className="rounded-2xl bg-cream/80 p-2.5">
            <p className="mb-2 px-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
              {column.col}
            </p>
            <div className="rounded-xl border border-line bg-white p-2.5 shadow-sm">
              <p className="text-[12px] font-medium leading-5 text-slateink">{column.item}</p>
              <div className="mt-2.5 flex items-center gap-1.5">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-brand/15 text-[9px] font-semibold text-brand-dark">
                  {column.owner[0]}
                </span>
                <span className="text-[11px] text-muted">{column.owner}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#E8F6F3] px-3.5 py-2.5 text-[12px] font-medium text-evidence">
        <span className="inline-flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4" /> 2 tasks created from this meeting
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] text-evidence/80">
          <Quote className="h-3 w-3" /> Evidence linked
        </span>
      </div>
    </Frame>
  );
}
