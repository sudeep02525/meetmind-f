"use client";

// 1. external libraries
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  CheckCircle2,
  FileCheck,
  FolderGit2,
  Languages,
  Search,
  XCircle,
} from "lucide-react";

// 3. hooks
import useReducedMotion from "@/hooks/useReducedMotion";

// 6. utils
import { apply3DTilt, reset3DTilt } from "@/utils/tilt3d";

gsap.registerPlugin(ScrollTrigger);

const DIFFERENTIATORS = [
  {
    tag: "A · Multilingual Intelligence",
    title: "Understands mixed Hindi, Marathi & English",
    line: "Teams naturally switch languages mid-sentence. MeetMind keeps spoken phrasing intact instead of forcing awkward translations.",
    example: "“Aaj API integration complete kara, and then testing start karu.”",
    icon: Languages,
    badgeCls: "border-[#FB923C]/30 bg-[#E85D2F]/15 text-[#FDBA74]",
    iconCls: "text-[#FB923C]",
  },
  {
    tag: "B · Project-Aware Execution",
    title: "Checks project membership before assigning work",
    line: "Commitments turn into tasks with owner, due date, and priority — verified against real members of that specific project.",
    example: "Rahul belongs to Website Development → assigned Login API by Friday.",
    icon: FolderGit2,
    badgeCls: "border-emerald-400/30 bg-emerald-500/15 text-emerald-200",
    iconCls: "text-emerald-300",
  },
  {
    tag: "C · Evidence-Linked MoM",
    title: "Every claim cites the exact second it was said",
    line: "No blind trust in AI text. Every decision and action item carries its transcript segment, speaker label, and audio timestamp.",
    example: "Click any task → jumps straight to 02:14 in the transcript & audio.",
    icon: FileCheck,
    badgeCls: "border-sky-400/30 bg-sky-500/15 text-sky-200",
    iconCls: "text-sky-300",
  },
  {
    tag: "D · Meeting Memory",
    title: "Compare today's call with earlier decisions",
    line: "Search past meetings or ask what the team agreed last week — answers always include supporting transcript evidence.",
    example: "“What did we decide about payment integration last week?”",
    icon: Search,
    badgeCls: "border-amber-400/30 bg-amber-500/15 text-amber-200",
    iconCls: "text-amber-300",
  },
];

const COMPARISON_ROWS = [
  {
    topic: "Mixed Hindi / Marathi / English",
    generic: "Garbled words or forced English translation",
    meetmind: "Preserves code-mixed speech + optional English view",
  },
  {
    topic: "Task assignment",
    generic: "Plain bullet list in a doc with guessed names",
    meetmind: "Verified project members + human approval before creation",
  },
  {
    topic: "Proof & trust",
    generic: "Summary paragraph with no way to verify",
    meetmind: "Every decision linked to speaker & audio timestamp",
  },
  {
    topic: "After the meeting",
    generic: "Notes forgotten in chat or drives",
    meetmind: "Live task status tracking, PDF export & searchable memory",
  },
];

export default function DifferentiatorsBand() {
  const sectionRef = useRef(null);
  const reduced = useReducedMotion();
  const [viewMode, setViewMode] = useState("meetmind");

  useGSAP(
    () => {
      if (reduced || !sectionRef.current) return undefined;
      const items = sectionRef.current.querySelectorAll("[data-diff-item]");
      if (!items.length) return undefined;

      gsap.fromTo(
        items,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: { trigger: sectionRef.current, start: "top 82%", once: true },
        }
      );
      return undefined;
    },
    { scope: sectionRef, dependencies: [reduced] }
  );

  return (
    <section
      id="why-meetmind"
      ref={sectionRef}
      className="mx-auto max-w-[1240px] scroll-mt-20 px-4 py-12 text-white sm:px-6 sm:py-24"
    >
      <div data-diff-item className="text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FDBA74]/90">
          More than just a transcript tool
        </p>
        <h2 className="font-editorial mx-auto mt-3 max-w-[24ch] text-[28px] font-normal leading-[1.14] text-white sm:text-[44px] sm:leading-[1.12]">
          Built for project execution, not plain summaries
        </h2>
        <p className="mx-auto mt-3 max-w-[58ch] text-[14px] leading-7 text-white/75 sm:text-[15px]">
          Generic meeting bots stop at a paragraph of notes. MeetMind connects multilingual
          conversations directly to your company&apos;s projects, people, and tracked deliverables.
        </p>
      </div>

      {/* 4 Core Differentiators Grid */}
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {DIFFERENTIATORS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.tag}
              data-diff-item
              onMouseMove={(e) => apply3DTilt(e, 4)}
              onMouseLeave={reset3DTilt}
              className="tilt-card sheen-card tm-glass-ocean flex flex-col justify-between rounded-[24px] p-5 transition-colors duration-200 hover:border-white/30 sm:rounded-[26px] sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold ${item.badgeCls}`}
                  >
                    <Icon className={`h-3.5 w-3.5 ${item.iconCls}`} />
                    {item.tag}
                  </span>
                </div>
                <h3 className="font-editorial mt-4 text-[24px] leading-snug text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13px] leading-6 text-white/75">{item.line}</p>
              </div>

              <div className="mt-5 rounded-2xl border border-white/15 bg-slate-950/40 px-4 py-2.5 text-[12px] text-white/85">
                {item.example}
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Comparison Card: Generic Tools vs MeetMind */}
      <div
        data-diff-item
        className="tm-glass-ocean mt-8 overflow-hidden rounded-[24px] p-4 sm:rounded-[28px] sm:p-7"
      >
        <div className="flex flex-col gap-3 border-b border-white/15 pb-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FDBA74]/90">
              Why teams switch
            </p>
            <h3 className="font-editorial mt-1 text-[22px] text-white sm:text-[28px]">
              Generic AI Transcription vs MeetMind
            </h3>
          </div>

          <div className="grid w-full grid-cols-2 rounded-full border border-white/20 bg-slate-950/45 p-1 sm:inline-flex sm:w-auto">
            <button
              type="button"
              onClick={() => setViewMode("generic")}
              className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition-all ${
                viewMode === "generic" ? "bg-white/20 text-white" : "text-white/65 hover:text-white"
              }`}
            >
              Generic note tools
            </button>
            <button
              type="button"
              onClick={() => setViewMode("meetmind")}
              className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition-all ${
                viewMode === "meetmind" ? "bg-[#E85D2F] text-white shadow-sm" : "text-white/65 hover:text-white"
              }`}
            >
              MeetMind platform
            </button>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {COMPARISON_ROWS.map((row) => {
            const isMeetMind = viewMode === "meetmind";
            return (
              <div
                key={row.topic}
                className={`rounded-2xl border p-4 transition-colors duration-200 ${
                  isMeetMind
                    ? "border-emerald-400/35 bg-slate-950/45 shadow-[0_0_24px_-10px_rgba(16,185,129,0.35)]"
                    : "border-rose-400/20 bg-slate-950/35"
                }`}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/60">
                  {row.topic}
                </p>
                <div className="mt-2.5 flex items-start gap-2">
                  {isMeetMind ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                  )}
                  <p key={viewMode} className="animate-fadeIn text-[13px] leading-6 text-white/90">
                    {isMeetMind ? row.meetmind : row.generic}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
