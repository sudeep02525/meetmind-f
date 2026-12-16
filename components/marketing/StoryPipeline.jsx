"use client";

// 1. external libraries
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  CheckCircle2,
  FileCheck,
  FileText,
  Languages,
  Mic,
  Play,
  RotateCcw,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";

// 3. hooks
import useReducedMotion from "@/hooks/useReducedMotion";

// 6. utils
import { apply3DTilt, reset3DTilt } from "@/utils/tilt3d";

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  { id: "ch-capture", num: "01", label: "Capture" },
  { id: "ch-transcribe", num: "02", label: "Transcribe" },
  { id: "ch-simulate", num: "03", label: "Try Demo" },
  { id: "ch-approve", num: "04", label: "Memory & PDF" },
];

const SIM_CLIPS = [
  {
    id: "sprint",
    tab: "Sprint Sync",
    lang: "Hindi + English",
    segments: [
      { id: "03:02", speaker: "Speaker 1 · Riya", raw: "SPEAKER_00", text: "Login page almost complete hai, Wednesday tak finish karegi." },
      { id: "03:11", speaker: "Speaker 2 · Aman", raw: "SPEAKER_01", text: "Theek hai, uske baad main QA testing start karunga." },
    ],
    decision: "Riya completes login validation by Wednesday before QA starts.",
    tasks: ["Complete login validation · Riya", "Run post-login QA · Aman"],
  },
  {
    id: "design",
    tab: "Design Review",
    lang: "Marathi + English",
    segments: [
      { id: "01:44", speaker: "Speaker 1 · Neha", raw: "SPEAKER_00", text: "Nav bar desktop var perfect ahe, mobile drawer polish karaycha." },
      { id: "01:56", speaker: "Speaker 2 · Sudeep", raw: "SPEAKER_01", text: "Ho, Thursday review chya aadhi update push kar." },
    ],
    decision: "Polish mobile navigation drawer before Thursday review.",
    tasks: ["Polish mobile drawer · Neha", "Review mobile PR · Sudeep"],
  },
];

const BAR_HEIGHTS = [14, 24, 34, 20, 32, 42, 26, 38, 18, 30, 40, 22, 34, 44, 24, 36];

export default function StoryPipeline() {
  const rootRef = useRef(null);
  const reduced = useReducedMotion();
  const [activeChapter, setActiveChapter] = useState(0);

  const [clipIdx, setClipIdx] = useState(0);
  const [simPlaying, setSimPlaying] = useState(false);
  const [simApproved, setSimApproved] = useState(false);
  const [speakerMapped, setSpeakerMapped] = useState(true);
  const [memoryQuery, setMemoryQuery] = useState(0);

  const clip = SIM_CLIPS[clipIdx];

  useGSAP(
    () => {
      if (!rootRef.current) return undefined;
      CHAPTERS.forEach((ch, idx) => {
        const el = rootRef.current.querySelector(`#${ch.id}`);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: () => setActiveChapter(idx),
          onEnterBack: () => setActiveChapter(idx),
        });
        if (!reduced) {
          gsap.fromTo(
            el,
            { opacity: 0, y: 34 },
            {
              opacity: 1,
              y: 0,
              duration: 0.75,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: { trigger: el, start: "top 82%", once: true },
            }
          );
        }
      });
      return undefined;
    },
    { scope: rootRef, dependencies: [reduced] }
  );

  useEffect(() => {
    if (!simPlaying) return undefined;
    const t = window.setTimeout(() => setSimPlaying(false), 1800);
    return () => window.clearTimeout(t);
  }, [simPlaying]);

  const scrollToChapter = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section
      id="story"
      ref={rootRef}
      className="relative mx-auto max-w-[1240px] scroll-mt-20 px-4 py-12 text-white sm:px-6 sm:py-24"
    >
      {/* Mobile / Tablet compact workflow switcher */}
      <div className="mb-8 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:hidden">
        {CHAPTERS.map((ch, idx) => {
          const isCurrent = idx === activeChapter;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => scrollToChapter(ch.id)}
              className={`rounded-full border px-3 py-2 text-center text-[11px] font-semibold transition-all ${
                isCurrent
                  ? "border-[#FB923C]/50 bg-[#E85D2F] text-white shadow-sm"
                  : "border-white/15 bg-white/[0.08] text-white/80 hover:bg-white/15"
              }`}
            >
              {ch.num} · {ch.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12">
        {/* Sticky left chapter rail (clean, larger editorial labels, no SVGs) */}
        <aside className="hidden lg:block">
          <div className="sticky top-28 border-l-2 border-white/20 pl-5">
            <p className="mb-5 text-[12px] font-semibold uppercase tracking-[0.2em] text-white/60">
              Workflow
            </p>
            <div className="space-y-4">
              {CHAPTERS.map((ch, idx) => {
                const isCurrent = idx === activeChapter;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => scrollToChapter(ch.id)}
                    className={`group relative flex w-full items-baseline gap-3 py-1 text-left transition-colors duration-150 ${
                      isCurrent ? "text-white" : "text-white/50 hover:text-white/85"
                    }`}
                  >
                    {isCurrent ? (
                      <span
                        aria-hidden="true"
                        className="absolute -left-[22px] bottom-1 top-1 w-[2px] bg-[#E85D2F]"
                      />
                    ) : null}
                    <span
                      className={`font-mono text-[13px] ${
                        isCurrent ? "font-semibold text-[#FDBA74]" : "text-white/35"
                      }`}
                    >
                      {ch.num}
                    </span>
                    <span
                      className={`font-editorial text-[21px] leading-snug ${
                        isCurrent ? "font-medium text-white" : "font-normal"
                      }`}
                    >
                      {ch.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Right: All 4 Descending Ocean Story Chapters */}
        <div className="space-y-14 sm:space-y-24 lg:space-y-32">
          {/* Chapter 1: Capture & Consent */}
          <div id="ch-capture" className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">
              01 · Capture & Consent
            </p>
            <h2 className="font-editorial mx-auto mt-2 max-w-[20ch] text-[28px] font-normal leading-[1.14] sm:text-[44px] sm:leading-[1.12]">
              Prepared for every meeting automatically
            </h2>
            <p className="mx-auto mt-3 max-w-[52ch] text-[14px] leading-7 text-white/75 sm:text-[15px]">
              Record directly inside your project or upload audio after a call. Participant consent is
              confirmed upfront and stored alongside every meeting record.
            </p>

            <div className="relative mx-auto mt-8 grid max-w-[860px] items-center gap-4 md:grid-cols-[170px_minmax(0,1fr)_170px]">
              <div className="animate-float-slow hidden rounded-2xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-left text-[11px] backdrop-blur-md md:block">
                <span className="font-semibold text-[#FDBA74]">Live Browser Mic</span>
                <p className="mt-0.5 text-white/70">Record straight in workspace</p>
              </div>

              <div
                onMouseMove={(e) => apply3DTilt(e, 4.5)}
                onMouseLeave={reset3DTilt}
                className="tilt-card sheen-card tm-glass-ocean rounded-[28px] p-5 text-left"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-[13px] font-semibold">
                    <Mic className="h-4 w-4 text-[#FB923C]" /> Weekly Sync · WEB
                  </span>
                  <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-200">
                    Consent logged
                  </span>
                </div>
                <div className="mt-4 flex h-16 items-center justify-center gap-1.5 rounded-2xl bg-slate-950/50 px-4">
                  {BAR_HEIGHTS.map((h, i) => (
                    <span
                      key={i}
                      style={{ height: `${h}px`, animationDelay: `${i * 65}ms` }}
                      className="wave-bar text-[#FB923C]"
                    />
                  ))}
                </div>
                <p className="mt-3 text-[12px] text-white/75">
                  Teammate names (<span className="text-white">Riya, Aman, Razorpay</span>) are matched
                  automatically for clean minutes.
                </p>
              </div>

              <div className="animate-float-delay hidden rounded-2xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-left text-[11px] backdrop-blur-md md:block">
                <span className="font-semibold text-teal-200">Audio Upload</span>
                <p className="mt-0.5 text-white/70">.wav · .mp3 · .m4a · .webm</p>
              </div>
            </div>
          </div>

          {/* Chapter 2: Multilingual Speaker Separation */}
          <div id="ch-transcribe" className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">
              02 · Speaker Identification
            </p>
            <h2 className="font-editorial mx-auto mt-2 max-w-[20ch] text-[28px] font-normal leading-[1.14] sm:text-[44px] sm:leading-[1.12]">
              Hindi, Marathi & English without translation loss
            </h2>
            <p className="mx-auto mt-3 max-w-[52ch] text-[14px] leading-7 text-white/75 sm:text-[15px]">
              Natural mixed-language sentences stay readable as spoken, and voices are separated so managers
              can link each speaker to a real teammate.
            </p>

            <div
              onMouseMove={(e) => apply3DTilt(e, 4)}
              onMouseLeave={reset3DTilt}
              className="tilt-card sheen-card tm-glass-ocean mx-auto mt-6 max-w-[860px] rounded-[24px] p-4 text-left sm:mt-8 sm:rounded-[28px] sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-3">
                <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold">
                  <Languages className="h-4 w-4 text-teal-300" /> Mixed-Language Transcript
                </span>
                <button
                  type="button"
                  onClick={() => setSpeakerMapped((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-white/25"
                >
                  <Users className="h-3 w-3 text-[#FB923C]" />
                  {speakerMapped ? "Mapped: Riya & Aman" : "Click to map speakers"}
                </button>
              </div>

              <div className="mt-4 space-y-2.5">
                {[
                  { t: "03:02", raw: "SPEAKER_00", name: "Riya", text: "Login page almost complete hai, Wednesday tak finish karegi." },
                  { t: "03:11", raw: "SPEAKER_01", name: "Aman", text: "Theek hai, uske baad main testing start karunga." },
                ].map((row) => (
                  <div
                    key={row.t}
                    className="flex gap-3 rounded-2xl border border-white/15 bg-slate-950/35 px-3.5 py-2.5"
                  >
                    <span className="font-mono text-[11px] text-teal-300">{row.t}</span>
                    <div>
                      <span className="text-[11px] font-semibold text-[#FDBA74]">
                        {speakerMapped ? row.name : row.raw}
                      </span>
                      <p className="text-[13px] text-white/90">{row.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Chapter 3: Interactive Demo */}
          <div id="ch-simulate" className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">
              03 · Try Interactive Demo
            </p>
            <h2 className="font-editorial mx-auto mt-2 max-w-[20ch] text-[28px] font-normal leading-[1.14] sm:text-[44px] sm:leading-[1.12]">
              Every decision tied to the second it was said
            </h2>
            <p className="mx-auto mt-3 max-w-[52ch] text-[14px] leading-7 text-white/75 sm:text-[15px]">
              Try it right here: pick a meeting clip, replay extraction, and approve the draft into real
              project tasks.
            </p>

            <div
              onMouseMove={(e) => apply3DTilt(e, 3)}
              onMouseLeave={reset3DTilt}
              className="tilt-card sheen-card tm-glass-ocean mx-auto mt-6 max-w-[860px] rounded-[24px] p-4 text-left sm:mt-8 sm:rounded-[28px] sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-3.5">
                <div className="flex flex-wrap gap-1.5">
                  {SIM_CLIPS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setClipIdx(idx);
                        setSimApproved(false);
                      }}
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-all ${
                        idx === clipIdx
                          ? "bg-[#E85D2F] text-white"
                          : "bg-white/10 text-white/75 hover:bg-white/20"
                      }`}
                    >
                      {item.tab} · {item.lang}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSimApproved(false);
                    setSimPlaying(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white hover:bg-white/25"
                >
                  {simPlaying ? (
                    <>
                      <RotateCcw className="h-3 w-3 animate-spin" /> Replaying…
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3 fill-current" /> Replay draft
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="space-y-2 rounded-2xl bg-slate-950/35 p-3.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/50">
                    Cited Transcript
                  </p>
                  {clip.segments.map((seg) => (
                    <div key={seg.id} className="rounded-xl bg-white/10 px-3 py-2 text-[12px]">
                      <span className="mr-2 font-mono text-[10px] text-teal-300">{seg.id}</span>
                      <span className="font-semibold text-[#FDBA74]">{seg.speaker}: </span>
                      <span className="text-white/85">{seg.text}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col justify-between rounded-2xl bg-white/10 p-3.5">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/60">
                        Decision & Tasks
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-teal-400/20 px-2 py-0.5 text-[10px] font-semibold text-teal-200">
                        <FileCheck className="h-3 w-3" /> Proof at {clip.segments[0].id}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[13px] font-semibold text-white">{clip.decision}</p>
                    <div className="mt-2.5 space-y-1.5">
                      {clip.tasks.map((task) => (
                        <div
                          key={task}
                          className="flex flex-wrap items-center justify-between gap-1.5 rounded-xl bg-slate-950/35 px-2.5 py-1.5 text-[11px]"
                        >
                          <span>{task}</span>
                          <span className={simApproved ? "text-emerald-300" : "text-amber-300"}>
                            {simApproved ? "Assigned on board" : "Waiting approval"}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSimApproved((p) => !p)}
                    className={`mt-3 inline-flex h-9 items-center justify-center gap-1.5 rounded-full text-[12px] font-semibold transition-all ${
                      simApproved
                        ? "bg-emerald-500 text-white"
                        : "bg-[#E85D2F] text-white hover:bg-[#D54E21]"
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {simApproved ? "Approved · 2 tasks created" : "Approve & assign tasks"}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Chapter 4: Project Memory & Official PDF */}
          <div id="ch-approve" className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">
              04 · Project Memory & PDF
            </p>
            <h2 className="font-editorial mx-auto mt-2 max-w-[20ch] text-[28px] font-normal leading-[1.14] sm:text-[44px] sm:leading-[1.12]">
              Search past decisions and export official minutes
            </h2>
            <p className="mx-auto mt-3 max-w-[52ch] text-[14px] leading-7 text-white/75 sm:text-[15px]">
              Approved meetings stay searchable across the project and export as clean PDFs showing who
              approved them and recorded consent.
            </p>

            <div
              onMouseMove={(e) => apply3DTilt(e, 4)}
              onMouseLeave={reset3DTilt}
              className="tilt-card sheen-card tm-glass-ocean mx-auto mt-6 max-w-[860px] rounded-[24px] p-4 text-left sm:mt-8 sm:rounded-[28px] sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex w-full items-center gap-2 rounded-full bg-slate-950/45 px-3.5 py-2 text-[12px] sm:w-auto">
                  <Search className="h-3.5 w-3.5 shrink-0 text-[#FB923C]" />
                  <span className="truncate">
                    {memoryQuery === 0
                      ? "what did we decide about payments?"
                      : "when is the login page due?"}
                  </span>
                </div>
                <div className="flex gap-1.5">
                  {["payments", "login page"].map((q, i) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => setMemoryQuery(i)}
                      className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                        memoryQuery === i ? "bg-[#E85D2F] text-white" : "bg-white/15 text-white/75"
                      }`}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-white/10 p-4">
                <div>
                  <p className="text-[13px] font-semibold">
                    {memoryQuery === 0
                      ? "Payments Review · Razorpay confirmed for UPI [12:41]"
                      : "Sprint Sync · Riya finishes login Wednesday [03:02]"}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-[11px] text-emerald-300">
                    <ShieldCheck className="h-3.5 w-3.5" /> Approved by Sudeep Das · Consent verified
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-900">
                  <FileText className="h-3.5 w-3.5 text-[#E85D2F]" />
                  Minutes PDF
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
